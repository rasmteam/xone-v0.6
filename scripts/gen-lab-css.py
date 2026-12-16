#!/usr/bin/env python3
"""Generate src/lab/lab.css for the Xone design-lab worktree."""
import glob
import os
import re
import sys
import collections

LAB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(LAB, "src")

# ---------------------------------------------------------------- theme data
SLATE_ORIGINAL = {
    50: "#f8fafc", 100: "#f1f5f9", 200: "#e2e8f0", 300: "#cbd5e1", 400: "#94a3b8",
    500: "#64748b", 600: "#475569", 700: "#334155", 800: "#1e293b", 900: "#0f172a", 950: "#020617",
}

THEMES = {
    "original": {
        "bg": "#E3E8EF", "card": "#ffffff", "track": "#e2e8f0",
        "brand": "#00716B", "brand-strong": "#005652", "brand-hover": "#005E59",
        "brand-deep": "#004E4A", "brand-mid": "#296862", "brand-soft": "#ADEBE4",
        "brand-soft-ink": "#00201E", "brand-soft-text": "#2E6C67", "chart-muted": "#BDC9C7",
        "cyan": "#00F2FE", "success": "#107C41", "success-deep": "#0C6334",
        "danger": "#BA1A1A", "danger-deep": "#93000A", "danger-soft": "#FFDAD6",
        "accent": "#965335", "accent-soft": "#FFDBCD", "accent-ink": "#71361A",
        "muted": "#6E7978", "text-2": "#3E4947", "ink": "#191C1E", "ink-soft": "#0D1825",
        "surface-2": "#F2F4F6", "surface-3": "#E0E3E5",
        "slate": SLATE_ORIGINAL,
    },
    "quiet": {
        "bg": "#EDF1F2", "card": "#FFFFFF", "track": "#DCE3E4",
        "brand": "#14615B", "brand-strong": "#0E4A45", "brand-hover": "#1A716A",
        "brand-deep": "#0A3834", "brand-mid": "#2E6E68", "brand-soft": "#E1EAE8",
        "brand-soft-ink": "#10322F", "brand-soft-text": "#2C5B56", "chart-muted": "#C4CFCD",
        "cyan": "#2E8C85", "success": "#2E6B4E", "success-deep": "#22523B",
        "danger": "#B23A32", "danger-deep": "#8B2B25", "danger-soft": "#F3DDD8",
        "accent": "#6F5740", "accent-soft": "#EFE6DB", "accent-ink": "#4E3C2B",
        "muted": "#5F7071", "text-2": "#3D4A4B", "ink": "#182223", "ink-soft": "#122021",
        "surface-2": "#F3F6F6", "surface-3": "#E3EAEA",
        "slate": {
            50: "#F7F9F9", 100: "#EFF3F3", 200: "#E0E7E7", 300: "#CCD6D6", 400: "#697B7A",
            500: "#566867", 600: "#465857", 700: "#384746", 800: "#2A3635", 900: "#1C2726", 950: "#0F1918",
        },
    },
    "warm": {
        "bg": "#F1EDE4", "card": "#FCFAF5", "track": "#E5DDCF",
        "brand": "#0F5A4F", "brand-strong": "#0A4239", "brand-hover": "#166D60",
        "brand-deep": "#07332D", "brand-mid": "#2A6B60", "brand-soft": "#DCE8E0",
        "brand-soft-ink": "#0B2A24", "brand-soft-text": "#28584F", "chart-muted": "#CFC7B8",
        "cyan": "#B08A52", "success": "#356B4A", "success-deep": "#285239",
        "danger": "#A63D33", "danger-deep": "#7F2D26", "danger-soft": "#F2DDD5",
        "accent": "#8A6533", "accent-soft": "#F1E5D1", "accent-ink": "#634A26",
        "muted": "#756B5D", "text-2": "#4A443B", "ink": "#1C1813", "ink-soft": "#13211C",
        "surface-2": "#F7F2EA", "surface-3": "#EAE3D6",
        "slate": {
            50: "#FAF8F3", 100: "#F4F0E7", 200: "#E7E0D2", 300: "#D5CBBB", 400: "#766C5C",
            500: "#635A4D", 600: "#534B40", 700: "#433C33", 800: "#322C26", 900: "#211C17", 950: "#13100D",
        },
    },
    "crisp": {
        "bg": "#E8F0EE", "card": "#FFFFFF", "track": "#D9E4E1",
        "brand": "#00796F", "brand-strong": "#005F57", "brand-hover": "#008D81",
        "brand-deep": "#004A44", "brand-mid": "#1E7A70", "brand-soft": "#CCF0E8",
        "brand-soft-ink": "#003A35", "brand-soft-text": "#0E6B62", "chart-muted": "#B7D0CA",
        "cyan": "#17C3B2", "success": "#1E8A5E", "success-deep": "#166C49",
        "danger": "#C2412F", "danger-deep": "#9A3022", "danger-soft": "#FADCD4",
        "accent": "#B25B24", "accent-soft": "#FBE4D4", "accent-ink": "#7E3F17",
        "muted": "#526B67", "text-2": "#364A47", "ink": "#0F1F1D", "ink-soft": "#0E2422",
        "surface-2": "#F2F7F6", "surface-3": "#E1ECEA",
        "slate": {
            50: "#F6FAF9", 100: "#ECF3F2", 200: "#DBE7E5", 300: "#C4D5D2", 400: "#647C78",
            500: "#506965", 600: "#415957", 700: "#334846", 800: "#263937", 900: "#192A28", 950: "#0C1917",
        },
    },
}

BASE_KEYS = [
    "bg", "card", "track", "brand", "brand-strong", "brand-hover", "brand-deep", "brand-mid",
    "brand-soft", "brand-soft-ink", "brand-soft-text", "chart-muted", "cyan", "success",
    "success-deep", "danger", "danger-deep", "danger-soft", "accent", "accent-soft", "accent-ink",
    "muted", "text-2", "ink", "ink-soft", "surface-2", "surface-3",
]

SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]


def theme_block(selector, t):
    lines = [f"{selector} {{"]
    for k in BASE_KEYS:
        lines.append(f"  --lab-{k}: {t[k]};")
    for k in BASE_KEYS:
        if k == "card":
            continue
        if k == "bg":
            continue
        if k == "track":
            continue
        lines.append(f"  --lab-{k}: {t[k]};") if False else None
    # derived scales
    for prefix, base, deep in (("teal", "brand", "brand-deep"), ("success", "success", "success-deep"),
                               ("danger", "danger", "danger-deep"), ("accent", "accent", "accent-ink")):
        lines.append(f"  --lab-{prefix}-50: color-mix(in oklab, var(--lab-{base}) 8%, white);")
        lines.append(f"  --lab-{prefix}-100: color-mix(in oklab, var(--lab-{base}) 13%, white);")
        lines.append(f"  --lab-{prefix}-200: color-mix(in oklab, var(--lab-{base}) 27%, white);")
        lines.append(f"  --lab-{prefix}-300: color-mix(in oklab, var(--lab-{base}) 47%, white);")
        lines.append(f"  --lab-{prefix}-400: color-mix(in oklab, var(--lab-{base}) 68%, white);")
        lines.append(f"  --lab-{prefix}-500: color-mix(in oklab, var(--lab-{base}) 86%, white);")
        lines.append(f"  --lab-{prefix}-600: var(--lab-{base});")
        lines.append(f"  --lab-{prefix}-700: var(--lab-{deep});")
        lines.append(f"  --lab-{prefix}-800: color-mix(in oklab, var(--lab-{deep}) 86%, black);")
        lines.append(f"  --lab-{prefix}-900: color-mix(in oklab, var(--lab-{deep}) 70%, black);")
        lines.append(f"  --lab-{prefix}-950: color-mix(in oklab, var(--lab-{deep}) 52%, black);")
    for step in SCALE_STEPS:
        lines.append(f"  --lab-slate-{step}: {t['slate'][step]};")
    lines.append("}")
    return "\n".join(lines)


# ---------------------------------------------------------------- hex roles
HEX_ROLE = {
    "#00716B": "brand", "#005652": "brand-strong", "#005E59": "brand-hover",
    "#005A55": "brand-hover", "#005C57": "brand-hover", "#004E4A": "brand-deep",
    "#05504A": "brand-strong", "#296862": "brand-mid", "#2E6C67": "brand-soft-text",
    "#2E6C66": "brand-soft-text", "#00201E": "brand-soft-ink", "#00988F": "brand",
    "#ADEBE4": "brand-soft", "#9CF2EA": "brand-soft", "#80D5CE": "brand-soft",
    "#B0EEE6": "brand-soft", "#ADECE3": "brand-soft", "#E6F1F0": "brand-soft",
    "#BDC9C7": "chart-muted", "#00F2FE": "cyan", "#107C41": "success",
    "#0C6334": "success-deep", "#BA1A1A": "danger", "#93000A": "danger-deep",
    "#FFDAD6": "danger-soft", "#965335": "accent", "#FFDBCD": "accent-soft",
    "#71361A": "accent-ink", "#6E7978": "muted", "#3E4947": "text-2",
    "#191C1E": "ink", "#0A111A": "ink", "#0D1825": "ink-soft", "#0C1622": "ink-soft",
    "#070E17": "ink-soft", "#F2F4F6": "surface-2", "#ECEEF0": "surface-2",
    "#F7F9FB": "surface-2", "#E6E8EA": "surface-3", "#E0E3E5": "surface-3",
    "#E3E8EF": "bg",
}

PROP = {
    "bg": "background-color", "text": "color", "border": "border-color",
    "fill": "fill", "stroke": "stroke", "accent": "accent-color",
    "decoration": "text-decoration-color", "outline": "outline-color",
    "divide": "border-color", "caret": "caret-color",
    "placeholder": "color", "shadow": "--tw-shadow-color", "ring": "--tw-ring-color",
}

MEDIA = {"sm": "640px", "md": "768px", "lg": "1024px", "xl": "1280px", "2xl": "1536px"}


def build_selector(token, variants, media_prefixes):
    base = f'[class~="{token}"]'
    pseudo = ""
    ancestor = ""
    extra = []
    for v in variants:
        if v == "hover": pseudo += ":hover"
        elif v == "focus": pseudo += ":focus"
        elif v == "focus-visible": pseudo += ":focus-visible"
        elif v == "focus-within": pseudo += ":focus-within"
        elif v == "active": pseudo += ":active"
        elif v == "disabled": pseudo += ":disabled"
        elif v == "checked": pseudo += ":checked"
        elif v == "placeholder": pseudo += "::placeholder"
        elif v == "selection": pseudo += "::selection"
        elif v == "group-hover": ancestor = ".group:hover " + ancestor
        elif v == "peer-checked": ancestor = ".peer:checked ~ " + ancestor
        elif v == "before": pseudo += "::before"
        elif v == "after": pseudo += "::after"
        else: extra.append(v)
    return ancestor + base + pseudo, extra


def gen_rules(tokens, role_lookup, palette=False):
    """tokens: dict token -> count. Returns list of (selector, decl, media) / warnings."""
    rules = []
    warnings = []
    for token in sorted(tokens):
        if palette:
            m = re.match(r"^((?:[\w-]+:)*)(bg|text|border|ring|from|via|to|divide|decoration|outline|placeholder|shadow|accent|caret)-(slate|teal|emerald|rose|amber|blue)-(\d{2,3})(?:/(\d+))?$", token)
        else:
            m = re.match(r"^((?:[\w-]+:)*)(bg|text|border|ring|from|via|to|fill|stroke|decoration|outline|divide|placeholder|shadow|accent|caret)-\[(#[0-9A-Fa-f]{3,8})\](?:/(\d+))?$", token)
        if not m:
            warnings.append(f"unparsed token: {token}")
            continue
        if palette:
            varprefix, util, fam, shade, op = m.groups()
            fam_map = {"slate": "slate", "teal": "teal", "blue": "teal", "emerald": "success",
                       "rose": "danger", "amber": "accent"}
            if fam not in fam_map:
                continue
            var = f"--lab-{fam_map[fam]}-{shade}"
        else:
            varprefix, util, hx, op = m.groups()
            role = role_lookup.get(hx.upper())
            if role is None:
                warnings.append(f"no role for hex {hx} ({token})")
                continue
            var = f"--lab-{role}"
        if util in ("from", "via", "to"):
            continue  # gradient stops handled by tokenizing inline usage if needed
        prop = PROP.get(util)
        if not prop:
            continue
        variants = [v for v in varprefix.split(":") if v]
        media = None
        other = []
        for v in variants:
            if v in MEDIA:
                media = MEDIA[v]
            else:
                other.append(v)
        selector, extra = build_selector(token, other, media)
        if extra:
            warnings.append(f"unknown variant {extra} on {token}")
        if op:
            val = f"color-mix(in oklab, var({var}) {int(op)}%, transparent)"
        else:
            val = f"var({var})"
        if palette:
            selector = f'html[data-lab-theme]:not([data-lab-theme="original"]) {selector}'
        rules.append((selector, f"{prop}: {val} !important;", media))
    return rules, warnings


def scan():
    files = glob.glob(os.path.join(SRC, "**", "*.tsx"), recursive=True) + glob.glob(os.path.join(SRC, "**", "*.ts"), recursive=True)
    files.append(os.path.join(LAB, "index.html"))
    custom = collections.Counter()
    palette = collections.Counter()
    custom_re = re.compile(r"(?<![\w:-])((?:[\w-]+:)*(?:bg|text|border|ring|from|via|to|fill|stroke|decoration|outline|divide|placeholder|shadow|accent|caret)-\[#[0-9A-Fa-f]{3,8}\](?:/[0-9]+)?)")
    pal_re = re.compile(r"(?<![\w:-])((?:[\w-]+:)*(?:bg|text|border|ring|from|via|to|divide|decoration|outline|placeholder|shadow|accent|caret)-(?:slate|teal|emerald|rose|amber|blue)-\d{2,3}(?:/[0-9]+)?)")
    for f in files:
        if "/lab/" in f:
            continue
        s = open(f, encoding="utf-8").read()
        for m in custom_re.finditer(s):
            custom[m.group(1)] += 1
        for m in pal_re.finditer(s):
            palette[m.group(1)] += 1
    return custom, palette


def main():
    custom, palette = scan()
    print(f"custom tokens: {len(custom)}, palette tokens: {len(palette)}")

    out = []
    out.append("/* ==========================================================================\n"
               "   XONE DESIGN LAB — lab-only theming harness (branch: design-lab)\n"
               "   Not part of the main prototype. Generated overrides map existing\n"
               "   Tailwind utility tokens onto CSS variables so themes can be swapped\n"
               "   live from the Design Lab panel.\n"
               "   ========================================================================== */\n")

    # default variables (original)
    out.append(theme_block(":root", THEMES["original"]))
    for tid, t in THEMES.items():
        if tid == "original":
            continue
        out.append(theme_block(f'html[data-lab-theme="{tid}"]', t))

    # Markazi is fixed (brand lock): no font switch in the lab.
    out.append("""
html, body { background-color: var(--lab-bg) !important; }
.blueprint-grid-bg {
  background-image: radial-gradient(var(--lab-brand) 0.75px, transparent 0.75px), radial-gradient(var(--lab-brand) 0.75px, var(--lab-bg) 0.75px) !important;
}
::-webkit-scrollbar-thumb:hover { background: var(--lab-brand) !important; }
""")

    # custom hex class overrides
    rules, warnings = gen_rules(custom, HEX_ROLE, palette=False)
    for w in warnings:
        print("WARN:", w)
    out.append("\n/* ---------- custom hex utility overrides ---------- */")
    for selector, decl, media in rules:
        if media:
            out.append(f"@media (min-width: {media}) {{ {selector} {{ {decl} }} }}")
        else:
            out.append(f"{selector} {{ {decl} }}")

    # palette overrides
    rules, warnings = gen_rules(palette, None, palette=True)
    for w in warnings:
        print("WARN:", w)
    out.append("\n/* ---------- tailwind palette overrides (non-original themes) ---------- */")
    for selector, decl, media in rules:
        if media:
            out.append(f"@media (min-width: {media}) {{ {selector} {{ {decl} }} }}")
        else:
            out.append(f"{selector} {{ {decl} }}")

    # svg attribute overrides
    svg_rules = []
    attr_re = re.compile(r'(stroke|fill|stopColor)="(#[0-9A-Fa-f]{3,8})"')
    seen = set()
    for f in glob.glob(os.path.join(SRC, "**", "*.tsx"), recursive=True):
        if "/lab/" in f:
            continue
        for m in attr_re.finditer(open(f, encoding="utf-8").read()):
            attr, hx = m.groups()
            role = HEX_ROLE.get(hx.upper())
            if not role:
                continue
            css_attr = "stop-color" if attr == "stopColor" else attr
            key = (css_attr, hx)
            if key in seen:
                continue
            seen.add(key)
            prop = "stroke" if css_attr == "stroke" else "fill" if css_attr == "fill" else "stop-color"
            svg_rules.append(f'svg [{css_attr}="{hx}"], [{css_attr}="{hx}"] {{ {prop}: var(--lab-{role}) !important; }}')
    out.append("\n/* ---------- inline SVG color overrides ---------- */")
    out.extend(svg_rules)

    # radius / shadow overrides + toolbar styles
    out.append("""
/* ---------- card radius modes ---------- */
html[data-lab-radius="sharp"] #root .rounded-3xl { border-radius: 8px !important; }
html[data-lab-radius="sharp"] #root .rounded-2xl { border-radius: 7px !important; }
html[data-lab-radius="sharp"] #root .rounded-xl { border-radius: 6px !important; }
html[data-lab-radius="sharp"] #root .rounded-lg { border-radius: 4px !important; }
html[data-lab-radius="soft"] #root .rounded-3xl { border-radius: 34px !important; }
html[data-lab-radius="soft"] #root .rounded-2xl { border-radius: 26px !important; }
html[data-lab-radius="soft"] #root .rounded-xl { border-radius: 20px !important; }
html[data-lab-radius="soft"] #root .rounded-lg { border-radius: 14px !important; }

/* ---------- shadow modes ---------- */
html[data-lab-shadow="flat"] #root [class~="shadow-sm"],
html[data-lab-shadow="flat"] #root [class~="shadow-md"],
html[data-lab-shadow="flat"] #root [class~="shadow-lg"],
html[data-lab-shadow="flat"] #root [class~="shadow-xl"],
html[data-lab-shadow="flat"] #root [class~="shadow-2xl"] {
  box-shadow: none !important;
}
html[data-lab-shadow="elevated"] #root [class~="shadow-sm"] {
  box-shadow: 0 1px 2px color-mix(in oklab, var(--lab-ink) 8%, transparent), 0 14px 34px -14px color-mix(in oklab, var(--lab-ink) 26%, transparent) !important;
}
html[data-lab-shadow="elevated"] #root [class~="shadow-md"] {
  box-shadow: 0 2px 4px color-mix(in oklab, var(--lab-ink) 10%, transparent), 0 22px 46px -18px color-mix(in oklab, var(--lab-ink) 32%, transparent) !important;
}

/* ==========================================================================
   Design Lab toolbar (lives outside #root)
   ========================================================================== */
#lab-root { all: unset; }
.lab-toolbar {
  position: fixed; left: 18px; bottom: 18px; z-index: 2147483000;
  direction: ltr; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: #0f172a; font-size: 12px; line-height: 1.35;
}
.lab-toolbar * { box-sizing: border-box; font-family: inherit; }
.lab-fab {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18);
  background: #0f172a; color: #fff; font-size: 12px; font-weight: 700; letter-spacing: .01em;
  cursor: pointer; box-shadow: 0 10px 30px -8px rgba(15,23,42,.55);
  transition: transform .15s ease, background .15s ease;
}
.lab-fab:hover { transform: translateY(-1px); background: #1e293b; }
.lab-fab-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--lab-brand); box-shadow: 0 0 0 2px rgba(255,255,255,.25); }
.lab-panel {
  margin-top: 10px; width: 310px; max-height: calc(100vh - 110px); overflow: auto;
  background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;
  box-shadow: 0 24px 60px -16px rgba(15,23,42,.35); padding: 14px;
}
.lab-panel-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.lab-title { font-size: 13px; font-weight: 800; color: #0f172a; letter-spacing: -.01em; }
.lab-sub { font-size: 10.5px; color: #64748b; margin-top: 1px; }
.lab-close {
  width: 26px; height: 26px; border-radius: 8px; border: 1px solid #e2e8f0; background: #fff;
  color: #475569; cursor: pointer; font-size: 14px; line-height: 1;
}
.lab-close:hover { background: #f1f5f9; }
.lab-section { margin-top: 12px; }
.lab-section-label { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: #64748b; margin-bottom: 6px; }
.lab-themes { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.lab-theme {
  text-align: left; padding: 8px; border-radius: 10px; border: 1px solid #e2e8f0; background: #fff;
  cursor: pointer; transition: border-color .12s ease, box-shadow .12s ease;
}
.lab-theme:hover { border-color: #94a3b8; }
.lab-theme.is-active { border-color: #0f172a; box-shadow: 0 0 0 1px #0f172a; }
.lab-swatches { display: flex; gap: 3px; margin-bottom: 6px; }
.lab-swatch { width: 15px; height: 15px; border-radius: 4px; border: 1px solid rgba(15,23,42,.12); }
.lab-theme-name { font-size: 11.5px; font-weight: 700; color: #0f172a; }
.lab-theme-desc { font-size: 9.5px; color: #64748b; margin-top: 1px; }
.lab-seg { display: flex; gap: 4px; background: #f1f5f9; padding: 3px; border-radius: 10px; }
.lab-seg button {
  flex: 1; padding: 6px 8px; border-radius: 8px; border: 0; background: transparent; color: #475569;
  font-size: 11px; font-weight: 600; cursor: pointer;
}
.lab-seg button:hover { color: #0f172a; }
.lab-seg button.is-active { background: #fff; color: #0f172a; box-shadow: 0 1px 2px rgba(15,23,42,.12); }
.lab-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; padding-top: 10px; border-top: 1px solid #f1f5f9; }
.lab-reset { border: 0; background: transparent; color: #64748b; font-size: 11px; font-weight: 600; cursor: pointer; padding: 0; }
.lab-reset:hover { color: #0f172a; text-decoration: underline; }
.lab-note { font-size: 9.5px; color: #94a3b8; }
@media print { .lab-toolbar { display: none !important; } }
""")

    dest = os.path.join(LAB, "src", "lab", "lab.css")
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, "w", encoding="utf-8") as fh:
        fh.write("\n".join(out) + "\n")
    print("wrote", dest, "bytes:", os.path.getsize(dest))


if __name__ == "__main__":
    main()

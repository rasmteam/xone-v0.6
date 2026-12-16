import { useEffect, useState } from 'react';

type ThemeId = 'original' | 'quiet' | 'warm' | 'crisp';
type RadiusId = 'default' | 'sharp' | 'soft';
type ShadowId = 'default' | 'flat' | 'elevated';

interface LabPrefs {
  theme: ThemeId;
  radius: RadiusId;
  shadow: ShadowId;
  collapsed: boolean;
}

const STORAGE_KEY = 'xone-design-lab:prefs:v2';

const DEFAULT_PREFS: LabPrefs = {
  theme: 'warm',
  radius: 'default',
  shadow: 'default',
  collapsed: true,
};

const THEMES: { id: ThemeId; name: string; desc: string; swatches: string[] }[] = [
  { id: 'warm', name: 'Baran Warm', desc: 'Lead · forest teal · ivory · bronze', swatches: ['#0F5A4F', '#F1EDE4', '#FCFAF5', '#8A6533'] },
  { id: 'original', name: 'Baran Original', desc: 'Baseline · current teal', swatches: ['#00716B', '#005652', '#E3E8EF', '#965335'] },
  { id: 'quiet', name: 'Baran Quiet', desc: 'Muted teal · cool neutrals', swatches: ['#14615B', '#E1EAE8', '#EDF1F2', '#6F5740'] },
  { id: 'crisp', name: 'Baran Crisp', desc: 'Baran green · mint · terracotta', swatches: ['#00796F', '#CCF0E8', '#E8F0EE', '#B25B24'] },
];

function loadPrefs(): LabPrefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<LabPrefs>;
    return {
      theme: THEMES.some((t) => t.id === parsed.theme) ? (parsed.theme as ThemeId) : DEFAULT_PREFS.theme,
      radius: (['default', 'sharp', 'soft'] as RadiusId[]).includes(parsed.radius as RadiusId) ? (parsed.radius as RadiusId) : DEFAULT_PREFS.radius,
      shadow: (['default', 'flat', 'elevated'] as ShadowId[]).includes(parsed.shadow as ShadowId) ? (parsed.shadow as ShadowId) : DEFAULT_PREFS.shadow,
      collapsed: typeof parsed.collapsed === 'boolean' ? parsed.collapsed : true,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function applyPrefs(prefs: LabPrefs) {
  const el = document.documentElement;
  el.dataset.labTheme = prefs.theme;
  el.dataset.labRadius = prefs.radius;
  el.dataset.labShadow = prefs.shadow;
}

export function initLab() {
  applyPrefs(loadPrefs());
}

export function LabToolbar() {
  const [prefs, setPrefs] = useState<LabPrefs>(() => loadPrefs());

  useEffect(() => {
    applyPrefs(prefs);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage failures (private mode etc.)
    }
  }, [prefs]);

  const update = <K extends keyof LabPrefs>(key: K, value: LabPrefs[K]) =>
    setPrefs((prev) => ({ ...prev, [key]: value }));

  const reset = () => setPrefs({ ...DEFAULT_PREFS, collapsed: false });

  return (
    <div className="lab-toolbar" dir="ltr">
      <button
        type="button"
        className="lab-fab"
        onClick={() => update('collapsed', !prefs.collapsed)}
        aria-expanded={!prefs.collapsed}
        title="Toggle Design Lab"
      >
        <span className="lab-fab-dot" />
        <span>Design Lab</span>
        <span style={{ opacity: 0.65, fontWeight: 500 }}>{prefs.collapsed ? '▴' : '▾'}</span>
      </button>

      {!prefs.collapsed && (
        <div className="lab-panel" role="dialog" aria-label="Design Lab">
          <div className="lab-panel-head">
            <div>
              <div className="lab-title">Design Lab</div>
              <div className="lab-sub">Testing only — main prototype is untouched</div>
            </div>
            <button type="button" className="lab-close" onClick={() => update('collapsed', true)} aria-label="Close Design Lab">
              ×
            </button>
          </div>

          <div className="lab-section">
            <div className="lab-section-label">Theme · Baran green stays primary</div>
            <div className="lab-themes">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  className={`lab-theme${prefs.theme === theme.id ? ' is-active' : ''}`}
                  onClick={() => update('theme', theme.id)}
                  aria-pressed={prefs.theme === theme.id}
                >
                  <span className="lab-swatches">
                    {theme.swatches.map((color) => (
                      <span key={color} className="lab-swatch" style={{ background: color }} />
                    ))}
                  </span>
                  <span className="lab-theme-name" style={{ display: 'block' }}>{theme.name}</span>
                  <span className="lab-theme-desc" style={{ display: 'block' }}>{theme.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lab-section">
            <div className="lab-section-label">Cards — Corners</div>
            <div className="lab-seg" role="group" aria-label="Corner radius">
              {(['default', 'sharp', 'soft'] as RadiusId[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  className={prefs.radius === value ? 'is-active' : ''}
                  onClick={() => update('radius', value)}
                >
                  {value === 'default' ? 'Default' : value === 'sharp' ? 'Sharp' : 'Soft'}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-section">
            <div className="lab-section-label">Cards — Shadow</div>
            <div className="lab-seg" role="group" aria-label="Shadow depth">
              {(['flat', 'default', 'elevated'] as ShadowId[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  className={prefs.shadow === value ? 'is-active' : ''}
                  onClick={() => update('shadow', value)}
                >
                  {value === 'flat' ? 'Flat' : value === 'default' ? 'Default' : 'Elevated'}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-section">
            <div className="lab-section-label">Typography</div>
            <div className="lab-locked" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px',
              padding: '8px 10px', borderRadius: '10px', background: '#f8fafc', border: '1px solid #e2e8f0',
              fontSize: '11px', color: '#475569',
            }}>
              <span style={{ fontWeight: 700, color: '#0f172a' }}>Markazi Text</span>
              <span style={{ fontSize: '9.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: '#64748b' }}>brand locked</span>
            </div>
          </div>

          <div className="lab-foot">
            <button type="button" className="lab-reset" onClick={reset}>
              Reset to lead direction
            </button>
            <span className="lab-note">branch: design-lab</span>
          </div>
        </div>
      )}
    </div>
  );
}

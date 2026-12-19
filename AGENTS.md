# Xone V0.6 — Design Lab Handoff Notes (`design-lab` worktree)

You are in **`/Users/farazyavari/Xone-V0.6-design-lab`**, a git worktree on branch **`design-lab`** of the Xone V0.6 repo. This is the **lab-only testing environment** for UI/UX redesign experiments. The baseline prototype lives at `/Users/farazyavari/Xone-V0.6` on branch `main` and must stay clean of lab-only styling unless the user approves porting a direction.

## Current repo / published state (important for a new session)
- **You are in the current workspace for UI/design work:** `/Users/farazyavari/Xone-V0.6-design-lab` (branch `design-lab`). It contains all latest changes (audit/redesign, real Kish timing + milestones + approved-MPP progress, real PMO CDE folders/docs, image PDF previews, 4 real approved clashes in BIM 3D viewer, full-width Gantt with the Construction BIM/clash column removed).
- **Published repo:** `https://github.com/rasmteam/xone-v0.6` — branch `main` mirrors this worktree (latest code commit `32ffe04`), branch `gh-pages` holds the deployed build. **Live preview:** `https://rasmteam.github.io/xone-v0.6/`.
- The local `/Users/farazyavari/Xone-V0.6` checkout is the older baseline branch `main` and is **stale/not synced** — do not edit it for current UI work. Use the lab folder above.
- `assets/` is untracked local source material (not in git); `public/previews/` and `public/clashes/` are committed generated images needed by the site.

## UI design quick map (where to work)
- Dashboards (already redesigned with `.xn-*` system): `src/views/DashboardView.tsx` (Design Manager), `src/views/ConstructionDashboardView.tsx` (Construction Manager, now full-width Gantt with no BIM/clash column).
- Redesign design system / tokens: `src/lab/redesign.css`; theme palettes & generated overrides: `src/lab/LabToolbar.tsx` + `scripts/gen-lab-css.py` → `python3 scripts/gen-lab-css.py` → `src/lab/lab.css`.
- Other pages still on legacy Tailwind layout but themed via lab CSS: Login (`src/views/LoginView.tsx`), Role Selection (`RoleSelectionView.tsx`), Portfolio (`PortfolioView.tsx`), CDE (`CdeFilesView.tsx`), BIM/Clash (`ClashDetectionView.tsx` + `src/modals/ApprovedClashDetailModal.tsx`), Approvals (`ApprovalsView.tsx`), Permissions (`PermissionsView.tsx`), shared shell (`Header.tsx`, `Sidebar.tsx`, modals `src/modals/*`, `Toast.tsx`).
- Real-data modules to keep intact: `src/data/kishSchedule.ts`, `kishDocuments.ts`, `kishClashes.ts`; generated previews in `public/previews/` + `public/clashes/` (scripts in `scripts/`).
- Build/verify UI changes: `npm run lint` + `npm run build`; dev server `npm run dev` → http://localhost:3001. Design Lab panel (bottom-left) switches theme/corners/shadow; default Baran Warm. Keep Markazi Text + Baran green locks.

## Run & verify
```bash
cd ~/Xone-V0.6-design-lab
npm run dev      # http://localhost:3001 (package.json dev script is set to 3001)
npm run lint     # tsc --noEmit
npm run build    # vite build
```
Main baseline runs on port 3000 (its README port text is stale; `package.json` uses 3000). Dependencies are installed in both worktrees.

Demo flow: login submit (any values) → role selection (`ورود به پیشخوان`) → portfolio → click **«ورود به پیشخوان پروژه جاری»** on **باران کیش (پروژه پرچم‌دار)** → dashboard. (If you click a different project's entry, the dashboard hero will show that project instead.)

## Brand locks (non-negotiable unless user changes them)
- **Markazi Text stays** — no Vazirmatn/sans switch, no font toggle in the lab panel.
- **Baran green stays primary** — never swap for blue/navy. Supporting neutrals/accents (ivory/paper, bronze, cool gray, mint) can vary.
- Persian RTL UI, Persian numerals, bidi isolation for Latin codes/signed numbers.

## Lab architecture
- `src/lab/LabToolbar.tsx` — floating Design Lab panel (bottom-left) rendered outside `#root`. Controls: theme, card corners (default/sharp/soft), card shadow (flat/default/elevated). Persists to `localStorage` key `xone-design-lab:prefs:v2`. Default/lead theme = **Baran Warm**.
- `src/lab/lab.css` — **generated** theme-token override stylesheet (maps existing Tailwind utility classes & inline SVG colors to `--lab-*` variables). Do not hand-edit; edit `scripts/gen-lab-css.py` and run:
  ```bash
  python3 scripts/gen-lab-css.py
  ```
  It scans `src/**/*.tsx` + `index.html` for color tokens and regenerates `src/lab/lab.css` (also contains the toolbar CSS). Theme variables and contrast-tuned neutral scales are defined in the `THEMES` dict in that script. Palette overrides only apply to non-`original` themes.
- `src/lab/redesign.css` — semantic design system for the redesigned dashboards: `.xn-page`, `.xn-hero`, `.xn-kpi*`, `.xn-panel*`, `.xn-tag`, `.xn-btn`, `.xn-ms-*` (milestones), `.xn-toast*`, etc. Uses `--xn-*` tokens derived from `--lab-*` theme vars and participates in the radius/shadow lab controls.
- `src/main.tsx` — imports `index.css`, `lab.css`, `redesign.css`; calls `initLab()` and mounts `<LabToolbar />` in `#lab-root`.

## Theme presets (all Baran-green primary)
- `warm` — **lead direction**: forest teal `#0F5A4F` + ivory `#F1EDE4` / paper `#FCFAF5` + bronze `#8A6533`.
- `original` — baseline teal `#00716B` on `#E3E8EF` (comparison).
- `quiet` — muted deep teal on cool neutrals.
- `crisp` — brighter Baran green + mint tints + terracotta.

## What has been redesigned (iteration 1)
- `src/views/DashboardView.tsx` and `src/views/ConstructionDashboardView.tsx` were rewritten on the lab branch using `.xn-*` semantic classes: hero strips with project context, unified 5-card KPI rows, approvals table/tabs, clash chart (Design dashboard only), full-width schedule Gantt on Construction dashboard, milestone strips, 3 support cards. The BIM/clash panel was removed from the Construction Manager homepage to give the Gantt full width. All original interactions/props/toast triggers are preserved.
- `src/components/Toast.tsx` — fixed pile-up bug: per-toast 3.6s timers, capped to 2 visible, compact `.xn-toast*` styling above the lab pill.
- `src/views/LoginView.tsx` & `src/views/RoleSelectionView.tsx` — removed failed `lh3.googleusercontent.com` images; replaced with CSS banner pattern/watermark and inline brand lockup.
- `src/App.tsx` — presentation bar (`نسخه آزمایشی CDE`) now minimized by default, expanded-state contrast improved.
- `src/views/DashboardView.tsx` also has bidi-isolated signed numbers; tabs no longer misuse `role="tablist"`.

## Data status
- **Real Baran Kish schedule + milestones are imported in the lab** from the user-attached files in `assets/`:
  - `assets/بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750 - A3.pdf`
  - `assets/بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750-مصوب.mpp`
  - `assets/مایلستون‌های پروژه/مایلستون‌های پروژه باران کیش یک.pdf`
  Structured data lives in `src/data/kishSchedule.ts` (566 days, 1404/06/01 → 1405/12/29, Rev 0.1, prepared 1404/09/17; 49 tasks; 2 contract phases; 9 milestones; schedule note; **percent-complete values from the approved MPP**). Helpers: `faDigits`, `kishDayOffset`, `KISH_SCHEDULE_SPAN_DAYS`.
- Real approved-MPP progress now shown in UI: overall **30%**, Phase 1 **38%**, Phase 2 **6%**, **2 of 9 milestones completed** (`1.1` start and `1.2.1.5` Phase-1 design approval = 100%; rest 0%). Phase 2 task progress from MPP: interior architecture 0%, landscape 50%, energy booklet 50%; Phase 1 services 100%, architecture Phase 2 1%, structure 2%, electrical 2%, mechanical 2%.
- **Parsing `.mpp` (approved source):** installed `openjdk` via Homebrew (`/opt/homebrew/opt/openjdk/libexec/openjdk.jdk/Contents/Home`) and Python package `mpxj` + `JPype1`. Latest `mpxj` Java classes are under `org.mpxj.*` (not `net.sf.mpxj.*`). Use a venv, set `JAVA_HOME`, start JPype with jars from `mpxj.mpxj_dir`, then `jpype.JClass('org.mpxj.reader.UniversalProjectReader')().read(path)`; iterate `project.getTasks()` (`getID`, `getName`, `getWBS`, `getOutlineLevel`, `getStart`, `getFinish`, `getDuration`, `getPercentageComplete`, `getSummary`, `getMilestone`).
- Where the real timing data is used:
  - `DashboardView`: KPI 2 (program duration/weights) + milestones panel (`ScheduleMilestones`).
  - `ConstructionDashboardView`: hero chips, KPI 2 (Phase 2 contract), full-width `ScheduleGantt` panel (phases + main work packages), milestones panel (`ScheduleMilestones`). The old BIM/clash column (stat tiles, histogram, callout) was removed from this homepage; clash data lives on the BIM page.
- **All other Kish figures remain prototype mock content** (financial progress, clashes/BIM, approvals, IPC, MoM, CDE documents, daily report buttons, etc.). Do not replace them until the user provides the real data for each area. User rule: **only use files the user explicitly attaches; do not pull data from Downloads/other folders on your own.**
- **Real CDE documents & folder branch imported in the lab** from the user-approved assets folders (`نامه‌ نگاری‌ها`, `صورت جلسات اخیر`, `برنامه زمان بندی طراحی پروژه`, `مایلستون‌های پروژه`) — data in `src/data/kishDocuments.ts`:
  - `KISH_PMO_FOLDER` is prepended to `CDE_FOLDERS`; `KISH_REAL_DOCUMENTS` (15 files) prepended to `CDE_DOCUMENTS` in `src/data/mockData.ts`.
  - Tree: `PMO` → `مکاتبات (Correspondence)` → `EXPORT (صادره)` / `IMPORT (وارده)` → `CONSULTANT` / `EMPLOYER` (9 files) · `صورت‌جلسات (MoM)` (3 signed minutes 07422 / 07426 / 07442) · `برنامه‌ریزی و کنترل (Planning)` → `برنامه زمان‌بندی (Schedule)` (PDF Rev 0.1 + approved MPP Rev 23) · `مایلستون‌ها (Milestones)` (PDF).
  - `CdeFilesView` folder tree is now **data-driven recursive** (live document counts, default folder `f-pmo`); supports `MPP` format filter/badge; old mock branches remain below the real PMO branch.
  - Dashboard MoM cards now list the 3 real signed minutes and deep-link to `f-pmo-mom`; Design dashboard "Recent CDE uploads" card shows the 4 latest real CDE docs (`KISH_RECENT_CDE_DOC_IDS`) and links to `f-pmo`. Other dashboard metrics/cards remain mock until further data is supplied.
- **PDF preview system (image-based)**: `scripts/generate-pdf-previews.py` renders the 14 real PDFs in `assets/` into `public/previews/<doc-id>/page-NN.webp` (67 pages total, 1300px wide WebP). `previewPageCount` on each real `CdeDocument` (in `src/data/kishDocuments.ts`) maps docs to their page images. `src/modals/RealDocumentDossierModal.tsx` (routed from `DocumentDossierModal.tsx` via `isKishRealDocument`) shows the actual PDF page as an image with prev/next + page selector + full-size link and real metadata/CDE path; MPP shows a no-preview placeholder. Re-run `python3 scripts/generate-pdf-previews.py` if the PDFs in `assets/` change; to preview a new PDF doc add `previewPageCount` and a matching `public/previews/<doc-id>/` folder. Old mock docs still use the legacy static dossier modal.
- **Real approved clashes in BIM 3D viewer** (from user-attached `~/Downloads/توضیحات تداخلات.pdf`): `src/data/kishClashes.ts` holds the 4 approved clashes (`CL-002`, `CL-003`, `CL-004`, `CL-014`) with real fields only (status «بحرانی، قابل حل», involved elements, description, location «سقف راهرو البی طبقه همکف»/«سقف البی طبقه همکف», common note «تمامی داده‌های مکانیکال و الکتریکال به صورت پیش‌فرض است…»). Their 4 annotated reference images were extracted to `public/clashes/cl-002.webp` … `cl-014.webp`. The 3D Clash Explorer in `ClashDetectionView.tsx` now shows these 4 clashes (image, zoom controls, real HUD fields); `ApprovedClashDetailModal.tsx` shows real-field dossier. Old register/heatmap/KPIs and `CLASHES` mock registry remain untouched; legacy `ClashDetailModal` still used by the register.
- Baran Kish = `PROJECTS[0]`, id `baran-kish`, code `PRJ-KISH` (portfolio card still has the old mock profile: 560 units, 13 floors, 140k m², 35% progress, 2,850B toman budget, LOD 350, 14 clashes, 284 docs — untouched for now).
- Work only in the lab (`~/Xone-V0.6-design-lab`); do not port to `main` unless the user approves.

## Verification / audit state
See `DESIGN-AUDIT.md` for full audit + results. Summary:
- `npm run lint` + `npm run build` pass; 0 failed network requests; no horizontal overflow at 1440px.
- Axe (WCAG 2 A/AA + best-practice) on Baran Warm: **Design dashboard 0 violations; Construction dashboard 0 violations** (were 10 and 39 contrast failures before).
- CDE 37→0 contrast failures, BIM 30→2, Portfolio 27→0, Permissions 15→0, Approvals 5→0, Role selection 4→3.
- Tiny text (<11px): Design dashboard 46→9, Construction 19→9.
- Audit tooling used Playwright (`playwright-core` + system Chrome) + `axe-core` from a temp folder; `designkit` is also on PATH (`designkit audit <url> --json`, `designkit shoot`). You may need to recreate Playwright scripts for interactive flow audits.

## Remaining next-pass items (secondary pages, not dashboards)
- Role selection: 3 contrast items in header/meta row; heading-order.
- BIM: 2 contrast items in conflict severity badges; keyboard-focusable scrollable panels (also CDE).
- Approvals: unlabeled table checkboxes; empty table header.
- Portfolio / Permissions: accessible names for select controls; heading order.
- Add `<h1>`/landmark on non-dashboard views.

## Gotchas
- `lab.css` is generated from token scanning: if you add new Tailwind palette/hex classes to TSX, rerun `scripts/gen-lab-css.py`. If you remove classes, their override rules drop out (fine).
- `.xn-*` classes in `redesign.css` rely on `--lab-*` vars defined at `:root` and overridden by `html[data-lab-theme="..."]`; new tokens must be added to all theme blocks via the generator.
- Do not connect this project to Open Design / Hermes (explicitly dropped by user).
- Keep dev servers in background; stop with SIGTERM on the Vite listener if needed (main 3000 / lab 3001).

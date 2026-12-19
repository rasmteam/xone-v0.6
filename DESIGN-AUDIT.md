# Xone V0.6 — Design Audit & Lab Redesign (Iteration 1)

Lab only: `~/Xone-V0.6-design-lab` · branch `design-lab` · http://localhost:3001
Main prototype (`~/Xone-V0.6`, branch `main`) is untouched.

Brand locks: **Markazi Text** stays as the typeface; **Baran green** stays the primary color.

## 1. Audit findings (baseline, before redesign)

### Visual / UI
- **KPI/card system is inconsistent.** KPI cards mix layouts, sizes, tints and icon treatments; 10–12px labels in Markazi Text are hard to read at dashboard scale (46 tiny text elements on the design dashboard, 19 on construction).
- **Green is overused.** Green fills, borders, chips, icons and text appear everywhere, flattening hierarchy. Supporting cards and footer CTAs compete with primary actions.
- **Weak page framing on the Design Manager dashboard.** No title/intro strip (Construction already had one), so the page starts abruptly with KPI cards.
- **Nested containers & shadows.** Heavy reliance on cards inside cards and shadows despite light surfaces, reducing scannability.
- **Presentation bar** (floating bottom bar) covered dashboard content in every viewport.
- **Broken brand imagery.** 3 remote `lh3.googleusercontent.com` images failed (`ERR_BLOCKED_BY_ORB`): login banner, role-selection badge mark and center group logo.

### Interaction / UX bugs
- **Toast pile-up.** One shared 4s timer keyed to the latest toast; a fast demo flow (login → role → portfolio → dashboard) left **6 toasts stacked** over the dashboard for ~20 seconds, covering the left third of the screen.
- Presentation bar defaulted to expanded, overlaying the bottom of every page.

### Accessibility (axe-core, 1440px, WCAG 2 A/AA + best practice)
| Screen | Contrast violations | Other notable |
|---|---|---|
| Login | 1 | missing `<h1>`/`<main>` landmarks, 10 region issues |
| Role selection | 4 | heading order |
| Portfolio / project select | 27 | select without accessible name, heading order |
| Design dashboard | 10 | missing `<h1>`/landmark |
| Construction dashboard | 39 | — |
| CDE | 37 | scrollable region not focusable |
| BIM | 30 | scrollable region not focusable |
| Approvals | 5 | 4 unlabeled checkboxes, empty table header |
| Permissions | 15 | unlabeled control + select |

No horizontal overflow at 1440px on any audited screen.

## 2. Redesign applied in the lab

**Lead direction: Baran Warm** — forest teal (`#0F5A4F` family) + ivory/paper surfaces (`#F1EDE4` / `#FCFAF5`) + restrained bronze accent (`#8A6533`). Other green-only presets remain in the Design Lab panel for comparison: Baran Original, Baran Quiet, Baran Crisp.

### Design system (`src/lab/redesign.css`, lab only)
- Semantic component classes (`.xn-page`, `.xn-hero`, `.xn-kpi`, `.xn-panel`, `.xn-tag`, `.xn-btn`, `.xn-ms-*`, `.xn-toast`, …) built on theme CSS variables, so the Design Lab panel still switches themes, corner radius, shadow and density-locked Markazi font.
- Typography scale raised for Markazi: 45px KPI numerals, 20–21px panel titles, 15–16px body titles, 13.5–14.5px metadata; tabular numerals for figures.
- Contrast-tuned neutral scales for non-original themes; muted text darkened for WCAG AA.
- Logical RTL properties, `dir="ltr"` isolation for signed numbers, project codes, dates and Latin identifiers.
- Cards: 22px radius, hairline borders, soft layered shadow; consistent KPI anatomy (label + icon → value/ring + delta → footer).

### Dashboards (both rewritten on the lab branch)
- **Design Manager dashboard**: new hero strip with project context; unified 5-card KPI row; restyled approvals table (tabs, format badges, SLA tags, primary CTA); restyled clash coordination chart; cleaner 8-step milestone timeline; consistent 3 support cards (IPC, MoM, CDE uploads).
- **Construction Manager dashboard**: new hero with week/phase chip, live update indicator and primary CTA; unified KPI row (WBS, financial, change orders, SLA); refined S-curve panel with phases and labels (SVG uses Markazi); BIM/clash panel with stat tiles, histogram and callout; 7-step milestone stepper; consistent 3 support cards.
- All original interactions preserved: navigation, document dossier, Excel IPC modal, clash filter presets, CDE folder deep links, toast triggers.

### Cross-cutting lab fixes
- **Toasts**: per-toast 3.6s timers, capped at 2 visible, compact restyle, moved above the Design Lab pill.
- **Broken images removed**: login banner now uses a CSS pattern + watermark; role-selection logos replaced with an inline brand lockup (0 failed requests).
- **Presentation bar**: minimized by default to a small pill; expanded-state hover/menu contrast improved.
- **Design Lab defaults**: Baran Warm is the lead/default preset; storage key bumped to `v2`; typography lock "Markazi Text · brand locked".

## 3. Verification (after redesign, Baran Warm, 1440px)

- TypeScript (`npm run lint`) and production build pass.
- Failed network requests: **0**.
- Axe violations:
  - Design dashboard: **0** (was 10 contrast + structural)
  - Construction dashboard: **0** (was 39 contrast)
  - CDE contrast **37 → 0**; BIM **30 → 2**; Portfolio **27 → 0**; Permissions **15 → 0**; Approvals **5 → 0**; Role selection **4 → 3**
- Tiny text (<11px): Design dashboard **46 → 9**, Construction **19 → 9**.
- No horizontal overflow on any audited screen.

### Remaining for next pass (secondary pages)
- Role selection: 3 contrast items in header meta; heading-order.
- BIM: 2 contrast items in conflict severity badges; keyboard-focusable scrollable panels (also CDE).
- Approvals: unlabeled table checkboxes; empty table header.
- Portfolio/Permissions: accessible names for select controls; heading order.
- Add page `<h1>` landmarks on non-dashboard views.

## 4. How to preview
- Lab redesign (Baran Warm default): http://localhost:3001
- Baseline prototype (untouched): http://localhost:3000
- Design Lab panel (bottom-left) switches: theme, card corners, card shadow.

## 5. Real data imported — timing & milestones (iteration 2)

Source files (provided by user in `assets/`):
- `assets/بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750 - A3.pdf` — program schedule (2 pages, A3), Rev 0.1, prepared 1404/09/17.
- `assets/بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750-مصوب.mpp` — approved Microsoft Project source.
- `assets/مایلستون‌های پروژه/مایلستون‌های پروژه باران کیش یک.pdf` — 9 project milestones with WBS + target dates.

Data module: `src/data/kishSchedule.ts`
- Project span **566 days**, **1404/06/01 → 1405/12/29**, **49 tasks**, **2 contract phases**, **9 milestones**.
- Phase 1 contract: 421 days, weight 73.88% (1404/06/01 → 1405/08/04).
- Phase 2 contract: 145 days, weight 26.12% (1405/08/04 → 1405/12/29).
- 9 milestones: start (1.1), employer approvals for Phase 1 design, Phase 2 architecture, structure, electrical, mechanical, employer coordination, interior architecture Phase 2, finish (1.4).
- Schedule note: adding 6 employer-approval milestones shifted the program end by 30 days; engineering activities are planned without interruption.

UI wiring (lab only, Baran Warm default):
- **Approved MPP parsed** (after installing Homebrew `openjdk` + `mpxj`/`JPype1` in a temp venv): schedule dates match the PDF; the MPP adds real completion: overall **30%**, Phase 1 **38%**, Phase 2 **6%**, milestones 1.1 and 1.2.1.5 at **100%** (2 of 9 completed), rest 0%.
- **Design Manager dashboard**: KPI 2 replaced with real program duration (566 days), date range, task/milestone counts, overall progress 30% and phase progress (38% / 6%); timeline panel replaced with the 9 real milestones (completed ones get check dots), header chips show **۲ از ۹ مایل‌استون تکمیل شده** + **پیشرفت کل: ۳۰٪** + Rev 0.1; schedule note + prepared date in footer.
- **Construction Manager dashboard**: hero chips show schedule title/Rev/dates; KPI 2 replaced with Phase 2 contract (145 days, 26.12% weight, approved progress 6%, date range); WBS/S-Curve panel replaced with a real **Gantt of the 2 contract phases + 8 main work packages** (`ScheduleGantt`, positioned from real Jalali dates, bars include real approved progress fills + percent labels); milestone stepper replaced with the same 9 real milestones (`ScheduleMilestones`).
- Other dashboard data (financials, clashes, approvals, IPC, MoM, CDE docs) intentionally left as-is until real data is supplied.
- Verification: `npm run lint` + `npm run build` pass; axe violations on both dashboards remain **0**; no failed network requests; no horizontal overflow at 1440px.

## 6. Real CDE structure — correspondence, minutes, planning (iteration 3)

Real files provided by the user in `assets/` were transcribed into `src/data/kishDocuments.ts`; `KISH_PMO_FOLDER` and `KISH_REAL_DOCUMENTS` (15 files) are prepended to `CDE_FOLDERS` / `CDE_DOCUMENTS` in `src/data/mockData.ts`.

CDE placement (PMO branch, default CDE view `f-pmo`):

| Source folder (assets/) | CDE folder path | Files |
|---|---|---|
| `نامه‌ نگاری‌ها/EXPORT/CONSULTANT` | `PMO / CORRESPONDENCE / EXPORT / CONSULTANT` | `...-ARC-LETTER-012/013/014` — معماران معاصر جوان (الهام رضوی) to استودیو پیدا |
| `نامه‌ نگاری‌ها/EXPORT/EMPLOYER` | `PMO / CORRESPONDENCE / EXPORT / EMPLOYER` | `...-DOC-LETTER-14/15/16` — دفتر فنی مشاور to کارفرما |
| `نامه‌ نگاری‌ها/IMPORT/CONSULTANT` | `PMO / CORRESPONDENCE / IMPORT / CONSULTANT` | پیشنهاد طرح CNC جداره کارگاهی — استودیو پیدا (حسین کریمی), 1405/09/18 |
| `نامه‌ نگاری‌ها/IMPORT/EMPLOYER` | `PMO / CORRESPONDENCE / IMPORT / EMPLOYER` | ۲ ضابطه ایمنی حریق کیش (مقاوم‌سازی سازه‌های فولادی ویرایش ۱۴۰۰؛ درهای مقاوم حریق شهریور ۱۳۹۹) |
| `صورت جلسات اخیر` | `PMO / MINUTES` | صورت‌جلسات امضا‌شده ۰۷۴۲۲ (۱۴۰۵/۰۷/۲۱، ۲ص)، ۰۷۴۲۶ (۱۴۰۵/۰۸/۰۴، ۱ص)، ۰۷۴۴۲ (۱۴۰۵/۰۹/۲۱، ۱ص) — هم‌افزایی هموندان پروژه باران کیش |
| `بزنامه زمان بندی طراحی پروژه` | `PMO / PLANNING / SCHEDULE` | PDF برنامه Rev 0.1 (۱۴۰۴/۰۹/۱۷) + فایل Microsoft Project مصوب Rev 23 (پیشرفت ۳۰٪) |
| `مایلستون‌های پروژه` | `PMO / PLANNING / MILESTONES` | PDF ۹ مایلستون کلیدی |

UI/data changes:
- `CdeFilesView` folder tree rewritten to render recursively from `CDE_FOLDERS` (live document counts, search-aware, deep nesting); default selected folder = `f-pmo`; old mock CDE branches remain below the PMO branch.
- Added `MPP` to `CdeDocument.format` and CDE format filter/badge; real docs listed with title, ISO code, revision, author, status.
- Dashboard MoM cards (Design + Construction) now list the 3 real signed minutes and deep-link to `f-pmo-mom`; Design dashboard "Recent CDE uploads" card shows the 4 latest real CDE docs and links to `f-pmo`.
- Notes: meeting-minute scans are handwritten; header metadata (number/date/subject) was read manually — attendee/action text was not transcribed. JSX code for old mock CDE folders/docs remains in data and still renders.
- Verification: `npm run lint` + `npm run build` pass; no failed network requests; both dashboards remain 0 axe violations.

## 7. PDF image preview system (iteration 4)

- `scripts/generate-pdf-previews.py` renders all 14 real PDF documents from `assets/` into WebP page images under `public/previews/<doc-id>/page-NN.webp` (67 pages total, 1300px wide, quality 80, ~5.5 MB).
- `CdeDocument.previewPageCount` added (optional); set for the 14 real PDF docs in `src/data/kishDocuments.ts` (37 pages for fire-coating regulation, 16 for fire-door regulation, 2 for minutes 07422, 2 for schedule PDF, 1 for the rest). The approved `.mpp` has no preview (shows a clear placeholder).
- New `src/modals/RealDocumentDossierModal.tsx`, routed from `DocumentDossierModal.tsx` for real Kish PMO docs (`isKishRealDocument`):
  - Displays the actual PDF content page-by-page as images (object width full, link "نمایش در اندازه کامل" opens image in new tab), with previous/next buttons and a page `<select>` for multi-page documents (e.g. 37-page regulation, 2-page minutes/schedule).
  - Replaces the old static Alpha-tower chrome for real docs with real document title, ISO code, status, suitability code, metadata rows (discipline, author, role, date, revision, size, format, status), CDE folder path and a current-version card.
  - MPP document shows a "no image preview for this format" placeholder plus metadata.
- Legacy mock documents keep the old dossier modal unchanged.
- Verified with Playwright: default CDE PMO row count 15; single-page letter preview, 2-page schedule page 2 navigation, 37-page fire-coating page 2 navigation, MPP placeholder, minutes 07422 page 1/2 preview — all preview images load with naturalWidth 1300, 0 failed `/previews/` requests; `npm run lint` + `npm run build` pass.

## 8. Real approved clashes in BIM 3D viewer (iteration 5)

Source: user-attached `~/Downloads/توضیحات تداخلات.pdf` (4 slides, each with annotated 3D reference image + fields + common note).

- `src/data/kishClashes.ts` — 4 approved clashes with real fields only:
  - `CL-002` | کانال هوا + لوله آب سرد | عدم تعریف فضای آزاد میان کانال هوا و لوله آب سرد در تاسیسات | سقف راهرو البی طبقه همکف
  - `CL-003` | نگهدارنده سینی کابل + نگهدارنده داکت | تداخل در فاصله‌گذاری و جانمایی تجهیزات نگهدارنده | سقف راهرو البی طبقه همکف
  - `CL-004` | پلنیوم باکس سقف کاذب + دریچه خطی هوا | اختلاف ارتفاع یا تراز نصب پلنیوم باکس نسبت به سقف کاذب | سقف راهرو البی طبقه همکف
  - `CL-014` | HVAC + سقف کاذب | کانال HVAC وارد فضای پلنیوم شده و ۱۵۰ میلی‌متر از عمق موجود سقف کاذب تجاوز می‌کند | سقف البی طبقه همکف
  - All: وضعیت «بحرانی، قابل حل» + note «لازم به ذکر است تمامی داده‌های مکانیکال و الکتریکال به صورت پیش‌فرض است و هنوز مدارک اصلی پروژه کامل نشده است.»
- Reference images extracted from PDF pages to `public/clashes/cl-002.webp` (724×685), `cl-003.webp` (724×628), `cl-004.webp` (724×677), `cl-014.webp` (1111×528).
- 3D Clash Explorer (`ClashDetectionView.tsx`) now uses these 4 clashes: side list shows 4 real clashes; selecting one swaps the reference image + all shown info; working image controls (zoom in/out/reset, full-size new tab) replace fake orbit/pan/section buttons; HUD shows only real status, elements, location, description and common note (removed penetration, coordinates, element IDs, zone, age, assigned person and fabricated coordinator note).
- New `src/modals/ApprovedClashDetailModal.tsx` (opened from viewer's «مشاهده شناسنامه کامل تعارض» / «شناسنامه فنی») shows real fields + image + note only.
- Legacy clash register/heatmap/KPIs and `CLASHES` mock registry left untouched; legacy `ClashDetailModal` remains for the mock register and its 3D button now just opens the approved viewer with an explanatory toast.
- Verified with Playwright: 4 side items, CL-002→CL-003→CL-004→CL-014 swap images (all loaded, 0 failed `/clashes/` requests), zoom control changes zoom (reset works), approved modal shows CL-014 real fields and no fake penetration label; `npm run lint` + `npm run build` pass; dashboards remain 0 axe violations.

## 9. Construction homepage cleanup — full-width Gantt (iteration 6)

- Removed the **BIM & Clash Coordination column** (stat tiles, 4-week clash-reduction histogram, critical-conflict callout, footer link) from `ConstructionDashboardView.tsx`.
- The **Design Schedule & Contract Phases Gantt** now spans the full content width (section wrapper no longer uses 8/4 grid), so work-package labels/meta and bars have much more room; `histColumns` and unused `onNavigate` were removed from the component (prop kept in interface for App compatibility).
- Clash information remains available on the BIM page (with the 4 real approved clashes in the 3D viewer); the Design Manager dashboard's clash coordination chart is unchanged.
- Verified: `npm run lint` + `npm run build` pass; full-page screenshot at 1440px shows the full-width Gantt with all 10 rows legible and no overflow.

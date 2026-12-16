import React from 'react';
import { Project, NavigationTab } from '../types';

interface ConstructionDashboardViewProps {
  currentProject: Project;
  onNavigate: (tab: NavigationTab) => void;
  onTriggerToast: (title: string, desc: string, type?: 'success' | 'error' | 'info') => void;
  onNavigateToCdeFolder?: (folderId?: string) => void;
}

const histColumns = [
  { value: '۴۵', week: 'W41', height: 72, mix: 26, current: false },
  { value: '۳۲', week: 'W42', height: 50, mix: 42, current: false },
  { value: '۲۱', week: 'W43', height: 32, mix: 66, current: false },
  { value: '۱۲', week: 'W44', height: 18, mix: 100, current: true },
];

const scPhases = [
  { name: 'فاز فونداسیون و حائل', value: '۱۰۰٪', width: '100%', note: 'پایان یافته و تحویل دائم', noteBrand: false, accent: false },
  { name: 'اسکلت بتنی (تا سقف ۲۲)', value: '۸۸٪', width: '88%', note: 'زون A بتن‌ریزی فعال', noteBrand: true, accent: false },
  { name: 'تاسیسات مکانیکی و شفت', value: '۴۲٪', width: '42%', note: 'رایزرها در طبقات ۶ الی ۱۶', noteBrand: false, accent: false },
  { name: 'نازک‌کاری و وال‌پست', value: '۱۵٪', width: '15%', note: 'تیغه‌چینی زیرزمین ۲ و ۱', noteBrand: false, accent: true },
];

const scXLabels = [
  'W01 (تجهیز)',
  'W12 (گودبرداری)',
  'W24 (فونداسیون)',
  'W36 (سقف طبقه ۱۰)',
  'W44 (امروز • سقف ۲۲)',
  'W52 (تکمیل اسکلت)',
  'W68 (تاسیسات نهایی)',
];

const siteFiles = [
  { ext: 'TIF', cls: 'is-rvt', name: 'Drone_Survey_W44_Orthophoto.tif', time: '۲ ساعت پیش' },
  { ext: 'PDF', cls: 'is-pdf', name: 'QC_Concrete_Test_28D_Floor21.pdf', time: '۵ ساعت پیش' },
  { ext: 'IFC', cls: 'is-ifc', name: 'Alpha_Tower_Structural_R14.ifc', time: 'دیروز' },
];

export const ConstructionDashboardView: React.FC<ConstructionDashboardViewProps> = ({
  currentProject,
  onNavigate,
  onTriggerToast,
  onNavigateToCdeFolder
}) => {
  return (
    <div className="xn-page" dir="rtl">
      {/* HERO / SUB-BAR */}
      <section className="xn-hero">
        <div className="xn-hero-main">
          <div className="xn-hero-icon">
            <span className="material-symbols-outlined">apartment</span>
          </div>
          <div>
            <div className="xn-eyebrow"><span className="xn-dot" /> پیشخوان مدیر ساخت و هماهنگی کارگاه</div>
            <h1>
              {currentProject.name}
              <span className="xn-hero-code xn-ltr">({currentProject.code})</span>
            </h1>
            <p className="xn-hero-sub">مدیریت طرح و ساخت گروه باران • پایش اجرای کارگاه و انطباق با مدل BIM</p>
          </div>
        </div>
        <div className="xn-hero-meta">
          <span className="xn-chip xn-chip-brand">هفته ۴۴ • فاز ۲ سازه</span>
          <span className="xn-live"><span className="xn-live-dot" /> آخرین به‌روزرسانی زنده کارگاه: ۱۰ دقیقه پیش</span>
          <button
            onClick={() => onTriggerToast('ثبت گزارش روزانه', 'فرم ثبت گزارش روزانه کارگاه باز شد.', 'info')}
            className="xn-btn xn-btn-primary"
            type="button"
          >
            <span className="material-symbols-outlined">add_task</span>
            ثبت گزارش روزانه جدید
          </button>
        </div>
      </section>

      {/* SECTION 1: 5 KPI METRIC CARDS */}
      <section className="xn-kpi-grid">
        {/* Card 1: Manager Immediate Actions */}
        <article className="xn-kpi is-warn">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">اقدام مدیر ساخت</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">notification_important</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-accent">۵</span>
              <span className="xn-kpi-caption">مورد در صف کارتابل</span>
              <span className="xn-tag xn-tag-danger">
                <span className="material-symbols-outlined">timer</span>
                مهلت پاسخ فوری: کمتر از ۲۴ ساعت
              </span>
            </div>
          </div>
          <div className="xn-kpi-lines">
            <div><span>۳ مورد SLA فوری</span><b style={{ color: 'var(--lab-accent-ink)' }}>۲ صورت‌وضعیت</b></div>
            <div><span>۱ دستور تغییر مصالح</span><b>۲ گزارش تحویل</b></div>
          </div>
        </article>

        {/* Card 2: Physical Progress */}
        <article className="xn-kpi">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">پیشرفت فیزیکی (WBS)</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">construction</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-brand">۶۲.۴۰٪</span>
              <span className="xn-kpi-caption is-success"><span dir="ltr">+۱.۸۲٪</span> این هفته</span>
            </div>
            <div className="xn-ring" style={{ '--p': '62.4%' } as React.CSSProperties} />
          </div>
          <div className="xn-kpi-foot">
            <span>خط مبنا مصوب (Baseline): ۶۵.۸۰٪</span>
            <span className="is-danger"><span dir="ltr">−۳.۴٪</span> انحراف</span>
          </div>
        </article>

        {/* Card 3: Financial Progress */}
        <article className="xn-kpi">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">پیشرفت مالی پیمانکار</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">payments</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-brand">۵۸.۵٪</span>
              <span className="xn-kpi-caption">۳.۴ از ۵.۸ م.ت</span>
            </div>
            <div className="xn-ring is-mid" style={{ '--p': '58.5%' } as React.CSSProperties} />
          </div>
          <div className="xn-kpi-foot">
            <span>آخرین تسویه قطعی:</span>
            <span className="is-strong">صورت‌وضعیت ۴ کارگاهی</span>
          </div>
        </article>

        {/* Card 4: Change Orders */}
        <article className="xn-kpi is-warn">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">دستورات تغییر (Change Orders)</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">published_with_changes</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-accent">۴</span>
              <span className="xn-kpi-caption">دستور کار فعال</span>
              <span className="xn-tag xn-tag-accent"><span dir="ltr">+۱,۲۵۰,۰۰۰,۰۰۰</span> تومان اثر ریالی</span>
            </div>
          </div>
          <div className="xn-kpi-foot">
            <span>جاری:</span>
            <span className="is-strong">#۴۲ اصلاح سنگ تراورتن نما</span>
          </div>
        </article>

        {/* Card 5: SLA Delays */}
        <article className="xn-kpi is-danger">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">معوقات زمانی (SLA)</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">hourglass_bottom</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-danger">۳</span>
              <span className="xn-kpi-caption">مدرک فراتر از مهلت</span>
              <span className="xn-tag xn-tag-danger">نقشه ازبیلت شفت (۸ روز تاخیر)</span>
            </div>
          </div>
          <div className="xn-kpi-foot">
            <button
              onClick={() => onTriggerToast('صدور اخطار تاخیر', 'اخطار کتبی تاخیر کارگاهی برای پیمانکار ثبت و ارسال شد.', 'info')}
              className="xn-link is-danger"
              type="button"
            >
              صدور اخطار تاخیر کارگاهی
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
          </div>
        </article>
      </section>

      {/* SECTION 2: WBS & S-CURVE + BIM CLASH */}
      <section className="xn-row-2 xn-row-2--8-4">
        {/* WBS & S-Curve */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">stacked_line_chart</span></div>
              <div>
                <h2 className="xn-panel-title">برنامه زمان‌بندی و منحنی S پیشرفت (WBS &amp; S-Curve)</h2>
                <p className="xn-panel-sub">پایش همزمان خط مبنای مصوب قرارداد در برابر پیشرفت واقعی کارگاه</p>
              </div>
            </div>
            <div className="xn-panel-actions">
              <span className="xn-legend">
                <span><span className="xn-legend-dot" style={{ background: 'var(--lab-chart-muted)' }} /> خط مبنا (Baseline 65.8%)</span>
                <span><span className="xn-legend-dot" style={{ background: 'var(--lab-brand)', height: 4, width: 14, borderRadius: 2 }} /> واقعی (Actual 62.4%)</span>
              </span>
              <span className="xn-chip xn-chip-neutral">هفته ۴۴ (جاری)</span>
            </div>
          </div>
          <div className="xn-panel-body">
            <div className="xn-sc-wrap">
              <svg className="xn-sc-svg" preserveAspectRatio="none" viewBox="0 0 700 200">
                <defs>
                  <linearGradient id="xnActualGradient" x1="0" x2="132" y1="0" y2="1">
                    <stop offset="0%" style={{ stopColor: 'var(--lab-brand)', stopOpacity: 0.20 }} />
                    <stop offset="100%" style={{ stopColor: 'var(--lab-brand)', stopOpacity: 0 }} />
                  </linearGradient>
                </defs>
                <line className="xn-sc-grid" x1="0" x2="700" y1="20" y2="20" />
                <line className="xn-sc-grid" x1="0" x2="700" y1="65" y2="65" />
                <line className="xn-sc-grid" x1="0" x2="700" y1="110" y2="110" />
                <line className="xn-sc-grid" x1="0" x2="700" y1="155" y2="155" />
                <path className="xn-sc-baseline" d="M 0 190 Q 180 180 320 110 T 520 40 L 700 15" />
                <path d="M 0 190 Q 180 185 320 125 T 480 72 L 480 190 Z" fill="url(#xnActualGradient)" />
                <path className="xn-sc-actual" d="M 0 190 Q 180 185 320 125 T 480 72" />
                <line className="xn-sc-today" x1="480" x2="480" y1="38" y2="190" />
                <circle cx="480" cy="72" r="5" fill="var(--lab-brand)" stroke="#fff" strokeWidth="2" />
                <circle cx="480" cy="55" r="4" fill="var(--lab-chart-muted)" stroke="#fff" strokeWidth="1.5" />
                <rect className="xn-sc-badge" x="410" y="14" width="140" height="22" rx="5" />
                <text className="xn-sc-badge-text" x="480" y="29.5" textAnchor="middle" direction="rtl">هفته ۴۴: ۶۲.۴٪ کارگاهی</text>
              </svg>
              <div className="xn-sc-xaxis">
                {scXLabels.map((label) => (
                  <span key={label} dir="ltr" className={`xn-sc-xlabel${label.startsWith('W44') ? ' is-current' : ''}`}>{label}</span>
                ))}
              </div>
            </div>

            <div className="xn-phases">
              {scPhases.map((phase) => (
                <div key={phase.name} className={`xn-phase${phase.accent ? ' is-accent' : ''}`}>
                  <div className="xn-phase-head">
                    <span className="xn-phase-name">{phase.name}</span>
                    <span className="xn-phase-val">{phase.value}</span>
                  </div>
                  <div className="xn-phase-track">
                    <div className="xn-phase-fill" style={{ width: phase.width }} />
                  </div>
                  <span className={`xn-phase-note${phase.noteBrand ? ' is-brand' : ''}`}>{phase.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BIM & Clash Coordination */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon is-soft"><span className="material-symbols-outlined">hub</span></div>
              <div>
                <h2 className="xn-panel-title">هماهنگی و کلش‌گیری (BIM)</h2>
                <p className="xn-panel-sub">بررسی تداخل دیسیپلین‌های کارگاه</p>
              </div>
            </div>
            <span className="xn-tag xn-tag-danger">۳ کلش بحرانی</span>
          </div>
          <div className="xn-panel-body">
            <div className="xn-stat-grid">
              <div className="xn-stat-tile is-danger">
                <span className="xn-stat-label">تعارضات باز کارگاهی</span>
                <span className="xn-stat-value">۱۲ مورد</span>
                <span className="xn-stat-sub">۳ بحرانی • ۹ متوسط</span>
              </div>
              <div className="xn-stat-tile">
                <span className="xn-stat-label">رفع شده در کارگاه</span>
                <span className="xn-stat-value">۴۸ مورد</span>
                <span className="xn-stat-sub is-success">۸۰٪ موفقیت رفع</span>
              </div>
            </div>

            <div className="xn-hist-box">
              <div className="xn-hist-head">
                <span>روند کاهش تعارضات (۴ هفته اخیر)</span>
                <span className="is-positive">نزولی (-۷۳٪)</span>
              </div>
              <div className="xn-hist-chart">
                {histColumns.map((col) => (
                  <div key={col.week} className={`xn-hist-col${col.current ? ' is-current' : ''}`}>
                    <span className="xn-hist-val">{col.value}</span>
                    <div
                      className="xn-hist-bar"
                      style={{
                        height: col.height,
                        background: col.current
                          ? 'var(--lab-brand)'
                          : `color-mix(in oklab, var(--lab-brand) ${col.mix}%, var(--xn-card))`,
                      }}
                    />
                    <span className="xn-hist-week">{col.week}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="xn-callout">
              <span className="xn-callout-icon"><span className="material-symbols-outlined">report_problem</span></span>
              <div>
                <div className="xn-callout-title">تداخل کانال تهویه طبقه ۱۸ با تیر سازه‌ای B4</div>
                <div className="xn-callout-text">ارجاع شده به دفتر فنی مشاور جهت بازبینی روتینگ</div>
              </div>
            </div>
          </div>
          <div className="xn-panel-foot">
            <button onClick={() => onNavigate('bim')} className="xn-link" type="button">
              مشاهده ماتریس تداخلات BIM و مدل سه‌بعدی
              <span className="material-symbols-outlined">open_in_new</span>
            </button>
            <span className="xn-mono xn-ltr" style={{ fontSize: 12 }}>Rev. 14.2</span>
          </div>
        </div>
      </section>

      {/* SECTION 3: MILESTONES STEPPER */}
      <section className="xn-panel">
        <div className="xn-panel-head">
          <div className="xn-panel-title-wrap">
            <div className="xn-panel-icon"><span className="material-symbols-outlined">flag</span></div>
            <div>
              <h2 className="xn-panel-title">مایل‌استون‌های کلیدی فاز ساخت و اجرا</h2>
              <p className="xn-panel-sub">نقاط عطف اصلی قرارداد احداث {currentProject.name}</p>
            </div>
          </div>
          <div className="xn-panel-actions">
            <span className="xn-chip xn-chip-brand">۳ از ۷ مایل‌استون تکمیل شده</span>
            <span className="xn-chip xn-chip-positive"><span className="xn-dot" /> وضعیت کل: طبق تعهدات</span>
          </div>
        </div>
        <div className="xn-panel-body">
          <div className="xn-ms-scroll">
            <div className="xn-ms-wrap" style={{ '--xn-cols': 7, '--xn-done': 2 } as React.CSSProperties}>
              <div className="xn-ms-line" />
              <div className="xn-ms-line--done" />
              <div className="xn-ms-list">
                <div className="xn-ms is-done">
                  <div className="xn-ms-dot"><span className="material-symbols-outlined">check</span></div>
                  <div className="xn-ms-title">گودبرداری و فونداسیون رادیه</div>
                  <span className="xn-ms-status is-done">فروردین ۱۴۰۲ • تکمیل</span>
                </div>
                <div className="xn-ms is-done">
                  <div className="xn-ms-dot"><span className="material-symbols-outlined">check</span></div>
                  <div className="xn-ms-title">اسکلت زیرزمین‌ها تا تراز ۰.۰</div>
                  <span className="xn-ms-status is-done">آبان ۱۴۰۲ • تکمیل</span>
                </div>
                <div className="xn-ms is-active">
                  <div className="xn-ms-dot is-active"><span className="material-symbols-outlined">cached</span></div>
                  <div className="xn-ms-title" style={{ color: 'var(--lab-brand)' }}>بتن‌ریزی سقف ۲۲ و تکمیل اسکلت</div>
                  <span className="xn-ms-chip is-active">در حال اجرا (۸۸٪)</span>
                </div>
                <div className="xn-ms is-pending">
                  <div className="xn-ms-dot is-pending"><span style={{ fontWeight: 700, fontSize: 14 }}>۴</span></div>
                  <div className="xn-ms-title">شفت‌های مکانیکال و باسک‌داکت</div>
                  <span className="xn-ms-status">موعد: آذر ۱۴۰۳</span>
                </div>
                <div className="xn-ms is-pending">
                  <div className="xn-ms-dot is-pending"><span style={{ fontWeight: 700, fontSize: 14 }}>۵</span></div>
                  <div className="xn-ms-title">تیغه‌چینی و وال‌پست پیرامونی</div>
                  <span className="xn-ms-status">موعد: بهمن ۱۴۰۳</span>
                </div>
                <div className="xn-ms is-pending">
                  <div className="xn-ms-dot is-pending"><span style={{ fontWeight: 700, fontSize: 14 }}>۶</span></div>
                  <div className="xn-ms-title">تست گرم تاسیسات و آسانسورها</div>
                  <span className="xn-ms-status">موعد: خرداد ۱۴۰۴</span>
                </div>
                <div className="xn-ms is-final">
                  <div className="xn-ms-dot is-final"><span className="material-symbols-outlined" style={{ fontSize: 17 }}>emoji_events</span></div>
                  <div className="xn-ms-title">تحویل موقت کارگاه به بهره‌بردار</div>
                  <span className="xn-ms-status is-final">شهریور ۱۴۰۴</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: 3 BOTTOM SUPPORT CARDS */}
      <section className="xn-row-3">
        {/* Bottom Card 1: IPC Tracker */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">request_quote</span></div>
              <h3 className="xn-panel-title" style={{ fontSize: 18.5 }}>پایش صورت‌وضعیت‌ها (IPC)</h3>
            </div>
            <span className="xn-panel-caption" style={{ color: 'var(--lab-brand)', fontWeight: 700 }}>قرارداد اصلی</span>
          </div>
          <div className="xn-panel-body">
            <div className="xn-list">
              <div className="xn-ipc-row">
                <div className="xn-ipc-main">
                  <span className="xn-ipc-title">صورت‌وضعیت ۵ (در جریان)</span>
                  <span className="xn-ipc-sub">بررسی میدانی مهندس مترور</span>
                </div>
                <span className="xn-ipc-amount is-accent">۸۹۰ م.ت</span>
              </div>
              <div className="xn-ipc-row">
                <div className="xn-ipc-main">
                  <span className="xn-ipc-title">صورت‌وضعیت ۴ (پرداخت شده)</span>
                  <span className="xn-ipc-sub is-success">تسویه شده در تاریخ ۱۴۰۳/۰۴/۱۵</span>
                </div>
                <span className="xn-ipc-amount is-brand">۷۴۰ م.ت</span>
              </div>
            </div>
          </div>
          <div className="xn-panel-foot is-stack">
            <div className="xn-panel-foot-row">
              <span>سرجمع پرداختی‌ها:</span>
              <b style={{ color: 'var(--xn-ink)', fontSize: 15 }}>۳,۴۰۰,۰۰۰,۰۰۰ تومان</b>
            </div>
            <button
              onClick={() => onNavigateToCdeFolder?.('f-ph1-financial')}
              className="xn-btn xn-btn-soft xn-btn-block"
              type="button"
            >
              <span className="material-symbols-outlined">folder_open</span>
              مشاهده فولدر صورت‌وضعیت‌ها در CDE
            </button>
          </div>
        </div>

        {/* Bottom Card 2: Site Coordination Meetings (MoM) */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">groups</span></div>
              <h3 className="xn-panel-title" style={{ fontSize: 18.5 }}>صورت‌جلسات فنی کارگاه (MoM)</h3>
            </div>
            <span className="xn-tag xn-tag-neutral">هفتگی</span>
          </div>
          <div className="xn-panel-body">
            <div className="xn-list">
              <div className="xn-list-card">
                <div className="xn-list-card-head">
                  <span className="xn-list-title">جلسه کارگاهی ۴۴: هماهنگی رایزرها</span>
                  <span className="xn-panel-caption" style={{ whiteSpace: 'nowrap', fontSize: 12.5 }}>دیروز ۱۰:۰۰</span>
                </div>
                <span className="xn-list-desc">توافق بر جابجایی داکت اگزاست بلوک جنوبی به منظور رفع کلش سازه</span>
              </div>
              <div className="xn-list-card">
                <div className="xn-list-card-head">
                  <span className="xn-list-title">جلسه کارگاهی ۴۳: کیفیت بتن‌ریزی</span>
                  <span className="xn-panel-caption" style={{ whiteSpace: 'nowrap', fontSize: 12.5 }}>۷ روز پیش</span>
                </div>
                <span className="xn-list-desc">تایید اسلامپ و مقاومت نمونه‌های ۲۸ روزه ستون‌های طبقه ۲۱</span>
              </div>
            </div>
          </div>
          <div className="xn-panel-foot is-stack">
            <div className="xn-panel-foot-row">
              <button
                onClick={() => onTriggerToast('ثبت صورت‌جلسه جدید', 'فرم ثبت صورت‌جلسه کارگاهی باز شد.', 'info')}
                className="xn-link"
                type="button"
              >
                ثبت صورت‌جلسه جدید
                <span className="material-symbols-outlined">add</span>
              </button>
              <span>آرشیو (۴۴ مورد)</span>
            </div>
            <button
              onClick={() => onNavigateToCdeFolder?.('f-doc-mom')}
              className="xn-btn xn-btn-soft xn-btn-block"
              type="button"
            >
              <span className="material-symbols-outlined">folder_open</span>
              مشاهده فولدر صورت‌جلسات در CDE
            </button>
          </div>
        </div>

        {/* Bottom Card 3: Recent CDE Uploads */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon is-soft"><span className="material-symbols-outlined">cloud_sync</span></div>
              <h3 className="xn-panel-title" style={{ fontSize: 18.5 }}>فایل‌های اخیر در CDE کارگاه</h3>
            </div>
            <span className="xn-tag xn-tag-brand">Xone CDE</span>
          </div>
          <div className="xn-panel-body">
            <div className="xn-file-list">
              {siteFiles.map((file) => (
                <div key={file.name} className="xn-file-row" style={{ cursor: 'default' }}>
                  <div className="xn-file-main">
                    <span className={`xn-format-badge ${file.cls}`}>{file.ext}</span>
                    <div className="xn-file-title xn-ltr" dir="ltr">{file.name}</div>
                  </div>
                  <span className="xn-panel-caption" style={{ whiteSpace: 'nowrap', fontSize: 12.5 }}>{file.time}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="xn-panel-foot">
            <button
              onClick={() => onNavigateToCdeFolder?.('f-ph1')}
              className="xn-btn xn-btn-soft xn-btn-block"
              type="button"
            >
              <span className="material-symbols-outlined">folder_open</span>
              ورود به سامانه مدیریت مستندات (CDE)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

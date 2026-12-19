import React from 'react';
import { Project, NavigationTab } from '../types';
import { ScheduleGantt } from '../components/ScheduleGantt';
import { ScheduleMilestones } from '../components/ScheduleMilestones';
import { KISH_SCHEDULE, KISH_MILESTONES, faDigits } from '../data/kishSchedule';
import { KISH_MINUTES } from '../data/kishDocuments';

interface ConstructionDashboardViewProps {
  currentProject: Project;
  onNavigate: (tab: NavigationTab) => void;
  onTriggerToast: (title: string, desc: string, type?: 'success' | 'error' | 'info') => void;
  onNavigateToCdeFolder?: (folderId?: string) => void;
}

const siteFiles = [
  { ext: 'TIF', cls: 'is-rvt', name: 'Drone_Survey_W44_Orthophoto.tif', time: '۲ ساعت پیش' },
  { ext: 'PDF', cls: 'is-pdf', name: 'QC_Concrete_Test_28D_Floor21.pdf', time: '۵ ساعت پیش' },
  { ext: 'IFC', cls: 'is-ifc', name: 'Alpha_Tower_Structural_R14.ifc', time: 'دیروز' },
];

export const ConstructionDashboardView: React.FC<ConstructionDashboardViewProps> = ({
  currentProject,
  onTriggerToast,
  onNavigateToCdeFolder
}) => {
  const completedMilestones = KISH_MILESTONES.filter((m) => m.percentComplete >= 100).length;
  const [phase1, phase2] = KISH_SCHEDULE.phases;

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
          <span className="xn-chip xn-chip-brand">برنامه زمان‌بندی طراحی • {KISH_SCHEDULE.revision}</span>
          <span className="xn-chip xn-chip-neutral">
            <span className="material-symbols-outlined">calendar_month</span>
            {faDigits(KISH_SCHEDULE.durationDays)} روز • {faDigits(KISH_SCHEDULE.startDate)} تا {faDigits(KISH_SCHEDULE.endDate)}
          </span>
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

        {/* Card 2: Phase 2 Contract Schedule (real Baran Kish data) */}
        <article className="xn-kpi">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">فاز دوم قرارداد</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">calendar_month</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-brand">{faDigits(phase2.durationDays)}</span>
              <span className="xn-kpi-caption">روز • وزن {faDigits(phase2.weightPct)}٪ از برنامه</span>
              <span className="xn-tag xn-tag-positive">
                <span className="material-symbols-outlined">trending_up</span>
                پیشرفت مصوب فاز ۲: {faDigits(phase2.percentComplete)}٪
              </span>
            </div>
            <div className="xn-ring" style={{ '--p': `${phase2.percentComplete}%` } as React.CSSProperties} />
          </div>
          <div className="xn-kpi-foot">
            <span>بازه فاز ۲</span>
            <span className="is-strong">{faDigits(phase2.start)} تا {faDigits(phase2.end)}</span>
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

      {/* SECTION 2: DESIGN SCHEDULE & CONTRACT PHASES (full width) */}
      <section>
        {/* Design Schedule & Contract Phases (real Baran Kish schedule) */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">stacked_line_chart</span></div>
              <div>
                <h2 className="xn-panel-title">برنامه زمان‌بندی طراحی و فازهای قرارداد</h2>
                <p className="xn-panel-sub">فازها و بسته‌های کاری اصلی بر اساس برنامه زمان‌بندی پروژه باران کیش</p>
              </div>
            </div>
            <div className="xn-panel-actions">
              <span className="xn-chip xn-chip-brand">{faDigits(KISH_SCHEDULE.durationDays)} روز</span>
              <span className="xn-chip xn-chip-positive">پیشرفت کل: {faDigits(KISH_SCHEDULE.percentComplete)}٪</span>
              <span className="xn-chip xn-chip-neutral">{KISH_SCHEDULE.revision}</span>
            </div>
          </div>
          <div className="xn-panel-body">
            <div className="xn-gantt-legend-row">
              <div className="xn-legend">
                <span><span className="xn-gantt-key is-phase" /> فاز قرارداد</span>
                <span><span className="xn-gantt-key is-package" /> بسته کاری</span>
              </div>
              <span className="xn-panel-caption">تعداد کل فعالیت‌ها: {faDigits(KISH_SCHEDULE.taskCount)}</span>
            </div>
            <ScheduleGantt />
          </div>
          <div className="xn-panel-foot">
            <span>بازه برنامه: {faDigits(KISH_SCHEDULE.startDate)} تا {faDigits(KISH_SCHEDULE.endDate)}</span>
            <span style={{ fontSize: 12.5 }}>پیشرفت‌ها: فایل مصوب MPP • تاریخ تهیه: {faDigits(KISH_SCHEDULE.preparedDate)} • {KISH_SCHEDULE.revision}</span>
          </div>
        </div>

      </section>

      {/* SECTION 3: MILESTONES (real Baran Kish milestones) */}
      <section className="xn-panel">
        <div className="xn-panel-head">
          <div className="xn-panel-title-wrap">
            <div className="xn-panel-icon"><span className="material-symbols-outlined">flag</span></div>
            <div>
              <h2 className="xn-panel-title">مایل‌استون‌های کلیدی پروژه</h2>
              <p className="xn-panel-sub">بر اساس سند مایل‌استون‌های پروژه باران کیش</p>
            </div>
          </div>
          <div className="xn-panel-actions">
            <span className="xn-chip xn-chip-brand">{faDigits(completedMilestones)} از {faDigits(KISH_SCHEDULE.milestoneCount)} مایل‌استون تکمیل شده</span>
            <span className="xn-chip xn-chip-neutral">۲ فاز قرارداد</span>
          </div>
        </div>
        <div className="xn-panel-body">
          <ScheduleMilestones />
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
              {KISH_MINUTES.map((m) => (
                <div key={m.docId} className="xn-list-card">
                  <div className="xn-list-card-head">
                    <span className="xn-list-title">صورت‌جلسه {faDigits(m.number)} — {m.title}</span>
                    <span className="xn-panel-caption" style={{ whiteSpace: 'nowrap', fontSize: 12.5 }}>{faDigits(m.date)}</span>
                  </div>
                  <span className="xn-list-desc">{faDigits(m.pages)} صفحه • صورت‌جلسه امضا‌شده • {m.code}</span>
                </div>
              ))}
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
              <span>آرشیو ({faDigits(KISH_MINUTES.length)} مورد)</span>
            </div>
            <button
              onClick={() => onNavigateToCdeFolder?.('f-pmo-mom')}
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

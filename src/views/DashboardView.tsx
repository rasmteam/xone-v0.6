import React, { useState } from 'react';
import { Project, NavigationTab, ClashPreset } from '../types';

interface DashboardViewProps {
  currentProject: Project;
  onNavigate: (tab: NavigationTab) => void;
  onOpenDocumentDossier: (docId: string) => void;
  onOpenUpload: () => void;
  onTriggerToast: (title: string, desc: string, type?: 'success' | 'error' | 'info') => void;
  onOpenExcelIpc?: () => void;
  onOpenClashFilters?: (preset: ClashPreset) => void;
  onNavigateToCdeFolder?: (folderId?: string) => void;
}

const clashWeeks = [
  { week: 'هفته ۱', resolved: 8, newCount: 12, rHeight: '33%', nHeight: '50%', isCurrent: false },
  { week: 'هفته ۲', resolved: 18, newCount: 22, rHeight: '75%', nHeight: '90%', isCurrent: false },
  { week: 'هفته ۳', resolved: 24, newCount: 15, rHeight: '100%', nHeight: '62%', isCurrent: false },
  { week: 'هفته ۴ (جاری)', resolved: 21, newCount: 6, rHeight: '87%', nHeight: '25%', isCurrent: true },
];

const designMilestones = [
  { title: 'نازک‌کاری مرکز داده‌ها', done: true, label: 'انجام شده' },
  { title: 'معماری طبقات ۲۱ تا ۲۵', done: true, label: 'انجام شده' },
  { title: 'فضای تجاری لبه پروژه', done: true, label: 'انجام شده' },
  { title: 'نمای طبقات فوقانی', done: false, label: 'انجام نشده' },
  { title: 'تاسیسات مکانیکی', done: false, label: 'انجام نشده' },
  { title: 'دیوارچینی نیم‌طبقه', done: false, label: 'انجام نشده' },
  { title: 'شوروم‌های جدید', done: false, label: 'انجام نشده' },
  { title: 'تحویل نهایی پروژه', done: false, label: 'انجام نشده (پایان ۱۴۰۵)', isFinal: true },
];

const cdeUploads = [
  { id: 'doc-revit-core', ext: 'PDF', cls: 'is-pdf', title: 'گزارش آزمایش بارگذاری شمع‌های عمیق', meta: 'توسط مهندس راد • ۳ ساعت پیش' },
  { id: 'doc-ifc-coord', ext: 'IFC', cls: 'is-ifc', title: 'ساب‌مدل سازه ستون‌های مرکزی طبقه ۱۵', meta: 'توسط مشاور بهساز سازه • دیروز' },
  { id: 'doc-dwg-riser', ext: 'DWG', cls: 'is-dwg', title: 'پلان مشاعات و استخر روف‌گاردن', meta: 'توسط آتلیه معماری باران • ۲ روز پیش' },
  { id: 'doc-revit-core', ext: 'XLSX', cls: 'is-xlsx', title: 'ماتریس تخصیص مسئولیت‌ها RACI', meta: 'توسط مدیر طراحی • ۳ روز پیش' },
];

const designIpcDocs = [
  {
    format: 'RVT', cls: 'is-rvt', docId: 'doc-revit-core',
    title: 'نقشه‌های شفت تاسیسات مکانیکی طبقات ۲۰ تا ۲۵', meta: 'دکتر پورمند (مشاور مکانیک)',
    sla: '۱ روز باقی‌مانده', slaCls: 'xn-tag-accent', slaIcon: 'timer',
  },
  {
    format: 'PDF', cls: 'is-pdf', docId: 'doc-xlsx-ipc5',
    title: 'دفترچه محاسبات فنی اتصال دال پس‌کشیده پودیوم', meta: 'مهندس علیزاده (مشاور سازه)',
    sla: '۲ روز مهلت بررسی', slaCls: 'xn-tag-neutral', slaIcon: 'schedule',
  },
  {
    format: 'DWG', cls: 'is-dwg', docId: 'doc-dwg-riser',
    title: 'وال‌سکشن و دیتایل‌های اجرایی کرتین‌وال نمای اصلی لابی', meta: 'مهندس کیانی (توسعه معماری)',
    sla: 'معوق (۲ روز تاخیر)', slaCls: 'xn-tag-danger', slaIcon: 'warning',
  },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentProject,
  onNavigate,
  onOpenDocumentDossier,
  onTriggerToast,
  onOpenExcelIpc,
  onOpenClashFilters,
  onNavigateToCdeFolder
}) => {
  const [approvalTab, setApprovalTab] = useState<'action' | 'history'>('action');

  return (
    <div className="xn-page" dir="rtl">
      {/* HERO STRIP */}
      <section className="xn-hero">
        <div className="xn-hero-main">
          <div className="xn-hero-icon">
            <span className="material-symbols-outlined">architecture</span>
          </div>
          <div>
            <div className="xn-eyebrow"><span className="xn-dot" /> پیشخوان مدیر طراحی و راهبری CDE</div>
            <h1>
              {currentProject.name}
              <span className="xn-hero-code xn-ltr">({currentProject.code})</span>
            </h1>
            <p className="xn-hero-sub">{currentProject.stage} • {currentProject.location}</p>
          </div>
        </div>
        <div className="xn-hero-meta">
          <span className="xn-chip xn-chip-brand"><span className="xn-dot" /> {currentProject.statusText}</span>
          <span className="xn-chip xn-chip-neutral">
            <span className="material-symbols-outlined">verified_user</span>
            انطباق ISO 19650 • محیط داده مشترک
          </span>
        </div>
      </section>

      {/* ROW 1: 5 KPI CARDS */}
      <section className="xn-kpi-grid">
        {/* KPI 1: Workflows Action Required */}
        <article className="xn-kpi is-clickable is-warn" onClick={() => onNavigate('approvals')}>
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">اقدام مدیر طراحی</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">assignment_late</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-accent">۳</span>
              <span className="xn-kpi-caption">مورد در صف تایید نهایی</span>
              <span className="xn-tag xn-tag-accent">
                <span className="material-symbols-outlined">timer</span>
                مهلت پاسخ فوری: کمتر از ۲۴ ساعت
              </span>
            </div>
          </div>
          <div className="xn-kpi-foot">
            <span>درخواست‌های معوق</span>
            <span className="is-accent">۱ مورد بحرانی</span>
          </div>
        </article>

        {/* KPI 2: Physical Design Progress */}
        <article className="xn-kpi">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">پیشرفت فیزیکی طراحی</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">architecture</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-brand">۷۸.۵٪</span>
              <span className="xn-kpi-caption is-success"><span dir="ltr">+۱.۲٪</span> این هفته</span>
            </div>
            <div className="xn-ring" style={{ '--p': '78.5%' } as React.CSSProperties} />
          </div>
          <div className="xn-kpi-foot">
            <span>خط مبنا (Baseline)</span>
            <span className="is-strong">مطابق برنامه زمان‌بندی</span>
          </div>
        </article>

        {/* KPI 3: Financial Progress */}
        <article className="xn-kpi">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">پیشرفت مالی قرارداد طراحی</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">account_balance_wallet</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-brand">۶۴٪</span>
              <span className="xn-kpi-caption">۴.۳ از ۶.۸ م.ت</span>
            </div>
            <div className="xn-ring is-mid" style={{ '--p': '64%' } as React.CSSProperties} />
          </div>
          <div className="xn-kpi-foot">
            <span>آخرین تسویه</span>
            <span className="is-strong">صورت‌وضعیت ۴ (معماری)</span>
          </div>
        </article>

        {/* KPI 4: Clashes & RFIs */}
        <article className="xn-kpi is-clickable is-danger" onClick={() => onNavigate('bim')}>
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">تعارضات مدل و هماهنگی (Clash)</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">rule</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-ink">۱۲</span>
              <span className="xn-kpi-caption">تعارض باز فعال</span>
              <span className="xn-tag xn-tag-danger">
                <span className="material-symbols-outlined">warning</span>
                ۳ مورد بحرانی (نیاز به بازنگری)
              </span>
            </div>
          </div>
          <div className="xn-kpi-foot">
            <span>نرخ رفع تداخل</span>
            <span className="is-success">۴۸ حل‌شده (۸۰٪)</span>
          </div>
        </article>

        {/* KPI 5: SLA Overdue */}
        <article className="xn-kpi is-danger">
          <div className="xn-kpi-top">
            <span className="xn-kpi-label">معوقات زمانی (SLA)</span>
            <span className="xn-kpi-icon"><span className="material-symbols-outlined">hourglass_bottom</span></span>
          </div>
          <div className="xn-kpi-mid">
            <div className="xn-kpi-main">
              <span className="xn-kpi-value is-danger">۲</span>
              <span className="xn-kpi-caption">مدرک فراتر از مهلت</span>
              <span className="xn-tag xn-tag-danger">تاخیر تحویل مشاور سازه (۳ روز)</span>
            </div>
          </div>
          <div className="xn-kpi-foot">
            <span>اخطار انطباق</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onTriggerToast('اخطار انطباق SLA ارسال شد', 'اخطار کتبی مرحله دوم برای مشاور سازه ارسال گردید.', 'info');
              }}
              className="xn-link is-danger"
              type="button"
            >
              ارسال اخطار دوم
            </button>
          </div>
        </article>
      </section>

      {/* ROW 2: APPROVALS TABLE + CLASH COORDINATION CHART */}
      <section className="xn-row-2">
        {/* Approvals Worktable */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">fact_check</span></div>
              <div>
                <h2 className="xn-panel-title">در انتظار تایید (کارتابل تاییدات)</h2>
                <p className="xn-panel-sub">اسناد نیازمند تصمیم‌گیری چرخه ISO 19650</p>
              </div>
            </div>
            <div className="xn-tabs">
              <button
                type="button"
                onClick={() => setApprovalTab('action')}
                className={`xn-tab${approvalTab === 'action' ? ' is-active' : ''}`}
                aria-pressed={approvalTab === 'action'}
              >
                نیازمند اقدام
                <span className="xn-tab-count">۳</span>
              </button>
              <button
                type="button"
                onClick={() => setApprovalTab('history')}
                className={`xn-tab${approvalTab === 'history' ? ' is-active' : ''}`}
                aria-pressed={approvalTab === 'history'}
              >
                تاریخچه (۴۲)
              </button>
            </div>
          </div>

          {approvalTab === 'action' ? (
            <>
              <div className="xn-panel-body xn-panel-body--flush">
                <div className="xn-table-wrap">
                  <table className="xn-table">
                    <thead>
                      <tr>
                        <th>فرمت</th>
                        <th>عنوان بسته مدرک مهندسی</th>
                        <th>مهلت اقدام (SLA)</th>
                        <th style={{ textAlign: 'center' }}>عملیات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {designIpcDocs.map((doc) => (
                        <tr key={doc.docId}>
                          <td>
                            <span className={`xn-format-badge ${doc.cls}`}>{doc.format}</span>
                          </td>
                          <td>
                            <div className="xn-doc-title">{doc.title}</div>
                            <div className="xn-doc-meta">{doc.meta}</div>
                          </td>
                          <td>
                            <span className={`xn-tag ${doc.slaCls}`}>
                              <span className="material-symbols-outlined">{doc.slaIcon}</span>
                              {doc.sla}
                            </span>
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <button
                              onClick={() => onOpenDocumentDossier(doc.docId)}
                              className="xn-btn xn-btn-ghost xn-btn-sm"
                              type="button"
                            >
                              <span className="material-symbols-outlined">visibility</span>
                              بررسی
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="xn-panel-foot">
                <span>نمایش ۳ جریان نیازمند تصمیم‌گیری از ۴۵ سند CDE</span>
                <button
                  onClick={() => onNavigate('approvals')}
                  className="xn-btn xn-btn-primary xn-btn-sm"
                  type="button"
                >
                  مشاهده کارتابل کامل
                  <span className="material-symbols-outlined">arrow_back</span>
                </button>
              </div>
            </>
          ) : (
            <div className="xn-empty" style={{ flex: 1 }}>
              <span className="xn-empty-icon"><span className="material-symbols-outlined">history</span></span>
              <p className="xn-empty-title">آرشیو تاییدات</p>
              <p className="xn-empty-text">۴۲ سند در چرخه ISO 19650 تایید و بایگانی شده‌اند.</p>
              <button onClick={() => onNavigate('approvals')} className="xn-btn xn-btn-ghost xn-btn-sm" type="button">
                مشاهده در کارتابل تاییدات
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
            </div>
          )}
        </div>

        {/* Clash Coordination Chart */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">crisis_alert</span></div>
              <div>
                <h3 className="xn-panel-title">گزارشات هماهنگی و کلش‌گیری (Clash Coordination)</h3>
                <p className="xn-panel-sub">رفع تعارضات در برابر تعارضات جدید در ۴ هفته اخیر</p>
              </div>
            </div>
          </div>
          <div className="xn-panel-body">
            <div className="xn-chart-top">
              <span className="xn-chart-title">
                <span className="material-symbols-outlined">bar_chart</span>
                روند ۴ هفته گذشته
              </span>
              <span className="xn-tag xn-tag-positive">
                <span className="material-symbols-outlined">trending_up</span>
                سرعت رفع: +۳۵٪
              </span>
            </div>
            <div className="xn-legend" style={{ justifyContent: 'flex-end', marginBottom: 8 }}>
              <span><span className="xn-legend-dot is-resolved" /> رفع‌شده (Resolved)</span>
              <span><span className="xn-legend-dot is-new" /> جدید (New)</span>
            </div>
            <div className="xn-week-chart">
              {clashWeeks.map((item, idx) => (
                <div
                  key={idx}
                  className="xn-week-col"
                  onClick={() => onOpenClashFilters?.({ status: 'open', label: `هفته ${item.week} • ${item.newCount} تعارض جدید` })}
                  title={`مشاهده لیست تعارضات هفته ${item.week}`}
                >
                  <div className="xn-week-bars">
                    <div className="xn-bar xn-bar--resolved" style={{ height: item.rHeight }} title={`${item.resolved} رفع‌شده`} />
                    <div className="xn-bar xn-bar--new" style={{ height: item.nHeight }} title={`${item.newCount} جدید`} />
                  </div>
                  <span className={`xn-week-label${item.isCurrent ? ' is-current' : ''}`}>{item.week}</span>
                </div>
              ))}
            </div>
            <div className="xn-chart-summary">
              <span><span className="xn-dot" style={{ color: 'var(--lab-brand)', marginInlineEnd: 5 }} />مجموع رفع‌شده ۴ هفته اخیر: <b>۷۱ مورد</b></span>
              <span><b>۵۵ تعارض جدید</b></span>
            </div>
          </div>
          <div className="xn-panel-foot">
            <span>آخرین به‌روزرسانی کلش: <b style={{ color: 'var(--xn-text-2)' }}>امروز ۰۹:۳۰</b></span>
            <button onClick={() => onNavigate('bim')} className="xn-link" type="button">
              مشاهده ماتریس تداخلات BIM
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
          </div>
        </div>
      </section>

      {/* ROW 3: MILESTONES TIMELINE */}
      <section className="xn-panel">
        <div className="xn-panel-head">
          <div className="xn-panel-title-wrap">
            <div className="xn-panel-icon"><span className="material-symbols-outlined">flag</span></div>
            <div>
              <h2 className="xn-panel-title">تایم‌لاین اجرایی و مایل‌استون‌های کلیدی پروژه</h2>
              <p className="xn-panel-sub">۱۵ فروردین تا ۳ آذر ۱۴۰۵ • نقاط عطف طراحی و هماهنگی</p>
            </div>
          </div>
          <div className="xn-panel-actions">
            <span className="xn-chip xn-chip-brand">۳ از ۸ مایل‌استون تکمیل‌شده</span>
            <span className="xn-chip xn-chip-positive"><span className="xn-dot" /> طبق برنامه</span>
            <button
              onClick={() => onNavigate('cde')}
              className="xn-btn xn-btn-ghost xn-btn-sm"
              type="button"
            >
              <span className="material-symbols-outlined">search</span>
              مشاهده جدول کامل WBS
            </button>
          </div>
        </div>
        <div className="xn-panel-body">
          <div className="xn-ms-scroll">
            <div className="xn-ms-wrap" style={{ '--xn-cols': 8, '--xn-done': 2 } as React.CSSProperties}>
              <div className="xn-ms-line" />
              <div className="xn-ms-line--done" />
              <div className="xn-ms-list">
                {designMilestones.map((m, idx) => (
                  <div key={idx} className={`xn-ms${m.done ? ' is-done' : m.isFinal ? ' is-final' : ' is-pending'}`}>
                    <div className={`xn-ms-dot${m.done ? '' : m.isFinal ? ' is-final' : ' is-pending'}`}>
                      <span className="material-symbols-outlined">{m.done ? 'check' : m.isFinal ? 'flag' : 'radio_button_unchecked'}</span>
                    </div>
                    <div className="xn-ms-title">{m.title}</div>
                    <span className={`xn-ms-chip ${m.done ? 'is-done' : m.isFinal ? 'is-final' : 'is-pending'}`}>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROW 4: 3 SUPPORTING CARDS */}
      <section className="xn-row-3">
        {/* Col 1: IPC Control */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">receipt_long</span></div>
              <h3 className="xn-panel-title" style={{ fontSize: 18.5 }}>آخرین صورت وضعیت های طراحی</h3>
            </div>
            <span className="xn-panel-caption">کنترل مالی</span>
          </div>
          <div className="xn-panel-body">
            <div className="xn-list">
              <div
                className="xn-list-card is-warn is-clickable"
                onClick={() => {
                  if (onOpenExcelIpc) onOpenExcelIpc();
                  else onNavigate('approvals');
                }}
                title="کلیک جهت مشاهده و بررسی در قالب اکسل صورت وضعیت"
              >
                <div className="xn-list-card-head">
                  <span className="xn-list-title">صورت‌وضعیت شماره ۵ - سازه</span>
                  <span className="xn-tag xn-tag-accent">در حال بررسی</span>
                </div>
                <span className="xn-list-desc">بازنگری دال‌های پس‌کشیده و دیوارهای برشی</span>
                <div className="xn-list-amount-row" style={{ borderTopColor: 'color-mix(in oklab, var(--lab-accent) 20%, transparent)' }}>
                  <span>مبلغ کارکرد مهر:</span>
                  <span className="xn-list-amount is-accent">۴۸۰,۰۰۰,۰۰۰ تومان</span>
                </div>
              </div>
              <div className="xn-list-card">
                <div className="xn-list-card-head">
                  <span className="xn-list-title">صورت‌وضعیت شماره ۴ - معماری</span>
                  <span className="xn-tag xn-tag-positive">تسویه شده</span>
                </div>
                <span className="xn-list-desc">طراحی تفصیلی پلان‌های تیپ و نمای ترکیبی</span>
                <div className="xn-list-amount-row">
                  <span>پرداخت شده در ۱۴۰۳/۰۸/۱۰:</span>
                  <span className="xn-list-amount is-success">۶۲۰,۰۰۰,۰۰۰ تومان</span>
                </div>
              </div>
            </div>
          </div>
          <div className="xn-panel-foot">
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

        {/* Col 2: MoM */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">groups</span></div>
              <h3 className="xn-panel-title" style={{ fontSize: 18.5 }}>صورت‌جلسات فنی و هماهنگی (MoM)</h3>
            </div>
            <button
              onClick={() => onTriggerToast('ثبت جلسه جدید', 'فرم ثبت صورت‌جلسه هماهنگی باز شد.', 'info')}
              className="xn-link"
              type="button"
            >
              + ثبت جلسه
            </button>
          </div>
          <div className="xn-panel-body">
            <div className="xn-list">
              <div className="xn-list-card">
                <div className="xn-list-card-head">
                  <span className="xn-list-title">جلسه هماهنگی رفع تداخل رایزرهای تاسیسات برق با خرپای سازه</span>
                  <button
                    onClick={() => onTriggerToast('دانلود صورت‌جلسه', 'فایل PDF صورت‌جلسه MOM-ALF-1042-019 دریافت گردید.', 'success')}
                    className="xn-btn xn-btn-ghost xn-btn-sm"
                    title="دانلود فایل صورت‌جلسه"
                    type="button"
                    style={{ flexShrink: 0 }}
                  >
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                    PDF
                  </button>
                </div>
                <span className="xn-list-desc">حاضرین: مهندس پارسا، دکتر پورمند، مهندس علیزاده</span>
                <div className="xn-list-meta">
                  <span>تاریخ: ۱۹ آبان ۱۴۰۳</span>
                  <span>•</span>
                  <span className="xn-mono xn-ltr">MOM-ALF-1042-019</span>
                </div>
              </div>
              <div className="xn-list-card">
                <div className="xn-list-card-head">
                  <span className="xn-list-title">بررسی اتصال شاسی‌های آسانسور پرسرعت ۳ متر بر ثانیه</span>
                  <button
                    onClick={() => onTriggerToast('دانلود صورت‌جلسه', 'فایل PDF صورت‌جلسه MOM-ALF-1042-018 دریافت گردید.', 'success')}
                    className="xn-btn xn-btn-ghost xn-btn-sm"
                    title="دانلود فایل صورت‌جلسه"
                    type="button"
                    style={{ flexShrink: 0 }}
                  >
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                    PDF
                  </button>
                </div>
                <span className="xn-list-desc">حاضرین: تامین‌کننده تجهیزات، مشاور سازه، سرپرست کارگاه</span>
                <div className="xn-list-meta">
                  <span>تاریخ: ۱۲ آبان ۱۴۰۳</span>
                  <span>•</span>
                  <span className="xn-mono xn-ltr">MOM-ALF-1042-018</span>
                </div>
              </div>
            </div>
          </div>
          <div className="xn-panel-foot">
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

        {/* Col 3: Recent CDE Uploads */}
        <div className="xn-panel">
          <div className="xn-panel-head">
            <div className="xn-panel-title-wrap">
              <div className="xn-panel-icon"><span className="material-symbols-outlined">folder_open</span></div>
              <h3 className="xn-panel-title" style={{ fontSize: 18.5 }}>فایل های اخیراً بارگذاری‌شده در CDE</h3>
            </div>
            <span className="xn-panel-caption">پوشه Documents</span>
          </div>
          <div className="xn-panel-body">
            <div className="xn-file-list">
              {cdeUploads.map((file, idx) => (
                <div
                  key={idx}
                  className="xn-file-row"
                  onClick={() => onOpenDocumentDossier(file.id)}
                >
                  <div className="xn-file-main">
                    <span className={`xn-format-badge ${file.cls}`}>{file.ext}</span>
                    <div style={{ minWidth: 0 }}>
                      <div className="xn-file-title">{file.title}</div>
                      <div className="xn-file-meta">{file.meta}</div>
                    </div>
                  </div>
                  <button className="xn-file-dl" type="button" aria-label="دانلود فایل">
                    <span className="material-symbols-outlined">download</span>
                  </button>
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
              مدیریت فایل‌ها در مخزن CDE
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

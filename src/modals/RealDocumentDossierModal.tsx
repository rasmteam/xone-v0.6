import React, { useEffect, useState } from 'react';
import { CdeDocument } from '../types';
import { faDigits } from '../data/kishSchedule';

interface RealDocumentDossierModalProps {
  shownDoc: CdeDocument;
  closing: boolean;
  onClose: () => void;
  onDownload: (docTitle: string) => void;
}

const FORMAT_LABELS: Record<string, string> = {
  PDF: 'PDF (سند تصویری)',
  MPP: 'Microsoft Project (MPP)',
  RVT: 'Autodesk Revit (RVT)',
  IFC: 'IFC (OpenBIM)',
  NWD: 'Navisworks (NWD)',
  DWG: 'AutoCAD (DWG)',
  XLSX: 'Excel (XLSX)',
};

/** Public URL of a rendered preview page image (public/previews/<doc-id>/page-NN.webp). */
const previewImageSrc = (docId: string, page: number): string =>
  `${import.meta.env.BASE_URL}previews/${docId}/page-${String(page).padStart(2, '0')}.webp`;

export const RealDocumentDossierModal: React.FC<RealDocumentDossierModalProps> = ({
  shownDoc,
  closing,
  onClose,
  onDownload,
}) => {
  const pageCount = shownDoc.previewPageCount ?? 0;
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [shownDoc.id]);

  const safePage = pageCount > 0 ? Math.min(Math.max(page, 1), pageCount) : 1;
  const imageSrc = pageCount > 0 ? previewImageSrc(shownDoc.id, safePage) : '';
  const formatLabel = FORMAT_LABELS[shownDoc.format] ?? shownDoc.format;

  const metaRows: { label: string; value: React.ReactNode }[] = [
    { label: 'فرمت سند', value: <span className="font-mono" dir="ltr">{shownDoc.format}</span> },
    { label: 'دیسیپلین / دسته', value: shownDoc.discipline },
    { label: 'مرجع / امضاکننده', value: shownDoc.author },
    ...(shownDoc.authorRole ? [{ label: 'سمت / نقش', value: shownDoc.authorRole }] : []),
    { label: 'تاریخ سند', value: shownDoc.date },
    { label: 'ویرایش', value: shownDoc.revision },
    { label: 'حجم فایل', value: shownDoc.size },
    { label: 'وضعیت', value: shownDoc.statusLabel },
    { label: 'کد مناسبیت', value: shownDoc.suitabilityCode },
  ];

  return (
    <div
      className={`fixed inset-0 z-[140] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto ${
        closing ? 'animate-backdrop-dissolve-out' : 'animate-backdrop-dissolve'
      }`}
      data-lenis-prevent
      dir="rtl"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-6xl max-h-[92vh] overflow-y-auto ${
          closing ? 'animate-modal-dissolve-out' : 'animate-modal-dissolve'
        } flex flex-col divide-y divide-slate-100`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="p-5 lg:p-6 flex flex-col gap-4 bg-gradient-to-r from-slate-50 via-white to-slate-50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#00716B] text-white flex items-center justify-center shadow-md shrink-0">
                <span className="material-symbols-outlined text-2xl">folder_special</span>
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-xl lg:text-2xl font-bold text-slate-900 leading-tight">
                    پرونده فنی و شناسنامه مدرک
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {shownDoc.statusLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {shownDoc.title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center">
              <button
                onClick={() => onDownload(shownDoc.title)}
                className="h-9 px-3.5 flex items-center gap-1.5 rounded-xl bg-[#00716B] hover:bg-[#005e59] text-white transition-colors text-xs font-bold shadow-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">download</span>
                <span>دانلود نسخه جاری ({shownDoc.revision})</span>
              </button>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                title="بستن پنجره"
                aria-label="بستن پنجره"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-100/80 border border-slate-200 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-slate-600 font-bold">کد استاندارد مدرک (ISO Naming):</span>
              <code
                className="px-3 py-1 rounded-lg bg-white border border-slate-300 text-[#00716B] font-mono text-xs font-bold tracking-wider select-all"
                dir="ltr"
              >
                {shownDoc.isoCode}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(shownDoc.isoCode)}
                className="p-1 rounded text-slate-400 hover:text-[#00716B] transition-colors cursor-pointer"
                title="کپی کد"
                type="button"
              >
                <span className="material-symbols-outlined text-base">content_copy</span>
              </button>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-lg bg-[#00716B]/10 text-[#00716B] border border-[#00716B]/20 font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">verified</span>
                وضعیت: {shownDoc.statusLabel}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold flex items-center gap-1 shadow-2xs">
                <span className="material-symbols-outlined text-sm">task_alt</span>
                {shownDoc.suitabilityCode}
              </span>
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="p-5 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Right Column: PDF image preview + quick specs + download */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="material-symbols-outlined text-[#00716B] text-xl shrink-0">picture_as_pdf</span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900">پیش‌نمایش تصویری سند ({shownDoc.format})</h3>
                    <p className="text-[11px] text-slate-500 line-clamp-1">{shownDoc.title}</p>
                  </div>
                </div>

                {pageCount > 1 ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={safePage <= 1}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#00716B] hover:text-[#00716B] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                      title="صفحه قبل"
                      aria-label="صفحه قبل"
                    >
                      <span className="material-symbols-outlined text-lg">chevron_right</span>
                    </button>
                    <select
                      value={safePage}
                      onChange={(e) => setPage(Number(e.target.value))}
                      aria-label="انتخاب صفحه"
                      className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-bold text-slate-700 outline-none focus:border-[#00716B] cursor-pointer"
                    >
                      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          صفحه {faDigits(n)} از {faDigits(pageCount)}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                      disabled={safePage >= pageCount}
                      className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#00716B] hover:text-[#00716B] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                      title="صفحه بعد"
                      aria-label="صفحه بعد"
                    >
                      <span className="material-symbols-outlined text-lg">chevron_left</span>
                    </button>
                  </div>
                ) : (
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-600">
                    {pageCount > 0 ? '۱ صفحه' : 'بدون پیش‌نمایش تصویری'}
                  </span>
                )}
              </div>

              {pageCount > 0 ? (
                <div className="bg-slate-100 p-3 sm:p-5 flex flex-col items-center gap-3">
                  <img
                    key={imageSrc}
                    src={imageSrc}
                    alt={`${shownDoc.title} — صفحه ${faDigits(safePage)} از ${faDigits(pageCount)}`}
                    className="w-full h-auto rounded-lg shadow-md border border-slate-200 bg-white"
                    loading="eager"
                  />
                  <div className="w-full flex items-center justify-between gap-2 text-[11px] text-slate-500 flex-wrap">
                    <span aria-live="polite">
                      نمایش صفحه <b className="text-slate-700">{faDigits(safePage)}</b> از <b className="text-slate-700">{faDigits(pageCount)}</b>
                    </span>
                    <a
                      href={imageSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#00716B] font-bold hover:underline"
                    >
                      <span className="material-symbols-outlined text-sm">open_in_new</span>
                      نمایش در اندازه کامل
                    </a>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 p-8 flex flex-col items-center text-center gap-3 min-h-[320px] justify-center">
                  <span className="w-16 h-16 rounded-2xl bg-[#00716B]/10 text-[#00716B] flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl">table_view</span>
                  </span>
                  <h4 className="text-sm font-bold text-slate-800">پیش‌نمایش تصویری برای این فرمت موجود نیست</h4>
                  <p className="text-xs text-slate-500 max-w-md leading-relaxed">
                    فرمت این فایل <span className="font-mono font-bold" dir="ltr">{shownDoc.format}</span> است. فایل‌های PDF به‌صورت تصویر صفحه‌به‌صفحه در همین پنل نمایش داده می‌شوند؛ برای فایل Microsoft Project (MPP) از شناسنامه و متادیتای سند استفاده کنید.
                  </p>
                </div>
              )}

              {/* Quick Spec Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-slate-50 border-t border-slate-200 text-xs">
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">دیسیپلین مهندسی</span>
                  <span className="font-bold text-[#00716B] mt-0.5 block">{shownDoc.discipline}</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">فرمت پرونده</span>
                  <span className="font-bold text-slate-800 mt-0.5 block">{formatLabel}</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">حجم فایل اصلی</span>
                  <span className="font-bold text-slate-800 mt-0.5 block font-mono">{shownDoc.size}</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">مرجع / طراح</span>
                  <span className="font-bold text-slate-700 mt-0.5 block truncate">{shownDoc.author}</span>
                </div>
              </div>
            </div>

            {/* Direct Download Banner */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl bg-teal-50/80 border border-teal-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00716B] text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">cloud_download</span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">دریافت نسخه جاری ({shownDoc.revision})</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    شناسه سند: <span className="font-mono" dir="ltr">{shownDoc.isoCode}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => onDownload(shownDoc.title)}
                className="px-4 py-2 rounded-xl bg-[#00716B] hover:bg-[#005e59] text-white text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-base">download</span>
                <span>دانلود نسخه جاری ({shownDoc.size})</span>
              </button>
            </div>

            {/* Current Version Card */}
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-200 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#00716B] text-lg">history_edu</span>
                  <h3 className="text-sm font-bold text-slate-900">نسخه جاری سند</h3>
                </div>
                <span className="text-[11px] text-slate-500">نسخه‌های پیشین در این نسخه آزمایشی ثبت نشده‌اند</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-[#00716B]/30 relative overflow-hidden space-y-1.5">
                <div className="absolute top-0 right-0 bottom-0 w-1.5 bg-[#00716B]"></div>
                <div className="flex items-center justify-between gap-2 text-xs mr-1 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-[#00716B] text-white font-bold text-xs">{shownDoc.revision}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      نسخه فعال و جاری
                    </span>
                    <span className="text-[11px] text-slate-500">{shownDoc.date}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-700 text-[11px]">توسط: <strong>{shownDoc.author}</strong></span>
                  </div>
                  <span className="font-mono text-xs text-slate-600">{shownDoc.size}</span>
                </div>
                <p className="text-xs text-slate-600 mr-1 leading-relaxed">
                  {shownDoc.title} — {shownDoc.discipline}
                </p>
                <div className="mr-1 pt-1 flex items-center gap-3 text-[10px] text-slate-500 flex-wrap">
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">check_circle</span>
                    {shownDoc.statusLabel}
                  </span>
                  <span>مسیر CDE: <code className="font-mono" dir="ltr">{shownDoc.folderPath}</code></span>
                </div>
              </div>
            </section>
          </div>

          {/* Left Column: real document metadata & CDE placement */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <section className="space-y-3">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-200">
                <span className="material-symbols-outlined text-[#00716B] text-lg">assignment_turned_in</span>
                <h3 className="text-sm font-bold text-slate-900">اطلاعات و متادیتای سند</h3>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100 text-xs">
                {metaRows.map((row) => (
                  <div key={row.label} className="p-3 flex items-start justify-between gap-3">
                    <span className="text-slate-500 shrink-0">{row.label}</span>
                    <span className="font-bold text-slate-800 text-left">{row.value}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-200">
                <span className="material-symbols-outlined text-[#00716B] text-lg">folder_open</span>
                <h3 className="text-sm font-bold text-slate-900">مسیر نگهداری در CDE</h3>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">مسیر پوشه</span>
                  <span className="px-2 py-0.5 rounded bg-[#00716B]/10 text-[#00716B] font-bold text-[10px]">ISO 19650</span>
                </div>
                <code className="block font-mono text-[11px] text-slate-800 bg-white border border-slate-200 rounded-lg px-2.5 py-2 leading-relaxed" dir="ltr">
                  {shownDoc.folderPath}
                </code>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  این سند در مخزن مرکزی CDE پروژه باران کیش (XON-1006-BRK) نگهداری می‌شود.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2 pb-1 border-b border-slate-200">
                <span className="material-symbols-outlined text-[#00716B] text-lg">info</span>
                <h3 className="text-sm font-bold text-slate-900">راهنمای پیش‌نمایش</h3>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed space-y-1.5">
                {pageCount > 0 ? (
                  <>
                    <p>
                      محتوای این سند به‌صورت تصویر از فایل PDF اصلی رندر شده و همین‌جا قابل مشاهده است. برای مشاهده در اندازه کامل روی «نمایش در اندازه کامل» کلیک کنید.
                    </p>
                    {pageCount > 1 && (
                      <p>
                        این سند <b className="text-slate-800">{faDigits(pageCount)} صفحه</b> دارد؛ از دکمه‌های بالای پیش‌نمایش یا فهرست انتخاب صفحه برای جابه‌جایی بین صفحات استفاده کنید.
                      </p>
                    )}
                  </>
                ) : (
                  <p>
                    این سند در قالب <span className="font-mono font-bold" dir="ltr">{shownDoc.format}</span> ثبت شده و پیش‌نمایش تصویری برای آن تعریف نشده است. اطلاعات و شناسنامه سند در همین پنل قابل مشاهده است.
                  </p>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="p-4 px-6 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00716B] text-lg">security</span>
            <span>این سند در مخزن CDE باران (Xone) ثبت شده و محتوای آن از فایل اصلی نمایش داده می‌شود.</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">شناسه مدرک:</span>
            <code className="font-mono text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-300 font-bold" dir="ltr">
              {shownDoc.id}
            </code>
          </div>
        </footer>
      </div>
    </div>
  );
};

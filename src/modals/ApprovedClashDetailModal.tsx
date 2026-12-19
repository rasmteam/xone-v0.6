import React, { useRef } from 'react';
import { useDissolve } from '../hooks/useDissolve';
import { KishApprovedClash } from '../data/kishClashes';

interface ApprovedClashDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  clash: KishApprovedClash | null;
}

/** Detail dossier for the 4 approved clashes from «توضیحات تداخلات» — real fields only. */
export const ApprovedClashDetailModal: React.FC<ApprovedClashDetailModalProps> = ({
  isOpen,
  onClose,
  clash,
}) => {
  const { visible, closing } = useDissolve(isOpen);
  const lastClashRef = useRef<KishApprovedClash | null>(null);
  if (clash) lastClashRef.current = clash;
  const shownClash = clash || lastClashRef.current;

  if (!visible || !shownClash) return null;

  return (
    <div
      className={`fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm ${
        closing ? 'animate-backdrop-dissolve-out' : 'animate-backdrop-dissolve'
      }`}
      dir="rtl"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col ${
          closing ? 'animate-modal-dissolve-out' : 'animate-modal-dissolve'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs bg-rose-500 text-white shrink-0">
              <span className="material-symbols-outlined text-2xl">warning</span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono font-bold text-xs px-2.5 py-0.5 rounded-lg bg-slate-200 text-slate-800">
                  {shownClash.code}
                </span>
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
                  وضعیت تداخل: {shownClash.statusLabel}
                </span>
                <span className="px-2 py-0.5 rounded-lg bg-teal-50 text-[#00716B] text-xs font-bold border border-teal-200">
                  تداخل تاییدشده
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mt-1">{shownClash.title}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            title="بستن پنجره"
            aria-label="بستن پنجره"
            type="button"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 lg:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Reference image */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 p-3 flex items-center justify-center">
              <img
                src={shownClash.image}
                alt={`تصویر مرجع تداخل ${shownClash.code} — ${shownClash.title}`}
                className="w-full h-auto max-h-[52vh] object-contain rounded-xl"
              />
            </div>
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 flex-wrap">
              <span>تصویر مرجع تداخل — استخراج‌شده از سند «توضیحات تداخلات»</span>
              <a
                href={shownClash.image}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#00716B] font-bold hover:underline"
              >
                <span className="material-symbols-outlined text-sm">open_in_new</span>
                نمایش تصویر در اندازه کامل
              </a>
            </div>
          </div>

          {/* Real fields */}
          <div className="lg:col-span-5 flex flex-col gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-1.5">
              <span className="text-slate-400 font-bold">شرح تداخل:</span>
              <p className="text-slate-800 text-sm leading-relaxed">{shownClash.description}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col gap-2">
              <span className="text-slate-400 font-bold">عناصر درگیر تداخل:</span>
              <div className="flex flex-col gap-2">
                {shownClash.elements.map((el, index) => (
                  <div
                    key={el}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        index === 0 ? 'bg-rose-500' : 'bg-emerald-500'
                      }`}
                    />
                    <span className="font-bold text-slate-800">{el}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-100">
              <div className="p-3 flex items-center justify-between gap-3">
                <span className="text-slate-500">کد تداخل</span>
                <span className="font-mono font-bold text-slate-800" dir="ltr">{shownClash.code}</span>
              </div>
              <div className="p-3 flex items-center justify-between gap-3">
                <span className="text-slate-500">وضعیت تداخل</span>
                <span className="font-bold text-rose-700">{shownClash.statusLabel}</span>
              </div>
              <div className="p-3 flex items-start justify-between gap-3">
                <span className="text-slate-500 shrink-0">محل تداخل</span>
                <span className="font-bold text-slate-800 text-left">{shownClash.location}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
              <span className="font-bold block mb-1">ملاحظه سند:</span>
              {shownClash.note}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3 flex-wrap">
          <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#00716B] text-base">verified</span>
            منبع: سند «توضیحات تداخلات» — ۴ تداخل تاییدشده
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-bold transition-colors cursor-pointer"
            type="button"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
};

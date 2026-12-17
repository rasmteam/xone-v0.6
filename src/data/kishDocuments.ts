import { CdeDocument, CdeFolder } from '../types';

/**
 * Real Baran Kish project documents in the lab assets folders, classified and placed in the CDE.
 * Sources (assets/):
 *  - نامه‌ نگاری‌ها/EXPORT/CONSULTANT  (3 letters)
 *  - نامه‌ نگاری‌ها/EXPORT/EMPLOYER    (3 letters)
 *  - نامه‌ نگاری‌ها/IMPORT/CONSULTANT  (1 proposal)
 *  - نامه‌ نگاری‌ها/IMPORT/EMPLOYER    (2 fire-safety regulations)
 *  - صورت جلسات اخیر                   (3 signed meeting minutes)
 *  - برنامه زمان بندی طراحی پروژه      (schedule PDF + approved MPP)
 *  - مایلستون‌های پروژه               (1 milestones PDF)
 */

/** CDE branch for PMO / correspondence / minutes / planning documents (real Kish files). */
export const KISH_PMO_FOLDER: CdeFolder = {
  id: 'f-pmo',
  name: 'PMO — مدیریت پروژه و برنامه‌ریزی',
  path: 'XON-1006-BRK / PMO',
  filesCount: 15,
  badge: 'مکاتبات، صورت‌جلسات، برنامه و مایلستون‌ها',
  isExpanded: true,
  children: [
    {
      id: 'f-pmo-corr',
      name: 'مکاتبات (Correspondence)',
      path: 'PMO / CORRESPONDENCE',
      filesCount: 9,
      badge: 'نامه‌های ورودی و خروجی',
      children: [
        {
          id: 'f-corr-export',
          name: 'EXPORT — صادره',
          path: 'PMO / CORRESPONDENCE / EXPORT',
          filesCount: 6,
          badge: 'نامه‌های خروجی',
          children: [
            {
              id: 'f-corr-export-consultant',
              name: 'CONSULTANT — مشاور',
              path: 'PMO / CORRESPONDENCE / EXPORT / CONSULTANT',
              filesCount: 3,
              badge: 'از معماران معاصر جوان به استودیو پیدا',
            },
            {
              id: 'f-corr-export-employer',
              name: 'EMPLOYER — کارفرما',
              path: 'PMO / CORRESPONDENCE / EXPORT / EMPLOYER',
              filesCount: 3,
              badge: 'از دفتر فنی مشاور به کارفرما',
            }
          ]
        },
        {
          id: 'f-corr-import',
          name: 'IMPORT — وارده',
          path: 'PMO / CORRESPONDENCE / IMPORT',
          filesCount: 3,
          badge: 'نامه‌ها و ضوابط ورودی',
          children: [
            {
              id: 'f-corr-import-consultant',
              name: 'CONSULTANT — مشاور',
              path: 'PMO / CORRESPONDENCE / IMPORT / CONSULTANT',
              filesCount: 1,
              badge: 'از استودیو پیدا به معماران معاصر جوان',
            },
            {
              id: 'f-corr-import-employer',
              name: 'EMPLOYER — کارفرما',
              path: 'PMO / CORRESPONDENCE / IMPORT / EMPLOYER',
              filesCount: 2,
              badge: 'ضوابط ایمنی حریق جزیره کیش',
            }
          ]
        }
      ]
    },
    {
      id: 'f-pmo-mom',
      name: 'صورت‌جلسات (MoM)',
      path: 'PMO / MINUTES',
      filesCount: 3,
      badge: 'جلسات هم‌افزایی هموندان پروژه',
    },
    {
      id: 'f-pmo-plan',
      name: 'برنامه‌ریزی و کنترل (Planning)',
      path: 'PMO / PLANNING',
      filesCount: 3,
      badge: 'برنامه زمان‌بندی و مایلستون‌ها',
      children: [
        {
          id: 'f-pmo-schedule',
          name: 'برنامه زمان‌بندی (Schedule)',
          path: 'PMO / PLANNING / SCHEDULE',
          filesCount: 2,
          badge: 'PDF + فایل مصوب MPP',
        },
        {
          id: 'f-pmo-milestones',
          name: 'مایلستون‌ها (Milestones)',
          path: 'PMO / PLANNING / MILESTONES',
          filesCount: 1,
          badge: '۹ مایلستون پروژه',
        }
      ]
    }
  ]
};

export interface KishMinute {
  docId: string;
  number: string;
  code: string;
  title: string;
  date: string; // Latin Jalali digits for calculations; format with faDigits() in UI
  pages: number;
}

/** Signed minutes (assets/صورت جلسات اخیر). */
export const KISH_MINUTES: KishMinute[] = [
  { docId: 'doc-pmo-mm-07422', number: '07422', code: 'BAG-PMO-MM-07422', title: 'هم‌افزایی هموندان پروژه باران کیش', date: '1405/07/21', pages: 2 },
  { docId: 'doc-pmo-mm-07426', number: '07426', code: 'BAG-PMO-MM-07426', title: 'هم‌افزایی هموندان پروژه باران کیش', date: '1405/08/04', pages: 1 },
  { docId: 'doc-pmo-mm-07442', number: '07442', code: 'BAG-PMO-MM-07442', title: 'هم‌افزایی هموندان پروژه باران کیش', date: '1405/09/21', pages: 1 },
];

/** Latest real CDE uploads shown on the Design Manager dashboard card. */
export const KISH_RECENT_CDE_DOC_IDS = [
  'doc-corr-exp-cons-014',
  'doc-pmo-mm-07442',
  'doc-corr-imp-cons-cnc',
  'doc-corr-exp-cons-013',
];

export const KISH_CORRESPONDENCE_DOCS: CdeDocument[] = [
  // EXPORT / CONSULTANT — letters issued to Peyda Studio (consultant), signed by Javan Contemporary Architects
  {
    id: 'doc-corr-exp-cons-012',
    isoCode: 'XON-1006-BRK-ARC-LETTER-012-1405.08.25.pdf',
    title: 'یادآوری ارسال گزارش ماهانه پروژه باران کیش ۱ (گزارش آبان ۱۴۰۵)',
    format: 'PDF',
    discipline: 'مکاتبات — صادره به مشاور (ARC)',
    author: 'معماران معاصر جوان',
    authorRole: 'امضا: الهام رضوی — صادرکننده',
    revision: 'Rev 00',
    date: '۱۴۰۵/۰۸/۲۵',
    size: '۱۸۶ کیلوبایت',
    status: 'shared',
    statusLabel: 'نامه صادره',
    suitabilityCode: 'Code B (اطلاع‌رسانی)',
    previewPageCount: 1,
    folderPath: 'PMO / CORRESPONDENCE / EXPORT / CONSULTANT',
    folderId: 'f-corr-export-consultant'
  },
  {
    id: 'doc-corr-exp-cons-013',
    isoCode: 'XON-1006-BRK-ARC-LETTER-013-1405.09.17.pdf',
    title: 'ارسال کد ارتفاعی ورودی‌های پروژه و اختلاف تراز با کد نهایی طبقه همکف',
    format: 'PDF',
    discipline: 'مکاتبات — صادره به مشاور (ARC)',
    author: 'معماران معاصر جوان',
    authorRole: 'امضا: الهام رضوی — صادرکننده',
    revision: 'Rev 00',
    date: '۱۴۰۵/۰۹/۱۷',
    size: '۹۲ کیلوبایت',
    status: 'shared',
    statusLabel: 'نامه صادره',
    suitabilityCode: 'Code B (اطلاع‌رسانی)',
    previewPageCount: 1,
    folderPath: 'PMO / CORRESPONDENCE / EXPORT / CONSULTANT',
    folderId: 'f-corr-export-consultant'
  },
  {
    id: 'doc-corr-exp-cons-014',
    isoCode: 'XON-1006-BRK-ARC-LETTER-014-1405.09.22.pdf',
    title: 'یادآوری ارسال گزارش ماهانه پروژه باران کیش ۱ (گزارش آذر ۱۴۰۵)',
    format: 'PDF',
    discipline: 'مکاتبات — صادره به مشاور (ARC)',
    author: 'معماران معاصر جوان',
    authorRole: 'امضا: الهام رضوی — صادرکننده',
    revision: 'Rev 00',
    date: '۱۴۰۵/۰۹/۲۲',
    size: '۱۳۴ کیلوبایت',
    status: 'shared',
    statusLabel: 'نامه صادره',
    suitabilityCode: 'Code B (اطلاع‌رسانی)',
    previewPageCount: 1,
    folderPath: 'PMO / CORRESPONDENCE / EXPORT / CONSULTANT',
    folderId: 'f-corr-export-consultant'
  },

  // EXPORT / EMPLOYER — DOC letters issued to the employer
  {
    id: 'doc-corr-exp-emp-14',
    isoCode: 'XON-1006-BRK-DOC-LETTER-14-1405.08.16.pdf',
    title: 'درخواست اطلاعات و مدارک تکمیلی جهت انجام مطالعات هیدرولوژی پروژه کیش',
    format: 'PDF',
    discipline: 'مکاتبات — صادره به کارفرما (DOC)',
    author: 'دفتر فنی مشاور',
    authorRole: 'مکاتبات صادره به کارفرما (DOC)',
    revision: 'Rev 00',
    date: '۱۴۰۵/۰۸/۱۶',
    size: '۱۰۲ کیلوبایت',
    status: 'shared',
    statusLabel: 'نامه صادره',
    suitabilityCode: 'Code B (اطلاع‌رسانی)',
    previewPageCount: 1,
    folderPath: 'PMO / CORRESPONDENCE / EXPORT / EMPLOYER',
    folderId: 'f-corr-export-employer'
  },
  {
    id: 'doc-corr-exp-emp-15',
    isoCode: 'XON-1006-BRK-DOC-LETTER-15-1405.08.17.pdf',
    title: 'اعلام مغایرت‌های جانمایی جداره کارگاهی با طرح پیشنهادی مشاور (نقشه شاپ حصار پیرامونی)',
    format: 'PDF',
    discipline: 'مکاتبات — صادره به کارفرما (DOC)',
    author: 'دفتر فنی مشاور',
    authorRole: 'مکاتبات صادره به کارفرما (DOC)',
    revision: 'Rev 00',
    date: '۱۴۰۵/۰۸/۱۷',
    size: '۸۸ کیلوبایت',
    status: 'shared',
    statusLabel: 'نامه صادره',
    suitabilityCode: 'Code B (اطلاع‌رسانی)',
    previewPageCount: 1,
    folderPath: 'PMO / CORRESPONDENCE / EXPORT / EMPLOYER',
    folderId: 'f-corr-export-employer'
  },
  {
    id: 'doc-corr-exp-emp-16',
    isoCode: 'XON-1006-BRK-DOC-LETTER-16-1405.08.25.pdf',
    title: 'درخواست ارائه سناریوی بهره‌برداری فضاهای مشاع و تجاری پروژه باران کیش ۱',
    format: 'PDF',
    discipline: 'مکاتبات — صادره به کارفرما (DOC)',
    author: 'دفتر فنی مشاور',
    authorRole: 'مکاتبات صادره به کارفرما (DOC)',
    revision: 'Rev 00',
    date: '۱۴۰۵/۰۸/۲۵',
    size: '۵۴ کیلوبایت',
    status: 'shared',
    statusLabel: 'نامه صادره',
    suitabilityCode: 'Code B (اطلاع‌رسانی)',
    previewPageCount: 1,
    folderPath: 'PMO / CORRESPONDENCE / EXPORT / EMPLOYER',
    folderId: 'f-corr-export-employer'
  },

  // IMPORT / CONSULTANT — proposal received from Peyda Studio
  {
    id: 'doc-corr-imp-cons-cnc',
    isoCode: 'PEYDA-1405-09-01-CNC-WORKSHOP-FACADE.pdf',
    title: 'پیشنهاد طرح CNC جداره کارگاهی پروژه کیش ۱',
    format: 'PDF',
    discipline: 'مکاتبات — وارده از مشاور (ARC)',
    author: 'استودیو پیدا',
    authorRole: 'امضا: حسین کریمی — مشاور معماری',
    revision: 'Rev 00',
    date: '۱۴۰۵/۰۹/۱۸',
    size: '۲۲۰ کیلوبایت',
    status: 'shared',
    statusLabel: 'نامه وارده',
    suitabilityCode: 'Code B (در دست بررسی)',
    previewPageCount: 1,
    folderPath: 'PMO / CORRESPONDENCE / IMPORT / CONSULTANT',
    folderId: 'f-corr-import-consultant'
  },

  // IMPORT / EMPLOYER — fire-safety regulations received from the employer side
  {
    id: 'doc-corr-imp-emp-fire-coating',
    isoCode: 'KISH-REG-FIRE-STRUCTURE-COATING-R1400.pdf',
    title: 'ضوابط اجرایی مقاوم‌سازی سازه‌های فولادی در برابر آتش با ادم‌پاشی معدنی جزیره کیش (ویرایش ۱۴۰۰)',
    format: 'PDF',
    discipline: 'مکاتبات — وارده از کارفرما (ضوابط ایمنی حریق)',
    author: 'شرکت عمران، آب و خدمات کیش',
    authorRole: 'مدیریت بحران و پدافند غیرعامل',
    revision: 'ویرایش ۱۴۰۰',
    date: '۱۴۰۰/۱۲/۱۷',
    size: '۲.۹ مگابایت',
    status: 'approved',
    statusLabel: 'ضابطه ابلاغی',
    suitabilityCode: 'Code A (الزام‌آور)',
    previewPageCount: 37,
    folderPath: 'PMO / CORRESPONDENCE / IMPORT / EMPLOYER',
    folderId: 'f-corr-import-employer'
  },
  {
    id: 'doc-corr-imp-emp-fire-doors',
    isoCode: 'KISH-REG-FIRE-DOORS-1399.pdf',
    title: 'ضوابط اجرایی درهای مقاوم در برابر حریق جزیره کیش (شهریور ۱۳۹۹)',
    format: 'PDF',
    discipline: 'مکاتبات — وارده از کارفرما (ضوابط ایمنی حریق)',
    author: 'سازمان آتش‌نشانی و خدمات ایمنی کیش',
    authorRole: 'ضوابط ایمنی حریق جزیره کیش',
    revision: 'ویرایش ۱۳۹۹',
    date: '۱۳۹۹/۰۶',
    size: '۲.۶ مگابایت',
    status: 'approved',
    statusLabel: 'ضابطه ابلاغی',
    suitabilityCode: 'Code A (الزام‌آور)',
    previewPageCount: 16,
    folderPath: 'PMO / CORRESPONDENCE / IMPORT / EMPLOYER',
    folderId: 'f-corr-import-employer'
  }
];

export const KISH_MINUTES_DOCS: CdeDocument[] = [
  {
    id: 'doc-pmo-mm-07422',
    isoCode: 'BAG-PMO-MM-07422.pdf',
    title: 'صورت‌جلسه ۰۷۴۲۲ — هم‌افزایی هموندان پروژه باران کیش (۲ صفحه)',
    format: 'PDF',
    discipline: 'مدیریت پروژه و هماهنگی (PMO)',
    author: 'دفتر مدیریت پروژه باران (PMO)',
    authorRole: 'دبیرخانه صورت‌جلسات',
    revision: 'بازنگری ۰۰',
    date: '۱۴۰۵/۰۷/۲۱',
    size: '۱.۰ مگابایت',
    status: 'approved',
    statusLabel: 'صورت‌جلسه امضا‌شده',
    suitabilityCode: 'S1 (تایید شده)',
    previewPageCount: 2,
    folderPath: 'PMO / MINUTES',
    folderId: 'f-pmo-mom'
  },
  {
    id: 'doc-pmo-mm-07426',
    isoCode: 'BAG-PMO-MM-07426.pdf',
    title: 'صورت‌جلسه ۰۷۴۲۶ — هم‌افزایی هموندان پروژه باران کیش (۱ صفحه)',
    format: 'PDF',
    discipline: 'مدیریت پروژه و هماهنگی (PMO)',
    author: 'دفتر مدیریت پروژه باران (PMO)',
    authorRole: 'دبیرخانه صورت‌جلسات',
    revision: 'بازنگری ۰۰',
    date: '۱۴۰۵/۰۸/۰۴',
    size: '۴۱۱ کیلوبایت',
    status: 'approved',
    statusLabel: 'صورت‌جلسه امضا‌شده',
    suitabilityCode: 'S1 (تایید شده)',
    previewPageCount: 1,
    folderPath: 'PMO / MINUTES',
    folderId: 'f-pmo-mom'
  },
  {
    id: 'doc-pmo-mm-07442',
    isoCode: 'BAG-PMO-MM-07442.pdf',
    title: 'صورت‌جلسه ۰۷۴۴۲ — هم‌افزایی هموندان پروژه باران کیش (۱ صفحه)',
    format: 'PDF',
    discipline: 'مدیریت پروژه و هماهنگی (PMO)',
    author: 'دفتر مدیریت پروژه باران (PMO)',
    authorRole: 'دبیرخانه صورت‌جلسات',
    revision: 'بازنگری ۰۰',
    date: '۱۴۰۵/۰۹/۲۱',
    size: '۴۳۳ کیلوبایت',
    status: 'approved',
    statusLabel: 'صورت‌جلسه امضا‌شده',
    suitabilityCode: 'S1 (تایید شده)',
    previewPageCount: 1,
    folderPath: 'PMO / MINUTES',
    folderId: 'f-pmo-mom'
  }
];

export const KISH_PLANNING_DOCS: CdeDocument[] = [
  {
    id: 'doc-pmo-schedule-pdf',
    isoCode: 'XON-1006-BRK-PMO-SCHEDULE-REV0.1-1404.09.17.pdf',
    title: 'برنامه زمان‌بندی پروژه باران کیش — Rev 0.1 (۵۶۶ روز، ۴۹ فعالیت)',
    format: 'PDF',
    discipline: 'برنامه‌ریزی و کنترل پروژه (PMO)',
    author: 'دفتر مدیریت پروژه و برنامه‌ریزی (PMO)',
    authorRole: 'کنترل پروژه',
    revision: 'Rev 0.1',
    date: '۱۴۰۴/۰۹/۱۷',
    size: '۸۲۵ کیلوبایت',
    status: 'approved',
    statusLabel: 'نسخه مبنا (Rev 0.1)',
    suitabilityCode: 'Code A (مبنای برنامه)',
    previewPageCount: 2,
    folderPath: 'PMO / PLANNING / SCHEDULE',
    folderId: 'f-pmo-schedule'
  },
  {
    id: 'doc-pmo-schedule-mpp',
    isoCode: 'XON-1006-BRK-PMO-SCHEDULE-APPROVED-R23.mpp',
    title: 'برنامه زمان‌بندی مصوب پروژه باران کیش — فایل Microsoft Project (پیشرفت مصوب ۳۰٪)',
    format: 'MPP',
    discipline: 'برنامه‌ریزی و کنترل پروژه (PMO)',
    author: 'دفتر مدیریت پروژه و برنامه‌ریزی (PMO)',
    authorRole: 'کنترل پروژه',
    revision: 'Rev 23',
    date: '۱۴۰۵/۰۶/۲۲',
    size: '۹۵۷ کیلوبایت',
    status: 'approved',
    statusLabel: 'برنامه مصوب (MPP)',
    suitabilityCode: 'Code A (مبنای کنترل)',
    folderPath: 'PMO / PLANNING / SCHEDULE',
    folderId: 'f-pmo-schedule'
  },
  {
    id: 'doc-pmo-milestones',
    isoCode: 'XON-1006-BRK-PMO-MILESTONES-REV0.pdf',
    title: 'مایلستون‌های پروژه باران کیش یک — ۹ مایلستون کلیدی',
    format: 'PDF',
    discipline: 'برنامه‌ریزی و کنترل پروژه (PMO)',
    author: 'دفتر مدیریت پروژه باران (PMO)',
    authorRole: 'کنترل پروژه',
    revision: 'Rev 00',
    date: '۱۴۰۵',
    size: '۱۹۴ کیلوبایت',
    status: 'approved',
    statusLabel: 'مایلستون‌های مصوب',
    suitabilityCode: 'Code A (مبنای برنامه)',
    previewPageCount: 1,
    folderPath: 'PMO / PLANNING / MILESTONES',
    folderId: 'f-pmo-milestones'
  }
];

export const KISH_REAL_DOCUMENTS: CdeDocument[] = [
  ...KISH_CORRESPONDENCE_DOCS,
  ...KISH_MINUTES_DOCS,
  ...KISH_PLANNING_DOCS
];

/** True for the real Baran Kish PMO documents (correspondence / minutes / planning) imported from assets/. */
export const isKishRealDocument = (doc: CdeDocument): boolean =>
  doc.id.startsWith('doc-corr-') || doc.id.startsWith('doc-pmo-');

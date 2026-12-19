/**
 * Four approved clashes from the user-attached document:
 * ~/Downloads/توضیحات تداخلات.pdf (4 slides, each with a 3D reference image + fields)
 * Reference images extracted to public/clashes/cl-002.webp ... cl-014.webp.
 *
 * Fields below are the real fields present in the document; no penetration,
 * coordinates, element IDs, zone, age or fabricated coordinator notes.
 */

export const KISH_CLASH_NOTE =
  'لازم به ذکر است تمامی داده‌های مکانیکال و الکتریکال به صورت پیش‌فرض است و هنوز مدارک اصلی پروژه کامل نشده است.';

export interface KishApprovedClash {
  id: string;
  code: string;
  title: string;
  statusLabel: string;
  elements: string[];
  description: string;
  location: string;
  image: string;
  note: string;
}

export const KISH_APPROVED_CLASHES: KishApprovedClash[] = [
  {
    id: 'cl-002',
    code: 'CL-002',
    title: 'کانال هوا و لوله آب سرد',
    statusLabel: 'بحرانی، قابل حل',
    elements: ['کانال هوا', 'لوله آب سرد'],
    description: 'عدم تعریف فضای آزاد میان کانال هوا و لوله آب سرد در تاسیسات',
    location: 'سقف راهرو البی طبقه همکف',
    image: `${import.meta.env.BASE_URL}clashes/cl-002.webp`,
    note: KISH_CLASH_NOTE,
  },
  {
    id: 'cl-003',
    code: 'CL-003',
    title: 'نگهدارنده سینی کابل و نگهدارنده داکت',
    statusLabel: 'بحرانی، قابل حل',
    elements: ['نگهدارنده سینی کابل', 'نگهدارنده داکت'],
    description: 'تداخل در فاصله‌گذاری و جانمایی تجهیزات نگهدارنده',
    location: 'سقف راهرو البی طبقه همکف',
    image: `${import.meta.env.BASE_URL}clashes/cl-003.webp`,
    note: KISH_CLASH_NOTE,
  },
  {
    id: 'cl-004',
    code: 'CL-004',
    title: 'پلنیوم باکس سقف کاذب و دریچه خطی هوا',
    statusLabel: 'بحرانی، قابل حل',
    elements: ['پلنیوم باکس سقف کاذب', 'دریچه خطی هوا'],
    description: 'اختلاف ارتفاع یا تراز نصب پلنیوم باکس نسبت به سقف کاذب',
    location: 'سقف راهرو البی طبقه همکف',
    image: `${import.meta.env.BASE_URL}clashes/cl-004.webp`,
    note: KISH_CLASH_NOTE,
  },
  {
    id: 'cl-014',
    code: 'CL-014',
    title: 'سیستم تهویه مطبوع (HVAC) و سقف کاذب',
    statusLabel: 'بحرانی، قابل حل',
    elements: ['HVAC', 'سقف کاذب'],
    description:
      'کانال سیستم تهویه مطبوع (HVAC) وارد فضای پلنیوم مورد نیاز شده و به میزان ۱۵۰ میلی‌متر از عمق موجود سقف کاذب تجاوز می‌کند.',
    location: 'سقف البی طبقه همکف',
    image: `${import.meta.env.BASE_URL}clashes/cl-014.webp`,
    note: KISH_CLASH_NOTE,
  },
];

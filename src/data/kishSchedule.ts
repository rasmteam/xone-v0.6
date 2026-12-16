// Real Baran Kish schedule + milestone data, transcribed from the documents in assets/ (lab only):
// - assets/بزنامه زمان بندی طراحی پروژه/Baran Kish V0.1 14040917-1750 - A3.pdf
// - assets/مایلستون‌های پروژه/مایلستون‌های پروژه باران کیش یک.pdf
// Dates are stored as Latin-digit YYYY/MM/DD (Jalali calendar) for calculation; format with faDigits() for UI.

export interface KishScheduleTask {
  id: number;
  title: string;
  durationDays: number;
  start: string;
  end: string;
  weightPct: number;
  percentComplete: number;
  level: number;
  kind: 'summary' | 'task' | 'milestone';
}

export interface KishMilestone {
  wbs: string;
  title: string;
  date: string;
  kind: 'start' | 'approval' | 'coordination' | 'finish';
  percentComplete: number;
}

export interface KishGanttRow {
  id: string;
  title: string;
  kind: 'phase' | 'package';
  durationDays: number;
  start: string;
  end: string;
  weightPct: number;
  percentComplete: number;
}

export const KISH_SCHEDULE = {
  projectTitle: 'پروژه باران کیش',
  scheduleTitle: 'برنامه زمان‌بندی پروژه باران کیش',
  revision: 'Rev 0.1',
  preparedDate: '1404/09/17',
  startDate: '1404/06/01',
  endDate: '1405/12/29',
  durationDays: 566,
  taskCount: 49,
  milestoneCount: 9,
  percentComplete: 30,
  note: 'با توجه به اضافه شدن ۶ مایلستون اخذ تایید از کارفرمای محترم، پایان برنامه به مدت ۳۰ روز شیفت پیدا کرده است. این در حالی است که اجرای فعالیت‌های مهندسی بدون وقفه برنامه‌ریزی شده است.',
  phases: [
    { id: 'phase-1', title: 'فاز اول قرارداد', durationDays: 421, start: '1404/06/01', end: '1405/08/04', weightPct: 73.88, percentComplete: 38 },
    { id: 'phase-2', title: 'فاز دوم قرارداد', durationDays: 145, start: '1405/08/04', end: '1405/12/29', weightPct: 26.12, percentComplete: 6 },
  ],
} as const;

export const KISH_MILESTONES: KishMilestone[] = [
  { wbs: '1.1', title: 'شروع پروژه', date: '1404/06/01', kind: 'start' , percentComplete: 100 },
  { wbs: '1.2.1.5', title: 'اخذ تائید کارفرما در بخش خدمات طراحی فاز یک', date: '1404/11/01', kind: 'approval' , percentComplete: 100 },
  { wbs: '1.2.2.14', title: 'اخذ تائید کارفرما در بخش طراحی معماری و تهیه نقشه‌های فاز دو', date: '1405/05/02', kind: 'approval' , percentComplete: 0 },
  { wbs: '1.2.3.3', title: 'اخذ تائید کارفرما در بخش فاز دو سازه', date: '1405/06/13', kind: 'approval' , percentComplete: 0 },
  { wbs: '1.2.4.3', title: 'اخذ تائید کارفرما در بخش فاز دو تاسیسات برقی', date: '1405/07/08', kind: 'approval' , percentComplete: 0 },
  { wbs: '1.2.5.3', title: 'اخذ تائید کارفرما در بخش فاز دو تاسیسات مکانیکی', date: '1405/08/04', kind: 'approval' , percentComplete: 0 },
  { wbs: '1.3.1.1', title: 'هماهنگی‌های کارفرما', date: '1405/08/04', kind: 'coordination' , percentComplete: 0 },
  { wbs: '1.3.1.8', title: 'اخذ تائید کارفرما در بخش طراحی، محاسبه و ترسیم فاز دو معماری داخلی', date: '1405/12/13', kind: 'approval' , percentComplete: 0 },
  { wbs: '1.4', title: 'پایان', date: '1405/12/29', kind: 'finish' , percentComplete: 0 },
];

export const KISH_GANTT_ROWS: KishGanttRow[] = [
  { id: 'task-3', title: 'فاز اول قرارداد', kind: 'phase', durationDays: 421, start: '1404/06/01', end: '1405/08/04', weightPct: 73.88 , percentComplete: 38 },
  { id: 'task-4', title: 'خدمات طراحی فاز ۱', kind: 'package', durationDays: 152, start: '1404/06/01', end: '1404/11/01', weightPct: 27.43 , percentComplete: 100 },
  { id: 'task-10', title: 'طراحی معماری و تهیه نقشه‌های فاز دو', kind: 'package', durationDays: 175, start: '1404/11/02', end: '1405/05/02', weightPct: 31.72 , percentComplete: 1 },
  { id: 'task-25', title: 'سازه ۲ فاز', kind: 'package', durationDays: 42, start: '1405/05/03', end: '1405/06/13', weightPct: 6.9 , percentComplete: 2 },
  { id: 'task-29', title: 'تاسیسات برقی ۲ فاز', kind: 'package', durationDays: 26, start: '1405/06/14', end: '1405/07/08', weightPct: 3.92 , percentComplete: 2 },
  { id: 'task-33', title: 'تاسیسات مکانیکی ۲ فاز', kind: 'package', durationDays: 26, start: '1405/07/09', end: '1405/08/04', weightPct: 3.92 , percentComplete: 2 },
  { id: 'task-37', title: 'فاز دوم قرارداد', kind: 'phase', durationDays: 145, start: '1405/08/04', end: '1405/12/29', weightPct: 26.12 , percentComplete: 6 },
  { id: 'task-38', title: 'طراحی، محاسبه و ترسیم نقشه‌های فاز ۲ معماری داخلی', kind: 'package', durationDays: 129, start: '1405/08/04', end: '1405/12/13', weightPct: 23.13 , percentComplete: 0 },
  { id: 'task-47', title: 'خدمات طراحی محوطه', kind: 'package', durationDays: 16, start: '1405/12/14', end: '1405/12/29', weightPct: 2.99 , percentComplete: 50 },
  { id: 'task-48', title: 'دفترچه محاسبات انرژی ساختمان و شناسنامه پروژه', kind: 'package', durationDays: 16, start: '1405/12/14', end: '1405/12/29', weightPct: 2.99 , percentComplete: 50 },
];

export const KISH_GANTT_AXIS_TICKS: string[] = [
  '1404/06/01',
  '1404/09/01',
  '1404/12/01',
  '1405/03/01',
  '1405/06/01',
  '1405/09/01',
  '1405/12/01',
];

export const KISH_SCHEDULE_TASKS: KishScheduleTask[] = [
  { id: 1, title: 'پروژه باران کیش', durationDays: 566, start: '1404/06/01', end: '1405/12/29', weightPct: 100, level: 0, kind: 'summary' , percentComplete: 30 },
  { id: 2, title: 'شروع پروژه', durationDays: 0, start: '1404/06/01', end: '1404/06/01', weightPct: 0, level: 1, kind: 'milestone' , percentComplete: 100 },
  { id: 3, title: 'فاز اول قرارداد', durationDays: 421, start: '1404/06/01', end: '1405/08/04', weightPct: 73.88, level: 1, kind: 'summary' , percentComplete: 38 },
  { id: 4, title: 'خدمات طراحی فاز ۱', durationDays: 152, start: '1404/06/01', end: '1404/11/01', weightPct: 27.43, level: 2, kind: 'summary' , percentComplete: 100 },
  { id: 5, title: 'مطالعات معماری پیشرفته', durationDays: 130, start: '1404/06/01', end: '1404/10/09', weightPct: 24.25, level: 3, kind: 'task' , percentComplete: 100 },
  { id: 6, title: 'مطالعات سازه و طراحی مقدماتی', durationDays: 11, start: '1404/10/10', end: '1404/10/20', weightPct: 2.05, level: 3, kind: 'task' , percentComplete: 100 },
  { id: 7, title: 'مطالعات تاسیسات برق و طراحی مقدماتی', durationDays: 3, start: '1404/10/21', end: '1404/10/23', weightPct: 0.56, level: 3, kind: 'task' , percentComplete: 100 },
  { id: 8, title: 'مطالعات تاسیسات مکانیک و طراحی مقدماتی', durationDays: 3, start: '1404/10/24', end: '1404/10/26', weightPct: 0.56, level: 3, kind: 'task' , percentComplete: 100 },
  { id: 9, title: 'اخذ تائید کارفرما در بخش خدمات طراحی فاز ۱', durationDays: 0, start: '1404/11/01', end: '1404/11/01', weightPct: 0, level: 2, kind: 'milestone' , percentComplete: 100 },
  { id: 10, title: 'طراحی معماری و تهیه نقشه‌های فاز دو', durationDays: 175, start: '1404/11/02', end: '1405/05/02', weightPct: 31.72, level: 2, kind: 'summary' , percentComplete: 1 },
  { id: 11, title: 'پلان‌های اندازه‌گذاری و مبلمان، جانمایی وال‌پست', durationDays: 17, start: '1404/11/02', end: '1404/11/18', weightPct: 3.17, level: 3, kind: 'task' , percentComplete: 2 },
  { id: 12, title: 'سایت‌پلان، نقشه‌های محوطه با جزئیات، نقشه‌های پیاده‌رو، دیوار حائل ۲ فاز', durationDays: 15, start: '1404/11/19', end: '1404/12/03', weightPct: 2.8, level: 3, kind: 'task' , percentComplete: 2 },
  { id: 13, title: 'پلان‌های کفسازی با جزئیات، شیب‌بندی', durationDays: 8, start: '1404/12/04', end: '1404/12/11', weightPct: 1.49, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 14, title: 'پلان‌های سقف کاذب', durationDays: 8, start: '1404/12/12', end: '1404/12/19', weightPct: 1.49, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 15, title: 'مقطع', durationDays: 14, start: '1404/12/21', end: '1405/01/13', weightPct: 2.61, level: 3, kind: 'task' , percentComplete: 2 },
  { id: 16, title: 'نما به همراه سه‌بعدی', durationDays: 15, start: '1405/01/14', end: '1405/01/28', weightPct: 2.8, level: 3, kind: 'task' , percentComplete: 2 },
  { id: 17, title: 'وال‌سکشن', durationDays: 12, start: '1405/01/29', end: '1405/02/09', weightPct: 2.24, level: 3, kind: 'task' , percentComplete: 1 },
  { id: 18, title: 'بام', durationDays: 10, start: '1405/02/10', end: '1405/02/19', weightPct: 1.87, level: 3, kind: 'task' , percentComplete: 1 },
  { id: 19, title: 'جزئیات عمومی', durationDays: 15, start: '1405/02/20', end: '1405/03/03', weightPct: 2.8, level: 3, kind: 'task' , percentComplete: 1 },
  { id: 20, title: 'تیپ‌بندی پنجره و در', durationDays: 5, start: '1405/03/04', end: '1405/03/08', weightPct: 0.93, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 21, title: 'تیپ‌بندی دیوار', durationDays: 5, start: '1405/03/09', end: '1405/03/13', weightPct: 0.93, level: 3, kind: 'task' , percentComplete: 1 },
  { id: 22, title: 'متره', durationDays: 14, start: '1405/03/14', end: '1405/03/27', weightPct: 2.61, level: 3, kind: 'task' , percentComplete: 3 },
  { id: 23, title: 'رویت بخش طراحی معماری و تهیه نقشه‌های فاز دو', durationDays: 32, start: '1405/03/28', end: '1405/04/28', weightPct: 5.97, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 24, title: 'اخذ تائید کارفرما در بخش طراحی معماری و تهیه نقشه‌های فاز دو', durationDays: 0, start: '1405/05/02', end: '1405/05/02', weightPct: 0, level: 2, kind: 'milestone' , percentComplete: 0 },
  { id: 25, title: 'سازه ۲ فاز', durationDays: 42, start: '1405/05/03', end: '1405/06/13', weightPct: 6.9, level: 2, kind: 'summary' , percentComplete: 2 },
  { id: 26, title: 'ارائه خدمات مهندسی فاز دو سازه', durationDays: 32, start: '1405/05/03', end: '1405/06/03', weightPct: 5.97, level: 3, kind: 'task' , percentComplete: 2 },
  { id: 27, title: 'تهیه رویت بخش فاز دو سازه', durationDays: 5, start: '1405/06/04', end: '1405/06/08', weightPct: 0.93, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 28, title: 'اخذ تائید کارفرما در بخش فاز دو سازه', durationDays: 0, start: '1405/06/13', end: '1405/06/13', weightPct: 0, level: 2, kind: 'milestone' , percentComplete: 0 },
  { id: 29, title: 'تاسیسات برقی ۲ فاز', durationDays: 26, start: '1405/06/14', end: '1405/07/08', weightPct: 3.92, level: 2, kind: 'summary' , percentComplete: 2 },
  { id: 30, title: 'ارائه خدمات مهندسی فاز دو تاسیسات برقی', durationDays: 16, start: '1405/06/14', end: '1405/06/29', weightPct: 2.99, level: 3, kind: 'task' , percentComplete: 2 },
  { id: 31, title: 'تهیه رویت بخش فاز دو تاسیسات برقی', durationDays: 5, start: '1405/06/30', end: '1405/07/03', weightPct: 0.93, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 32, title: 'اخذ تائید کارفرما در بخش فاز دو تاسیسات برقی', durationDays: 0, start: '1405/07/08', end: '1405/07/08', weightPct: 0, level: 2, kind: 'milestone' , percentComplete: 0 },
  { id: 33, title: 'تاسیسات مکانیکی ۲ فاز', durationDays: 26, start: '1405/07/09', end: '1405/08/04', weightPct: 3.92, level: 2, kind: 'summary' , percentComplete: 2 },
  { id: 34, title: 'ارائه خدمات مهندسی فاز دو تاسیسات مکانیکی', durationDays: 16, start: '1405/07/09', end: '1405/07/24', weightPct: 2.99, level: 3, kind: 'task' , percentComplete: 2 },
  { id: 35, title: 'تهیه رویت در بخش فاز دو تاسیسات مکانیکی', durationDays: 5, start: '1405/07/25', end: '1405/07/29', weightPct: 0.93, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 36, title: 'اخذ تائید کارفرما در بخش فاز دو تاسیسات مکانیکی', durationDays: 0, start: '1405/08/04', end: '1405/08/04', weightPct: 0, level: 2, kind: 'milestone' , percentComplete: 0 },
  { id: 37, title: 'فاز دوم قرارداد', durationDays: 145, start: '1405/08/04', end: '1405/12/29', weightPct: 26.12, level: 1, kind: 'summary' , percentComplete: 6 },
  { id: 38, title: 'طراحی، محاسبه و ترسیم نقشه‌های فاز ۲ معماری داخلی', durationDays: 129, start: '1405/08/04', end: '1405/12/13', weightPct: 23.13, level: 2, kind: 'summary' , percentComplete: 0 },
  { id: 39, title: 'هماهنگی‌های کارفرما', durationDays: 0, start: '1405/08/04', end: '1405/08/04', weightPct: 0, level: 2, kind: 'milestone' , percentComplete: 0 },
  { id: 40, title: 'پروتکل‌های معماری داخلی', durationDays: 22, start: '1405/08/05', end: '1405/08/26', weightPct: 4.1, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 41, title: 'طراحی و ارائه تصاویر سه‌بعدی معماری داخلی', durationDays: 32, start: '1405/08/27', end: '1405/09/28', weightPct: 5.97, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 42, title: 'نقشه‌های فاز ۲ معماری داخلی', durationDays: 27, start: '1405/09/29', end: '1405/10/25', weightPct: 5.04, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 43, title: 'وندور لیست', durationDays: 16, start: '1405/10/26', end: '1405/11/11', weightPct: 2.99, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 44, title: 'متره', durationDays: 16, start: '1405/11/12', end: '1405/11/27', weightPct: 2.99, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 45, title: 'تهیه رویت بخش طراحی و محاسبه و ترسیم فاز دو معماری داخلی', durationDays: 11, start: '1405/11/28', end: '1405/12/08', weightPct: 2.05, level: 3, kind: 'task' , percentComplete: 0 },
  { id: 46, title: 'اخذ تائید کارفرما در بخش طراحی و محاسبه و ترسیم فاز دو معماری داخلی', durationDays: 0, start: '1405/12/13', end: '1405/12/13', weightPct: 0, level: 2, kind: 'milestone' , percentComplete: 0 },
  { id: 47, title: 'خدمات طراحی محوطه', durationDays: 16, start: '1405/12/14', end: '1405/12/29', weightPct: 2.99, level: 2, kind: 'task' , percentComplete: 50 },
  { id: 48, title: 'دفترچه محاسبات انرژی ساختمان و شناسنامه پروژه', durationDays: 16, start: '1405/12/14', end: '1405/12/29', weightPct: 2.99, level: 2, kind: 'task' , percentComplete: 50 },
  { id: 49, title: 'پایان', durationDays: 0, start: '1405/12/29', end: '1405/12/29', weightPct: 0, level: 1, kind: 'milestone' , percentComplete: 0 },
];

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

/** Convert Latin digits in a string/number to Persian digits (keeps punctuation as-is). */
export function faDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

const MONTH_DAYS = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];

/** Day index within the 1404–1405 window (1404/01/01 = 0). Valid for dates in 1404 and 1405 (non-leap). */
export function kishDayIndex(date: string): number {
  const [y, m, d] = date.split('/').map(Number);
  const beforeMonth = MONTH_DAYS.slice(0, m - 1).reduce((sum, days) => sum + days, 0);
  return (y - 1404) * 365 + beforeMonth + d;
}

/** Day offset relative to project start (1404/06/01 = 0). */
export function kishDayOffset(date: string): number {
  return kishDayIndex(date) - kishDayIndex(KISH_SCHEDULE.startDate);
}

/** Total calendar span of the schedule (574 days between 1404/06/01 and 1405/12/29). */
export const KISH_SCHEDULE_SPAN_DAYS = kishDayOffset(KISH_SCHEDULE.endDate);


const DAY_MS = 24 * 60 * 60 * 1000;

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

// تاریخ امروز به شکل YYYY-MM-DD (به وقت محلی)، هم‌شکل با خروجی input type="date"
export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function todayISO(): string {
  return toISODate(new Date());
}

// تبدیل YYYY-MM-DD به Date در ساعت ۰۰:۰۰ محلی (بدون جابجایی منطقه‌ی زمانی)
function parseISODate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

// تعداد روز تا مهلت: منفی یعنی گذشته، صفر یعنی امروز. اگر تاریخ نامعتبر بود null.
export function daysUntil(dueDate: string): number | null {
  const due = parseISODate(dueDate);
  const today = parseISODate(todayISO());
  if (!due || !today) return null;
  return Math.round((due.getTime() - today.getTime()) / DAY_MS);
}

// نمایش تاریخ به شکل شمسی
export function formatDateFa(value: string): string {
  const date = parseISODate(value);
  if (!date) return '—';
  return date.toLocaleDateString('fa-IR');
}

// امروز + n روز به شکل YYYY-MM-DD
export function addDaysISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

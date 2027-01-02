/** Birthdays are kept as "MM-DD". The year is never stored, so nobody's age is recorded or shown. */
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const daysIn = (month: number) => new Date(2024, month, 0).getDate();
export const validBirthday = (s: string) => { const m = /^(\d\d)-(\d\d)$/.exec(s); return !!m && +m[1] >= 1 && +m[1] <= 12 && +m[2] >= 1 && +m[2] <= daysIn(+m[1]); };
export const birthdayLabel = (s?: string) => s && validBirthday(s) ? `${+s.slice(3)} ${MONTHS[+s.slice(0, 2) - 1]}` : '';

/** The date it is celebrated in a year. 29 February moves to the 28th in ordinary years. */
const onYear = (s: string, y: number) => { const m = +s.slice(0, 2); return new Date(y, m - 1, Math.min(+s.slice(3), new Date(y, m, 0).getDate())); };
/** The nearest celebration that is at most `recent` days ago. days is 0 today, negative for past days. */
export function nextBirthday(s: string, recent = 0, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (const y of [today.getFullYear() - 1, today.getFullYear()]) { const date = onYear(s, y), days = Math.round((date.getTime() - today.getTime()) / 864e5); if (days >= -recent) return { date, days }; }
  const date = onYear(s, today.getFullYear() + 1); return { date, days: Math.round((date.getTime() - today.getTime()) / 864e5) };
}

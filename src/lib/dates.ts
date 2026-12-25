// Content dates are calendar days stored as midnight UTC, so they are always read in UTC.
const two = (n: number) => String(n).padStart(2, '0');

export const year = (date: Date) => date.getUTCFullYear();
export const monthDay = (date: Date) => `${two(date.getUTCMonth() + 1)}.${two(date.getUTCDate())}`;
export const isoDay = (date: Date) => date.toISOString().slice(0, 10);

export const longDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function yearRange(start: Date, end?: Date, ongoing = true) {
  const from = year(start);
  if (!end) return ongoing ? `${from}–now` : String(from);
  return from === year(end) ? String(from) : `${from}–${year(end)}`;
}

/** "2015" → "", "2015-07" → "07", "2015-07-08" → "07.08" */
export const partialMonthDay = (date: string) => date.split('-').slice(1).join('.');

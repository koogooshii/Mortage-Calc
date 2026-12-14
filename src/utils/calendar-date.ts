/**
 * Calendar-date helpers.
 *
 * A "YYYY-MM-DD" string names a *calendar date*, not an instant. `new Date(str)`
 * parses it as UTC midnight, so reading it back with local getters lands on the
 * previous day in every timezone behind UTC (e.g. America/Toronto). Mortgage
 * dates are calendar dates, so parse the components directly and keep them at
 * local midnight.
 */

/**
 * Parse a value into local midnight of the calendar date it names.
 *
 * - "YYYY-MM-DD" strings are parsed component-wise (always the stated date).
 * - Date objects and timestamps are truncated to local midnight of their date.
 */
export function parseCalendarDate(value: string | Date | number): Date {
  if (typeof value === 'string') {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value.trim());
    if (m) {
      const y = Number(m[1]);
      const mo = Number(m[2]) - 1;
      const d = Number(m[3]);
      const parsed = new Date(y, mo, d);
      // Impossible dates (e.g. "2026-02-30") roll over in JS; fall back to the
      // generic parse for those rather than silently shifting the month.
      if (parsed.getFullYear() === y && parsed.getMonth() === mo && parsed.getDate() === d) {
        return parsed;
      }
    }
  }
  const date = new Date(value);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Format a date as "YYYY-MM-DD" using its local calendar date. */
export function toCalendarDateString(value: string | Date | number): string {
  const d = parseCalendarDate(value);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

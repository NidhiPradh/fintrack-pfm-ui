const pad = (n: number) => String(n).padStart(2, '0');

/** yyyy-MM-dd in local time (no UTC shift). */
export function toDateString(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** yyyy-MM-ddTHH:mm for <input type="datetime-local">. */
export function toLocalInput(value?: string | Date | null): string {
  const d = value ? new Date(value) : new Date();
  return `${toDateString(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Timestamp without zone, matching PostgreSQL `timestamp without time zone`. */
export function toApiTimestamp(localInput: string): string {
  return localInput.length === 16 ? `${localInput}:00` : localInput;
}

/** yyyy-MM for <input type="month">. */
export function toMonthInput(value: string | Date = new Date()): string {
  const d = new Date(value);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

/** "2026-11" -> "2026-11-01" (budgets must use the first day of the month). */
export function monthInputToFirstDay(month: string): string { return `${month}-01`; }

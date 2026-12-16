const dayMs = 86_400_000;

export function localToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

export function addDays(date: string, days: number) {
  return new Date(Date.parse(date) + days * dayMs).toISOString().slice(0, 10);
}

export function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function getNights(checkIn: string, checkOut: string) {
  // Date-only ISO values use UTC, so daylight saving changes don't affect the stay.
  if (!isCalendarDate(checkIn) || !isCalendarDate(checkOut)) return 0;
  return Math.max(0, (Date.parse(checkOut) - Date.parse(checkIn)) / dayMs);
}

export function getStayTotal(pricePerNight: number, nights: number) {
  return Math.round(pricePerNight * 100) * nights / 100;
}

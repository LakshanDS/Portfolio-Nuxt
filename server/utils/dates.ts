// startDate is stored as display text ("jul 2026", "2024") — SQL ORDER BY
// sorts that alphabetically, so compare as year*12+month instead.
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function displayDateValue(date: string): number {
  const s = date.toLowerCase();
  const year = Number(s.match(/(\d{4})/)?.[1] ?? 0);
  const month = MONTHS.findIndex((m) => s.includes(m));
  return year * 12 + (month === -1 ? 0 : month);
}

export function sortByDisplayDateLatestFirst<T extends { startDate: unknown }>(rows: T[]): T[] {
  return [...rows].sort(
    (a, b) => displayDateValue(String(b.startDate ?? "")) - displayDateValue(String(a.startDate ?? "")),
  );
}

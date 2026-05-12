export function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}

export function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${pad2(s)}`;
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-CA");
  } catch {
    return "—";
  }
}

export function dayOfWeekIndex(d: Date): number {
  // Saturday = 0, Sunday = 1, ... Friday = 6 (Persian week)
  const js = d.getDay(); // Sunday = 0
  return (js + 1) % 7;
}

export const PERSIAN_WEEK_LABELS = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

// Shared standard scoring. Disabled prefs are omitted from the denominator
// so an off standard cannot break a streak or drag a completion percentage.

export const STANDARD_KEYS = [
  "wake_on_time",
  "workout_completed",
  "protein_hit",
  "steps_hit",
  "scripture_read",
  "family_time",
  "no_phone_at_dinner",
  "hydration_hit",
] as const;

export interface StandardsDay {
  standard_date: string;
  completions: Record<string, boolean> | null;
}

const listeners = new Set<() => void>();

export function onStandardsPrefsChanged(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function notifyStandardsPrefsChanged(): void {
  listeners.forEach((listener) => listener());
}

export function calendarDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function enabledStandardKeys(
  standards: { id?: string; key: string }[],
  disabledDefinitionIds: Iterable<string>,
): string[] {
  const disabled = new Set(disabledDefinitionIds);
  return standards
    .filter((standard) => !standard.id || !disabled.has(standard.id))
    .map((standard) => standard.key);
}

export function disabledStandardKeys(
  definitions: { id: string; key: string }[],
  prefs: { standard_definition_id: string; enabled: boolean }[],
): string[] {
  const disabledIds = new Set(
    prefs.filter((pref) => pref.enabled === false).map((pref) => pref.standard_definition_id),
  );
  return definitions.filter((definition) => disabledIds.has(definition.id)).map((definition) => definition.key);
}

function pct(done: number, total: number): number | null {
  return total > 0 ? Math.round((done / total) * 100) : null;
}

/** A day counts when at least 75% of the enabled standards are done. */
export function calcStandardsStreak(
  history: StandardsDay[],
  enabledKeys: readonly string[],
  now: Date = new Date(),
): number {
  if (enabledKeys.length === 0 || history.length === 0) return 0;
  const byDate = new Map(history.map((row) => [row.standard_date, row.completions ?? {}]));
  const threshold = Math.max(1, Math.floor(enabledKeys.length * 0.75));
  let count = 0;
  for (let i = 0; i < history.length; i++) {
    const expected = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    expected.setDate(expected.getDate() - i);
    const entry = byDate.get(calendarDateString(expected));
    if (!entry) break;
    const done = enabledKeys.filter((key) => entry[key]).length;
    if (done < threshold) break;
    count += 1;
  }
  return count;
}

export function calcStandardsWeekPct(
  history: StandardsDay[],
  enabledKeys: readonly string[],
  now: Date = new Date(),
): number {
  if (!enabledKeys.length) return 0;
  const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  cutoff.setDate(cutoff.getDate() - 7);
  const cutoffStr = calendarDateString(cutoff);
  const weekEntries = history.filter((row) => row.standard_date >= cutoffStr);
  if (!weekEntries.length) return 0;
  const totalHit = weekEntries.reduce(
    (sum, row) => sum + enabledKeys.filter((key) => row.completions?.[key]).length,
    0,
  );
  return Math.round((totalHit / (weekEntries.length * enabledKeys.length)) * 100);
}

export function calcStandardsCompletion(
  rows: Record<string, boolean>[],
  disabledKeys: readonly string[] = [],
): number | null {
  if (!rows.length) return null;
  const skip = new Set(disabledKeys);
  const keys = STANDARD_KEYS.filter((key) => !skip.has(key));
  if (!keys.length) return null;
  let done = 0;
  let total = 0;
  for (const row of rows) {
    for (const key of keys) {
      total += 1;
      if (row[key]) done += 1;
    }
  }
  return pct(done, total);
}

import { describe, expect, it } from "vitest";
import { calcStandardsCompletion, calcStandardsStreak, calendarDateString } from "@/lib/standards";

const KEYS = [
  "wake_on_time",
  "workout_completed",
  "protein_hit",
  "steps_hit",
  "scripture_read",
  "family_time",
  "no_phone_at_dinner",
  "hydration_hit",
];

function completions(done: string[]): Record<string, boolean> {
  return Object.fromEntries(KEYS.map((key) => [key, done.includes(key)]));
}

describe("standards streaks and disabled standards", () => {
  const now = new Date(2026, 11, 12, 15, 0, 0);
  const enabled = KEYS.filter((key) => key !== "scripture_read");
  // 5 of the 7 standards that stay on. Enough once Read / Pray is removed, short of the bar when it still counts.
  const done = ["wake_on_time", "workout_completed", "protein_hit", "steps_hit", "family_time"];
  const history = [0, 1].map((offset) => {
    const date = new Date(now);
    date.setDate(date.getDate() - offset);
    return { standard_date: calendarDateString(date), completions: completions(done) };
  });

  it("does not let a disabled standard break the streak", () => {
    expect(calcStandardsStreak(history, KEYS, now)).toBe(0);
    expect(calcStandardsStreak(history, enabled, now)).toBe(2);
  });

  it("still breaks the streak when an enabled standard is missed", () => {
    const yesterdayOnly = history.filter((row) => row.standard_date !== calendarDateString(now));
    expect(calcStandardsStreak(yesterdayOnly, enabled, now)).toBe(0);
  });

  it("leaves a disabled standard out of the completion percentage", () => {
    const row = completions(enabled);
    expect(calcStandardsCompletion([row])).toBe(88);
    expect(calcStandardsCompletion([row], ["scripture_read"])).toBe(100);
    expect(calcStandardsCompletion([])).toBeNull();
  });
});

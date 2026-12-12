import { describe, expect, it } from "vitest";
import { VERSES, selectVerseStage, verseForDay, type VerseStage } from "@/content/dailyVerses";

function addDays(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

describe("selectVerseStage", () => {
  it("uses the pregnancy week, with labor from week 37", () => {
    expect(selectVerseStage({ pregnancyWeek: 4, babyAgeDays: null })).toBe("first");
    expect(selectVerseStage({ pregnancyWeek: 13, babyAgeDays: null })).toBe("first");
    expect(selectVerseStage({ pregnancyWeek: 14, babyAgeDays: null })).toBe("second");
    expect(selectVerseStage({ pregnancyWeek: 27, babyAgeDays: null })).toBe("second");
    expect(selectVerseStage({ pregnancyWeek: 28, babyAgeDays: null })).toBe("third");
    expect(selectVerseStage({ pregnancyWeek: 36, babyAgeDays: null })).toBe("third");
    expect(selectVerseStage({ pregnancyWeek: 37, babyAgeDays: null })).toBe("labor");
    expect(selectVerseStage({ pregnancyWeek: 42, babyAgeDays: null })).toBe("labor");
  });

  it("uses the first weeks home after birth, then the general pool", () => {
    expect(selectVerseStage({ pregnancyWeek: 40, babyAgeDays: 0 })).toBe("home");
    expect(selectVerseStage({ pregnancyWeek: 40, babyAgeDays: 41 })).toBe("home");
    expect(selectVerseStage({ pregnancyWeek: 40, babyAgeDays: 42 })).toBe("general");
  });

  it("falls back to the general pool when there is no due date", () => {
    expect(selectVerseStage({ pregnancyWeek: null, babyAgeDays: null })).toBe("general");
    const verse = verseForDay("general", "2026-12-12");
    expect(VERSES.general.map((item) => item.reference)).toContain(verse.reference);
  });
});

describe("verseForDay", () => {
  it("rotates deterministically by date inside a stage", () => {
    const stages = Object.keys(VERSES) as VerseStage[];
    for (const stage of stages) {
      const pool = VERSES[stage];
      expect(pool.length).toBeGreaterThanOrEqual(12);
      expect(pool.length).toBeLessThanOrEqual(15);
      const start = "2026-01-01";
      const seen = new Set(pool.map((_, index) => verseForDay(stage, addDays(start, index)).reference));
      expect(seen.size).toBe(pool.length);
      expect(verseForDay(stage, "2026-12-12")).toEqual(verseForDay(stage, "2026-12-12"));
      expect(verseForDay(stage, "2026-12-12").reference).not.toBe(verseForDay(stage, "2026-12-13").reference);
    }
  });

  it("keeps the sample verses in the stages they fit", () => {
    expect(VERSES.first.some((verse) => verse.reference === "Ephesians 5:25")).toBe(true);
    expect(VERSES.third.some((verse) => verse.reference === "Mark 10:45")).toBe(true);
    expect(VERSES.labor.some((verse) => verse.reference === "James 1:19")).toBe(true);
    expect(VERSES.home.some((verse) => verse.reference === "Galatians 6:2")).toBe(true);
  });

  it("quotes ESV text with a practical line, and keeps em dashes out of the app's own copy", () => {
    for (const pool of Object.values(VERSES)) {
      for (const verse of pool) {
        expect(verse.text.length).toBeGreaterThan(0);
        expect(verse.action.length).toBeGreaterThan(0);
        expect(verse.action).not.toMatch(/[—–]/);
        // the previous translation rendered the divine name as "Yahweh"; ESV does not
        expect(verse.text).not.toMatch(/Yahweh/);
      }
    }
  });
});

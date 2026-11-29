import { describe, it, expect } from "vitest";
import { capacityLeft, monthlyTotalCents } from "@/lib/sponsorships";

describe("sponsorship estimates", () => {
  it("$20 per father x 3 fathers = $60/month", () => {
    expect(monthlyTotalCents(3, 2000)).toBe(6000);
  });
  it("capacity uses the tighter of member max and spending cap", () => {
    expect(capacityLeft(2, 10, 6000, 2000)).toBe(1);
    expect(capacityLeft(2, 3, null, 2000)).toBe(1);
  });
  it("never shows negative capacity and null when unlimited", () => {
    expect(capacityLeft(5, 3, null, 2000)).toBe(0);
    expect(capacityLeft(5, null, null, 2000)).toBeNull();
  });
});

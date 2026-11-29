// Pure helpers for partner/sponsorship display. Billing amounts are always computed server-side;
// these are only for showing estimates in admin screens.
export const PARTNER_TYPES = ["church", "doula", "photographer", "business", "nonprofit", "other"] as const;
export const CODE_TYPES = ["sponsored", "referral", "affiliate", "discount", "complimentary", "campaign"] as const;
export type CodeType = (typeof CODE_TYPES)[number];

export const CODE_TYPE_LABELS: Record<CodeType, string> = {
  sponsored: "Organization-sponsored",
  referral: "Referral tracking",
  affiliate: "Affiliate referral",
  discount: "Discounted membership",
  complimentary: "Complimentary access",
  campaign: "Marketing campaign",
};

export function capacityLeft(active: number, maxMembers: number | null, capCents: number | null, priceCents: number): number | null {
  const limits: number[] = [];
  if (maxMembers != null) limits.push(maxMembers - active);
  if (capCents != null && priceCents > 0) limits.push(Math.floor(capCents / priceCents) - active);
  if (!limits.length) return null;
  return Math.max(0, Math.min(...limits));
}

export function monthlyTotalCents(active: number, priceCents: number): number {
  return Math.max(0, active) * Math.max(0, priceCents);
}

export const CLAIM_MESSAGES: Record<string, string> = {
  active: "You're sponsored. Full access is on.",
  pending: "Request sent. You'll get access once the sponsorship is approved.",
  redeemed: "Code applied.",
  invalid: "That code isn't valid or has expired.",
  already_redeemed: "You've already used this code.",
  already_sponsored: "You already have a sponsorship or a pending request.",
  needs_consent: "You already pay for a membership. Confirm the switch to continue.",
};

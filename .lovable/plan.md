# Partner & Organization Sponsorship System — Plan (Phase 1)

## What exists today (reviewed)
- **Access check** runs on the server in this order: coach/admin → active 1:1 coaching → personal Stripe membership (active or trialing). Sponsorship becomes one more step in that chain.
- **Membership**: one public plan ($24.99/mo annual or $29.99/mo, 7-day trial) bought through Stripe checkout; a Stripe webhook records it.
- **Referral codes**: coaches/admins create codes, signup has an optional code box, a share link fills it in, there's a monthly payout page, and members are credited after their first payment.
- **Invitations** already give access without payment (1:1 coaching).
- **Roles**: coach, admin, user, client — kept in a separate roles table.

## Approach
Build on what's already there and replace nothing. Today's referral codes become one code type in a wider partner-code system, so existing codes and payout history keep working.

## Phase 2 — Partner management and sponsored access (no billing yet)
- New **Partners** page in the admin area: create and edit organizations (name, type such as church, doula, photographer or business, billing contact, status active/paused/disabled).
- Settings for each organization: price per father (starts at $20, editable), maximum fathers, monthly spending cap, and auto-approve vs. manual approval.
- Several codes per organization, each with a type (sponsored, referral, affiliate, discount, complimentary, campaign), an expiry date, a redemption limit and a share link.
- Signup box renamed to **"Have a partner or sponsorship code?"**. For a sponsored code it shows the organization's name, "Your cost: $0", and no card is asked for.
- A sponsorship is created as **pending** or **approved**, based on the organization's settings and limits. Limits are checked on the server and locked against two people signing up at the same moment.
- If an organization is full or not set up for billing: no charge is created, and the father can ask for approval or start a normal membership.
- Fathers who already pay: a "Switch to sponsored" step that needs their consent and cancels their personal plan at the end of its current period, so nobody is charged twice.
- When a sponsorship ends, the father is told and offered his own membership. His data is never touched, and he is never charged automatically.
- An audit log records approvals, cancellations, price changes and admin actions.

## Phase 3 — Stripe organization billing (test mode only)
- A separate "Sponsored Membership" product with a per-father monthly price that comes from each organization's setting.
- One Stripe customer per organization, and one combined subscription whose quantity equals approved, billable fathers.
- The organization authorizes billing through a Stripe-hosted checkout or an approved invoice arrangement. No charge happens before that authorization.
- Quantity updates when fathers are approved or end, with mid-month changes prorated onto the next invoice. Organizations with zero fathers are paused or left without a subscription; nothing is billed at $0.
- Verified webhooks, safe retries without double charges, and a nightly check that compares Stripe quantities with approved fathers and flags differences.

## Phase 4 — Organization dashboard
- A separate, mobile-first page for organization admins (invited by an M2F admin). It shows fathers sponsored, price per father, estimated monthly total, capacity left, pending requests, codes and links, billing status, invoices, and a Stripe billing portal button.
- Organizations see only first name and enrollment status, plus totals for the whole group. They never see pregnancy details, workouts, nutrition, relationship answers or notes.

## Phase 5 — Admin reporting and testing
- Admin totals: organizations, active sponsored fathers, monthly sponsored revenue, redemptions, conversions, revenue per organization, cancellations, pending requests, failed payments, billing mismatches.
- Automated tests for duplicate codes, two signups at once, limits, expired codes, cancellations, existing paid members, coaching accounts, webhook retries and unauthorized access.
- **Live billing stays off until you approve it.**

## Recommendation
Approve this plan and I'll build **Phase 2 first**, then stop for your review before any billing work.

## Technical details
- New tables: `organizations`, `organization_members` (org admins), `partner_codes` (type, expiry, max_redemptions, redemption_count, org_id nullable), `sponsorships` (user_id unique-active, status pending/approved/active/ended, billable_from/ended_at), `org_billing` (stripe customer/subscription/item/price ids, authorized_at), `sponsorship_audit_log`, `billing_reconciliation_runs`. All have RLS: admins see everything; org admins see only their org through a security-definer `user_org_ids()`. Org-facing reads go through a SECURITY DEFINER view or RPC that returns only safe fields.
- Existing `referral_codes` stay. A backfill copies them into `partner_codes` (type=referral) and the signup RPC accepts both until the switch-over is done.
- Redemption runs in the `redeem_partner_code` SECURITY DEFINER function with `SELECT ... FOR UPDATE` on the org/code row, so limits hold under concurrency. `handle_new_user` calls it. Prices are always read from the database, never from the client.
- `check-subscription` adds `has_active_sponsorship` before the Stripe step, and returns `access_source: "sponsored"`.
- New edge functions: `org-billing-authorize` (Checkout setup mode), `org-sync-quantity` (idempotency key per change), `org-billing-portal`, `org-reconcile` (daily cron). `stripe-webhook` is extended for org invoices and payment failures.
- Legacy price IDs and the existing individual membership flow stay unchanged.

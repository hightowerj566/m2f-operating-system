// Member-facing: see sponsorship status, or apply a partner code after signup (with consent if already paying).
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { CLAIM_MESSAGES } from "@/lib/sponsorships";
import { normalizeReferralCode } from "@/lib/referrals";

interface Row { status: string; ended_at: string | null; organizations: { name: string } | null }

export function SponsorshipCard({ onChanged, onOpenMembership }: { onChanged?: () => void; onOpenMembership?: () => void }) {
  const { user } = useAuth();
  const [row, setRow] = useState<Row | null>(null);
  const [code, setCode] = useState("");
  const [needsConsent, setNeedsConsent] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from("sponsorships").select("status, ended_at, organizations(name)")
      .eq("user_id", user.id).order("requested_at", { ascending: false }).limit(1);
    setRow((data?.[0] as Row | undefined) ?? null);
  }, [user]);
  useEffect(() => { load(); }, [load]);

  const claim = async (consent: boolean) => {
    const c = normalizeReferralCode(code);
    if (!c) return;
    setBusy(true);
    const { data, error } = await supabase.rpc("claim_partner_code", { _code: c, _consent: consent });
    setBusy(false);
    if (error) { toast.error("Couldn't apply the code. Try again."); return; }
    const result = String(data);
    if (result === "needs_consent") { setNeedsConsent(true); return; }
    setNeedsConsent(false);
    (result === "invalid" || result.startsWith("already") ? toast.error : toast.success)(CLAIM_MESSAGES[result] ?? "Done.");
    await load(); onChanged?.();
  };

  const org = row?.organizations?.name ?? "your partner";
  return (
    <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Partner sponsorship</p>
      {row?.status === "active" && <p className="text-sm text-foreground">Your membership is covered by <b>{org}</b>. Your cost: $0.</p>}
      {row?.status === "pending" && <p className="text-sm text-foreground">Your sponsorship request with <b>{org}</b> is waiting for approval.</p>}
      {(row?.status === "ended" || row?.status === "declined") && (
        <div className="space-y-2">
          <p className="text-sm text-foreground">
            {row.status === "ended" ? `Your sponsorship from ${org} has ended.` : `${org} couldn't approve your sponsorship.`} Your progress is saved. You can continue with your own membership any time; you won't be charged unless you choose a plan.
          </p>
          {onOpenMembership && <Button size="sm" onClick={onOpenMembership}>View membership options</Button>}
        </div>
      )}
      {row?.status !== "active" && row?.status !== "pending" && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <Input value={code} onChange={(e) => setCode(normalizeReferralCode(e.target.value))} placeholder="Partner or sponsorship code" aria-label="Partner or sponsorship code" className="uppercase" />
            <Button onClick={() => claim(false)} disabled={busy || !code}>Apply</Button>
          </div>
          {needsConsent && (
            <div className="rounded-xl border border-primary/40 bg-primary/10 p-3 text-sm space-y-2">
              <p className="text-foreground">You already pay for M2F. If you switch, your personal plan should be canceled at the end of its current period so you're never billed twice. Your progress stays the same.</p>
              <Button size="sm" onClick={() => claim(true)} disabled={busy}>Yes, switch to sponsored</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

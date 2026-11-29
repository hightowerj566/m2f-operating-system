// /coach/partners — admin-only partner organizations, codes and sponsorships.
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Copy, Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { formatCents, normalizeReferralCode, suggestReferralCode } from "@/lib/referrals";
import { CODE_TYPES, CODE_TYPE_LABELS, PARTNER_TYPES, capacityLeft, monthlyTotalCents, type CodeType } from "@/lib/sponsorships";

interface Org {
  id: string; name: string; partner_type: string; billing_contact_name: string | null; billing_contact_email: string | null;
  price_per_member_cents: number; max_members: number | null; monthly_spend_cap_cents: number | null;
  auto_approve: boolean; billing_authorized: boolean; billing_method: string; status: string;
}
interface Code { id: string; organization_id: string | null; code: string; code_type: string; expires_at: string | null; max_redemptions: number | null; redemption_count: number; is_active: boolean; }
interface Spons { id: string; display_name: string | null; email: string | null; status: string; price_cents: number; had_paid_membership: boolean; requested_at: string; code: string | null; }

const sel = "w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm text-foreground";
const dollars = (v: string) => (v.trim() === "" ? null : Math.round(parseFloat(v) * 100));
const intOrNull = (v: string) => (v.trim() === "" ? null : parseInt(v, 10));

export default function CoachPartners() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [orgs, setOrgs] = useState<Org[]>([]);
  const [codes, setCodes] = useState<Code[]>([]);
  const [activeCounts, setActiveCounts] = useState<Record<string, { active: number; pending: number }>>({});
  const [openOrg, setOpenOrg] = useState<string | null>(null);
  const [spons, setSpons] = useState<Spons[]>([]);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ name: "", type: "church", contact: "", email: "", price: "20", max: "", cap: "", auto: false });
  const [codeForm, setCodeForm] = useState({ code: "", type: "sponsored" as CodeType, expires: "", max: "" });

  useEffect(() => {
    if (loading) return;
    if (!user) { navigate("/auth"); return; }
    supabase.rpc("is_admin", { _user_id: user.id }).then(({ data }) => setAllowed(!!data));
  }, [user, loading, navigate]);

  const load = useCallback(async () => {
    const [{ data: o }, { data: c }, { data: s }] = await Promise.all([
      supabase.from("organizations").select("*").order("created_at", { ascending: false }),
      supabase.from("partner_codes").select("*").order("created_at", { ascending: false }),
      supabase.from("sponsorships").select("organization_id, status"),
    ]);
    setOrgs((o ?? []) as Org[]);
    setCodes((c ?? []) as Code[]);
    const counts: Record<string, { active: number; pending: number }> = {};
    (s ?? []).forEach((r) => {
      const k = counts[r.organization_id] ??= { active: 0, pending: 0 };
      if (r.status === "active") k.active++; else if (r.status === "pending") k.pending++;
    });
    setActiveCounts(counts);
  }, []);
  useEffect(() => { if (allowed) load(); }, [allowed, load]);

  const loadSpons = useCallback(async (orgId: string) => {
    const { data } = await supabase.rpc("admin_list_sponsorships", { _org_id: orgId });
    setSpons((data ?? []) as Spons[]);
  }, []);
  useEffect(() => { if (openOrg) loadSpons(openOrg); }, [openOrg, loadSpons]);

  const createOrg = async () => {
    if (!form.name.trim() || !user) return;
    const price = dollars(form.price);
    if (price == null || price < 0) { toast.error("Enter a valid monthly price."); return; }
    const { error } = await supabase.from("organizations").insert({
      name: form.name.trim(), partner_type: form.type, billing_contact_name: form.contact || null,
      billing_contact_email: form.email || null, price_per_member_cents: price,
      max_members: intOrNull(form.max), monthly_spend_cap_cents: dollars(form.cap), auto_approve: form.auto, created_by: user.id,
    });
    if (error) { toast.error(error.message); return; }
    toast.success("Organization created");
    setShowNew(false); setForm({ name: "", type: "church", contact: "", email: "", price: "20", max: "", cap: "", auto: false });
    load();
  };

  const updateOrg = async (id: string, patch: Partial<Org>) => {
    const { error } = await supabase.from("organizations").update(patch).eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Saved"); load(); }
  };

  const createCode = async (org: Org) => {
    if (!user) return;
    const code = normalizeReferralCode(codeForm.code || suggestReferralCode(org.name));
    const { error } = await supabase.from("partner_codes").insert({
      organization_id: org.id, code, code_type: codeForm.type,
      expires_at: codeForm.expires ? new Date(codeForm.expires + "T23:59:59").toISOString() : null,
      max_redemptions: intOrNull(codeForm.max), created_by: user.id,
    });
    if (error) { toast.error(error.message.includes("duplicate") ? "That code is already taken." : error.message); return; }
    toast.success(`Code ${code} created`); setCodeForm({ code: "", type: "sponsored", expires: "", max: "" }); load();
  };

  const decide = async (id: string, status: "active" | "declined" | "ended", orgId: string) => {
    const reason = status === "active" ? null : window.prompt("Reason (optional)") ?? null;
    const { data, error } = await supabase.rpc("admin_set_sponsorship_status", { _id: id, _status: status, _reason: reason });
    const msgs: Record<string, string> = {
      ok: "Updated", over_limit: "This would go over the organization's limits.",
      billing_not_authorized: "Mark billing as authorized before approving.", org_inactive: "Organization isn't active.",
      not_pending: "Already decided.", not_active: "Not active.",
    };
    if (error) toast.error(error.message); else (data === "ok" ? toast.success : toast.error)(msgs[String(data)] ?? String(data));
    loadSpons(orgId); load();
  };

  const link = (code: string) => `${window.location.origin}/auth?mode=signup&code=${encodeURIComponent(code)}`;

  if (allowed === null) return <div className="min-h-dvh bg-background" />;
  if (!allowed) return <div className="min-h-dvh bg-background p-6 text-foreground">Admins only.</div>;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="max-w-4xl mx-auto p-4 space-y-4">
        <button onClick={() => navigate("/coach")} className="flex items-center gap-2 text-xs text-muted-foreground"><ArrowLeft className="w-3.5 h-3.5" /> Back to coach</button>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black">Partners</h1>
          <Button size="sm" onClick={() => setShowNew((v) => !v)}><Plus className="w-4 h-4 mr-1" /> New organization</Button>
        </div>
        <p className="text-sm text-muted-foreground">No organization is ever charged in this version. Billing through Stripe comes next and stays off until you approve it.</p>

        {showNew && (
          <div className="rounded-2xl border border-border bg-card p-4 grid gap-2 sm:grid-cols-2">
            <Input placeholder="Organization name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <select className={sel} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{PARTNER_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</select>
            <Input placeholder="Billing contact name" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
            <Input placeholder="Billing contact email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input placeholder="Price per father / month ($)" inputMode="decimal" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input placeholder="Max sponsored fathers (blank = no max)" inputMode="numeric" value={form.max} onChange={(e) => setForm({ ...form, max: e.target.value })} />
            <Input placeholder="Monthly spending cap $ (blank = none)" inputMode="decimal" value={form.cap} onChange={(e) => setForm({ ...form, cap: e.target.value })} />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.auto} onChange={(e) => setForm({ ...form, auto: e.target.checked })} /> Auto-approve within limits</label>
            <Button className="sm:col-span-2" onClick={createOrg}>Create organization</Button>
          </div>
        )}

        {orgs.length === 0 && !showNew && <p className="text-sm text-muted-foreground">No organizations yet.</p>}

        {orgs.map((o) => {
          const n = activeCounts[o.id] ?? { active: 0, pending: 0 };
          const left = capacityLeft(n.active, o.max_members, o.monthly_spend_cap_cents, o.price_per_member_cents);
          const isOpen = openOrg === o.id;
          return (
            <div key={o.id} className="rounded-2xl border border-border bg-card p-4 space-y-3">
              <button className="w-full text-left" onClick={() => setOpenOrg(isOpen ? null : o.id)}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold">{o.name} <span className="text-xs text-muted-foreground font-normal">· {o.partner_type} · {o.status}</span></p>
                    <p className="text-xs text-muted-foreground">{formatCents(o.price_per_member_cents)}/father · {n.active} active · {n.pending} pending · est. {formatCents(monthlyTotalCents(n.active, o.price_per_member_cents))}/mo · {left == null ? "no limit" : `${left} spots left`}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${o.billing_authorized ? "bg-success/20 text-success" : "bg-muted text-muted-foreground"}`}>{o.billing_authorized ? "Billing authorized" : "Billing not set up"}</span>
                </div>
              </button>

              {isOpen && (
                <div className="space-y-4 border-t border-border pt-3">
                  <OrgSettings org={o} onSave={(p) => updateOrg(o.id, p)} />

                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Codes</p>
                    {codes.filter((c) => c.organization_id === o.id).map((c) => (
                      <div key={c.id} className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="font-mono font-bold">{c.code}</span>
                        <span className="text-xs text-muted-foreground">{CODE_TYPE_LABELS[c.code_type as CodeType] ?? c.code_type} · {c.redemption_count}{c.max_redemptions != null ? `/${c.max_redemptions}` : ""} used{c.expires_at ? ` · expires ${new Date(c.expires_at).toLocaleDateString()}` : ""}{c.is_active ? "" : " · off"}</span>
                        <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(link(c.code)); toast.success("Link copied"); }}><Copy className="w-3.5 h-3.5" /></Button>
                        <Button size="sm" variant="ghost" onClick={async () => { await supabase.from("partner_codes").update({ is_active: !c.is_active }).eq("id", c.id); load(); }}>{c.is_active ? "Turn off" : "Turn on"}</Button>
                      </div>
                    ))}
                    <div className="grid gap-2 sm:grid-cols-5">
                      <Input placeholder="Code (auto)" className="uppercase" value={codeForm.code} onChange={(e) => setCodeForm({ ...codeForm, code: normalizeReferralCode(e.target.value) })} />
                      <select className={sel} value={codeForm.type} onChange={(e) => setCodeForm({ ...codeForm, type: e.target.value as CodeType })}>{CODE_TYPES.map((t) => <option key={t} value={t}>{CODE_TYPE_LABELS[t]}</option>)}</select>
                      <Input type="date" aria-label="Expires" value={codeForm.expires} onChange={(e) => setCodeForm({ ...codeForm, expires: e.target.value })} />
                      <Input placeholder="Max uses" inputMode="numeric" value={codeForm.max} onChange={(e) => setCodeForm({ ...codeForm, max: e.target.value })} />
                      <Button onClick={() => createCode(o)}>Add code</Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Sponsored fathers</p>
                    {spons.length === 0 && <p className="text-sm text-muted-foreground">None yet.</p>}
                    {spons.map((s) => (
                      <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 text-sm border-b border-border/50 pb-2">
                        <div>
                          <p className="font-medium">{s.display_name || s.email} <span className="text-xs text-muted-foreground">· {s.status}{s.had_paid_membership ? " · was paying (cancel personal plan)" : ""}</span></p>
                          <p className="text-xs text-muted-foreground">{s.email} · requested {new Date(s.requested_at).toLocaleDateString()} · {s.code ?? "—"}</p>
                        </div>
                        <div className="flex gap-1">
                          {s.status === "pending" && <><Button size="sm" onClick={() => decide(s.id, "active", o.id)}>Approve</Button><Button size="sm" variant="outline" onClick={() => decide(s.id, "declined", o.id)}>Decline</Button></>}
                          {s.status === "active" && <Button size="sm" variant="outline" onClick={() => decide(s.id, "ended", o.id)}>End</Button>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OrgSettings({ org, onSave }: { org: Org; onSave: (p: Partial<Org>) => void }) {
  const [v, setV] = useState({
    price: (org.price_per_member_cents / 100).toString(), max: org.max_members?.toString() ?? "",
    cap: org.monthly_spend_cap_cents != null ? (org.monthly_spend_cap_cents / 100).toString() : "",
    auto: org.auto_approve, billing: org.billing_authorized, method: org.billing_method, status: org.status,
    contact: org.billing_contact_name ?? "", email: org.billing_contact_email ?? "",
  });
  return (
    <div className="grid gap-2 sm:grid-cols-3 text-sm">
      <label className="space-y-1"><span className="text-xs text-muted-foreground">Price per father ($/mo)</span><Input value={v.price} onChange={(e) => setV({ ...v, price: e.target.value })} /></label>
      <label className="space-y-1"><span className="text-xs text-muted-foreground">Max fathers</span><Input value={v.max} onChange={(e) => setV({ ...v, max: e.target.value })} /></label>
      <label className="space-y-1"><span className="text-xs text-muted-foreground">Spending cap ($/mo)</span><Input value={v.cap} onChange={(e) => setV({ ...v, cap: e.target.value })} /></label>
      <label className="space-y-1"><span className="text-xs text-muted-foreground">Billing contact</span><Input value={v.contact} onChange={(e) => setV({ ...v, contact: e.target.value })} /></label>
      <label className="space-y-1"><span className="text-xs text-muted-foreground">Billing email</span><Input value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} /></label>
      <label className="space-y-1"><span className="text-xs text-muted-foreground">Status</span>
        <select className={sel} value={v.status} onChange={(e) => setV({ ...v, status: e.target.value })}><option value="active">Active</option><option value="paused">Paused</option><option value="disabled">Disabled</option></select></label>
      <label className="space-y-1"><span className="text-xs text-muted-foreground">Billing arrangement</span>
        <select className={sel} value={v.method} onChange={(e) => setV({ ...v, method: e.target.value })}><option value="none">None yet</option><option value="invoice">Approved invoice</option><option value="card">Card (Stripe, coming)</option></select></label>
      <label className="flex items-center gap-2 pt-5"><input type="checkbox" checked={v.billing} onChange={(e) => setV({ ...v, billing: e.target.checked })} /> Billing authorized</label>
      <label className="flex items-center gap-2 pt-5"><input type="checkbox" checked={v.auto} onChange={(e) => setV({ ...v, auto: e.target.checked })} /> Auto-approve</label>
      <Button className="sm:col-span-3" variant="secondary" onClick={() => onSave({
        price_per_member_cents: Math.max(0, Math.round(parseFloat(v.price || "0") * 100)),
        max_members: v.max.trim() ? parseInt(v.max, 10) : null,
        monthly_spend_cap_cents: v.cap.trim() ? Math.round(parseFloat(v.cap) * 100) : null,
        auto_approve: v.auto, billing_authorized: v.billing, billing_method: v.method, status: v.status,
        billing_contact_name: v.contact || null, billing_contact_email: v.email || null,
      })}>Save settings</Button>
    </div>
  );
}

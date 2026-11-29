import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import m2fLogo from "@/assets/m2f-logo.png.asset.json";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clearMemberDevice, isRecognizedMemberDevice, rememberMemberDevice } from "@/lib/memberDevice";
import { normalizeReferralCode } from "@/lib/referrals";
import { normalizeMembershipPlan, savePreferredMembershipPlan } from "@/lib/membershipPlanPreference";

function searchParams_init(): boolean {
  return new URLSearchParams(window.location.search).get("mode") === "signup";
}

function safeNext(raw: string | null): string {
  if (!raw) return "/";
  if (!raw.startsWith("/") || raw.startsWith("//")) return "/";
  return raw;
}

interface InvitationPreview {
  id: string;
  email: string;
  first_name: string | null;
  role: string;
}

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [recognizedDevice, setRecognizedDevice] = useState(isRecognizedMemberDevice);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [signupMode, setSignupMode] = useState(searchParams_init());
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const inviteToken = searchParams.get("invite");
  const requestedPlan = normalizeMembershipPlan(searchParams.get("plan"));
  const [referralCode, setReferralCode] = useState(() => normalizeReferralCode(searchParams.get("ref") ?? searchParams.get("code") ?? ""));
  const [codeInfo, setCodeInfo] = useState<{ valid: boolean; code_type: string | null; organization_name: string | null } | null>(null);

  useEffect(() => {
    const code = normalizeReferralCode(referralCode);
    if (code.length < 3) { setCodeInfo(null); return; }
    const t = setTimeout(async () => {
      const { data } = await supabase.rpc("check_partner_code", { _code: code });
      setCodeInfo(Array.isArray(data) && data[0] ? data[0] : null);
    }, 400);
    return () => clearTimeout(t);
  }, [referralCode]);

  useEffect(() => {
    if (requestedPlan) savePreferredMembershipPlan(requestedPlan);
  }, [requestedPlan]);

  // Invitation state
  const [invitation, setInvitation] = useState<InvitationPreview | null>(null);
  const [invitationError, setInvitationError] = useState<string | null>(null);
  const [checkingInvite, setCheckingInvite] = useState(!!inviteToken);

  useEffect(() => {
    if (!inviteToken) return;
    (async () => {
      const { data, error } = await (supabase as never as {
        rpc: (fn: string, args: Record<string, unknown>) => Promise<{ data: InvitationPreview[] | null; error: unknown }>;
      }).rpc("get_invitation_by_token", { _token: inviteToken });
      const inv = Array.isArray(data) && data.length > 0 ? data[0] : null;
      if (error || !inv) {
        setInvitationError("This invitation link is invalid, already used, or expired.");
      } else {
        setInvitation(inv);
        // Pre-fill as suggestions only — the client can change either field
        setEmail(inv.email);
        setDisplayName(inv.first_name || "");
      }
      setCheckingInvite(false);
    })();
  }, [inviteToken]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setMessage(""); setLoading(true);

    if (forgotMode) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) setError(error.message);
      else setMessage("Check your email for a password reset link.");
      setLoading(false);
      return;
    }

    if (signupMode) {
      const code = normalizeReferralCode(referralCode);
      if (code) {
        const { data: checked } = await supabase.rpc("check_partner_code", { _code: code });
        const valid = Array.isArray(checked) && checked[0]?.valid;
        window.__lovableEvents?.track?.("project.referral_code_entered", { valid: !!valid, from_link: !!searchParams.get("ref") });
        if (!valid) {
          setError("That code isn't valid or has expired. Check it or leave it blank.");
          setLoading(false);
          return;
        }
      }
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
          data: { display_name: displayName || email.split("@")[0], ...(code ? { referral_code: code, partner_code: code } : {}) },
        },
      });
      if (!error && code) window.__lovableEvents?.track?.("project.referral_signup", { confirmed_immediately: !!data.session });
      if (error) setError(error.message);
      else if (data.session) {
        rememberMemberDevice();
        window.location.href = "/";
      }
      else setMessage("Check your email to confirm your account, then sign in to get started.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    else {
      rememberMemberDevice();
      if (!rememberMe) localStorage.setItem("forget-session-flag", "true");
      else localStorage.removeItem("forget-session-flag");
      window.location.href = next;
    }
    setLoading(false);
  };

  const handleAcceptInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invitation) return;
    setError(""); setMessage(""); setLoading(true);

    const signupEmail = email.trim().toLowerCase();
    const { data, error } = await supabase.functions.invoke("accept-invitation", {
      body: {
        token: inviteToken,
        email: signupEmail,
        password,
        display_name: displayName || invitation.first_name || undefined,
      },
    });
    if (error || (data as { error?: string })?.error) {
      setError((data as { error?: string })?.error || error?.message || "Could not create account");
      setLoading(false);
      return;
    }

    // Sign in with the just-created credentials
    const { error: signInErr } = await supabase.auth.signInWithPassword({
      email: signupEmail,
      password,
    });
    if (signInErr) {
      setError("Account created. Please sign in.");
      setLoading(false);
      return;
    }
    rememberMemberDevice();
    window.location.href = "/onboarding";
  };

  if (checkingInvite) {
    return (
      <div className="flex items-center justify-center min-h-dvh bg-background">
        <p className="text-muted-foreground text-sm">Checking invitation…</p>
      </div>
    );
  }

  // Invitation-accept mode
  if (inviteToken) {
    return (
      <div className="flex flex-col min-h-dvh bg-background max-w-md mx-auto px-6 justify-center pt-safe pb-safe">
        <div className="flex flex-col items-center mb-8">
          <img src={m2fLogo.url} alt="M2F" className="w-40 h-40 object-contain mb-2" />
          <p className="text-muted-foreground text-sm mt-1">
            {invitation ? "Create your account to get started" : "Invitation"}
          </p>
        </div>


        {invitationError ? (
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <Lock className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-foreground font-semibold mb-1">Invitation unavailable</p>
            <p className="text-xs text-muted-foreground mb-4">{invitationError}</p>
            <button
              onClick={() => navigate("/auth", { replace: true })}
              className="text-sm text-primary hover:underline"
            >
              Go to sign in
            </button>
          </div>
        ) : invitation ? (
          <form onSubmit={handleAcceptInvite} className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              required
            />

            <input
              type="password"
              placeholder="Create a password (min. 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              required
            />
            {error && <p className="text-destructive text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {loading ? "Creating…" : "Create account"}
            </button>
          </form>
        ) : null}
      </div>
    );
  }

  // Sign-in only mode (public signup disabled)
  return (
    <div className="flex flex-col min-h-dvh bg-background max-w-md mx-auto px-6 justify-center pt-safe pb-safe">
      <div className="flex flex-col items-center mb-8">
        <img src={m2fLogo.url} alt="M2F" className="w-56 h-56 object-contain mb-2" />
        <p className="text-muted-foreground text-sm mt-1">
          {forgotMode ? "Reset your password" : signupMode ? "Create your account" : "Welcome back"}
        </p>
      </div>

      <form onSubmit={handleSignIn} className="space-y-4">
        {signupMode && !forgotMode && (
          <input
            type="text"
            placeholder="Your name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            required
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
          required
        />
        {!forgotMode && (
          <input
            type="password"
            placeholder={signupMode ? "Create a password (min. 8 characters)" : "Password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={signupMode ? 8 : 6}
            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            required
          />
        )}
        {signupMode && !forgotMode && (
          <input
            type="text"
            placeholder="Have a partner or sponsorship code?"
            aria-label="Have a partner or sponsorship code?"
            value={referralCode}
            onChange={(e) => setReferralCode(normalizeReferralCode(e.target.value))}
            autoCapitalize="characters"
            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary uppercase"
          />
        )}
        {signupMode && !forgotMode && codeInfo?.valid && codeInfo.code_type === "sponsored" && (
          <div className="rounded-xl border border-primary/40 bg-primary/10 p-3 text-sm" data-testid="sponsor-preview">
            <p className="font-bold text-foreground">Sponsored by {codeInfo.organization_name}</p>
            <p className="text-muted-foreground mt-1">
              {codeInfo.organization_name} covers your membership while the sponsorship is active. Your cost: <span className="font-bold text-foreground">$0</span>. No card needed.
            </p>
          </div>
        )}
        {signupMode && !forgotMode && codeInfo && !codeInfo.valid && normalizeReferralCode(referralCode).length >= 3 && (
          <p className="text-xs text-destructive">That code isn't valid or has expired.</p>
        )}
        {!forgotMode && !signupMode && (
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked === true)}
              />
              <span className="text-sm text-muted-foreground">Remember me</span>
            </label>
            <button
              type="button"
              onClick={() => { setForgotMode(true); setError(""); setMessage(""); }}
              className="text-xs text-primary hover:underline"
            >
              Forgot password?
            </button>
          </div>
        )}
        {error && <p className="text-destructive text-sm">{error}</p>}
        {message && <p className="text-primary text-sm">{message}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {loading ? "…" : forgotMode ? "Send reset link" : signupMode ? "Create account" : "Sign in"}
        </button>
      </form>

      {forgotMode ? (
        <button
          onClick={() => { setForgotMode(false); setError(""); setMessage(""); }}
          className="mt-6 text-sm text-muted-foreground hover:text-foreground transition-colors text-center"
        >
          Back to sign in
        </button>
      ) : (
        <div className="mt-8 pt-6 border-t border-border">
          <button
            type="button"
            onClick={() => { setSignupMode(!signupMode); setError(""); setMessage(""); }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors text-center w-full"
          >
            {signupMode ? "Already have an account? Sign in" : "New here? Create an account"}
          </button>
        </div>
      )}
      {recognizedDevice && !signupMode && !forgotMode && (
        <Button
          variant="ghost"
          className="mt-4 text-muted-foreground whitespace-normal h-auto"
          onClick={() => {
            if (!clearMemberDevice()) {
              setError("Could not forget this device. Check your browser storage settings.");
              return;
            }
            setRecognizedDevice(false);
            navigate("/", { replace: true });
          }}
        >
          Forget this device
        </Button>
      )}
    </div>
  );
}

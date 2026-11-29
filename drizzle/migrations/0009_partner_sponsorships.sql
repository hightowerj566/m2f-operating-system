CREATE TABLE public.organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  partner_type text NOT NULL DEFAULT 'other',
  billing_contact_name text,
  billing_contact_email text,
  price_per_member_cents integer NOT NULL DEFAULT 2000 CHECK (price_per_member_cents >= 0),
  max_members integer CHECK (max_members IS NULL OR max_members >= 0),
  monthly_spend_cap_cents integer CHECK (monthly_spend_cap_cents IS NULL OR monthly_spend_cap_cents >= 0),
  auto_approve boolean NOT NULL DEFAULT false,
  billing_authorized boolean NOT NULL DEFAULT false,
  billing_method text NOT NULL DEFAULT 'none',
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','paused','disabled')),
  notes text,
  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.organizations TO authenticated;
GRANT ALL ON public.organizations TO service_role;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.organization_members (
  organization_id uuid NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  role text NOT NULL DEFAULT 'admin',
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (organization_id, user_id)
);
CREATE INDEX organization_members_user_idx ON public.organization_members (user_id, organization_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.organization_members TO authenticated;
GRANT ALL ON public.organization_members TO service_role;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.partner_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid REFERENCES public.organizations(id) ON DELETE CASCADE,
  code text NOT NULL,
  code_type text NOT NULL CHECK (code_type IN ('sponsored','referral','affiliate','discount','complimentary','campaign')),
  label text,
  discount_pct smallint CHECK (discount_pct IS NULL OR (discount_pct BETWEEN 1 AND 100)),
  expires_at timestamptz,
  max_redemptions integer CHECK (max_redemptions IS NULL OR max_redemptions >= 0),
  redemption_count integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_by uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX partner_codes_code_uidx ON public.partner_codes (upper(code));
CREATE INDEX partner_codes_org_idx ON public.partner_codes (organization_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.partner_codes TO authenticated;
GRANT ALL ON public.partner_codes TO service_role;
ALTER TABLE public.partner_codes ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.partner_code_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_code_id uuid NOT NULL REFERENCES public.partner_codes(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (partner_code_id, user_id)
);
CREATE INDEX partner_code_redemptions_user_idx ON public.partner_code_redemptions (user_id);
GRANT SELECT ON public.partner_code_redemptions TO authenticated;
GRANT ALL ON public.partner_code_redemptions TO service_role;
ALTER TABLE public.partner_code_redemptions ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.sponsorships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
  user_id uuid NOT NULL,
  partner_code_id uuid REFERENCES public.partner_codes(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','active','declined','ended')),
  price_cents integer NOT NULL,
  had_paid_membership boolean NOT NULL DEFAULT false,
  transfer_consent_at timestamptz,
  requested_at timestamptz NOT NULL DEFAULT now(),
  approved_at timestamptz,
  approved_by uuid,
  ended_at timestamptz,
  end_reason text,
  father_notified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX sponsorships_one_open_per_user ON public.sponsorships (user_id) WHERE status IN ('pending','active');
CREATE INDEX sponsorships_org_status_idx ON public.sponsorships (organization_id, status);
CREATE INDEX sponsorships_code_idx ON public.sponsorships (partner_code_id);
GRANT SELECT ON public.sponsorships TO authenticated;
GRANT ALL ON public.sponsorships TO service_role;
ALTER TABLE public.sponsorships ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.sponsorship_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid,
  sponsorship_id uuid,
  actor_id uuid,
  action text NOT NULL,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX sponsorship_audit_org_idx ON public.sponsorship_audit_log (organization_id, created_at DESC);
GRANT SELECT ON public.sponsorship_audit_log TO authenticated;
GRANT ALL ON public.sponsorship_audit_log TO service_role;
ALTER TABLE public.sponsorship_audit_log ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.user_org_ids()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
$$;
REVOKE EXECUTE ON FUNCTION public.user_org_ids() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.user_org_ids() TO authenticated, service_role;

-- Policies
CREATE POLICY "Admins manage orgs; org admins read own" ON public.organizations FOR SELECT TO authenticated
  USING ((select public.is_admin((select auth.uid()))) OR id IN (select public.user_org_ids()));
CREATE POLICY "Admins insert orgs" ON public.organizations FOR INSERT TO authenticated
  WITH CHECK ((select public.is_admin((select auth.uid()))));
CREATE POLICY "Admins update orgs" ON public.organizations FOR UPDATE TO authenticated
  USING ((select public.is_admin((select auth.uid())))) WITH CHECK ((select public.is_admin((select auth.uid()))));

CREATE POLICY "Admins and self read memberships" ON public.organization_members FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.is_admin((select auth.uid()))));
CREATE POLICY "Admins insert memberships" ON public.organization_members FOR INSERT TO authenticated
  WITH CHECK ((select public.is_admin((select auth.uid()))));
CREATE POLICY "Admins delete memberships" ON public.organization_members FOR DELETE TO authenticated
  USING ((select public.is_admin((select auth.uid()))));

CREATE POLICY "Admins and org admins read codes" ON public.partner_codes FOR SELECT TO authenticated
  USING ((select public.is_admin((select auth.uid()))) OR organization_id IN (select public.user_org_ids()));
CREATE POLICY "Admins insert codes" ON public.partner_codes FOR INSERT TO authenticated
  WITH CHECK ((select public.is_admin((select auth.uid()))));
CREATE POLICY "Admins update codes" ON public.partner_codes FOR UPDATE TO authenticated
  USING ((select public.is_admin((select auth.uid())))) WITH CHECK ((select public.is_admin((select auth.uid()))));

CREATE POLICY "Admins and self read redemptions" ON public.partner_code_redemptions FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.is_admin((select auth.uid()))));

CREATE POLICY "Admins and self read sponsorships" ON public.sponsorships FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) OR (select public.is_admin((select auth.uid()))));

CREATE POLICY "Admins read audit" ON public.sponsorship_audit_log FOR SELECT TO authenticated
  USING ((select public.is_admin((select auth.uid()))));

-- Price/limit change audit
CREATE OR REPLACE FUNCTION public.audit_organization_change()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  NEW.updated_at := now();
  IF NEW.price_per_member_cents IS DISTINCT FROM OLD.price_per_member_cents
     OR NEW.max_members IS DISTINCT FROM OLD.max_members
     OR NEW.monthly_spend_cap_cents IS DISTINCT FROM OLD.monthly_spend_cap_cents
     OR NEW.status IS DISTINCT FROM OLD.status
     OR NEW.billing_authorized IS DISTINCT FROM OLD.billing_authorized
     OR NEW.auto_approve IS DISTINCT FROM OLD.auto_approve THEN
    INSERT INTO public.sponsorship_audit_log (organization_id, actor_id, action, details)
    VALUES (NEW.id, auth.uid(), 'organization_updated', jsonb_build_object(
      'price_from', OLD.price_per_member_cents, 'price_to', NEW.price_per_member_cents,
      'max_from', OLD.max_members, 'max_to', NEW.max_members,
      'cap_from', OLD.monthly_spend_cap_cents, 'cap_to', NEW.monthly_spend_cap_cents,
      'status_from', OLD.status, 'status_to', NEW.status,
      'billing_from', OLD.billing_authorized, 'billing_to', NEW.billing_authorized,
      'auto_from', OLD.auto_approve, 'auto_to', NEW.auto_approve));
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER trg_org_audit BEFORE UPDATE ON public.organizations FOR EACH ROW EXECUTE FUNCTION public.audit_organization_change();

CREATE OR REPLACE FUNCTION public.audit_organization_insert()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.sponsorship_audit_log (organization_id, actor_id, action, details)
  VALUES (NEW.id, auth.uid(), 'organization_created', jsonb_build_object('name', NEW.name, 'price', NEW.price_per_member_cents));
  RETURN NEW;
END $$;
CREATE TRIGGER trg_org_audit_insert AFTER INSERT ON public.organizations FOR EACH ROW EXECUTE FUNCTION public.audit_organization_insert();

-- Capacity check (caller must hold lock on the org row)
CREATE OR REPLACE FUNCTION public.org_has_capacity(_org_id uuid, _exclude uuid DEFAULT NULL)
RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE o record; n int;
BEGIN
  SELECT * INTO o FROM public.organizations WHERE id = _org_id;
  SELECT count(*) INTO n FROM public.sponsorships
   WHERE organization_id = _org_id AND status = 'active' AND (_exclude IS NULL OR id <> _exclude);
  IF o.max_members IS NOT NULL AND n + 1 > o.max_members THEN RETURN false; END IF;
  IF o.monthly_spend_cap_cents IS NOT NULL AND (n + 1) * o.price_per_member_cents > o.monthly_spend_cap_cents THEN RETURN false; END IF;
  RETURN true;
END $$;
REVOKE EXECUTE ON FUNCTION public.org_has_capacity(uuid, uuid) FROM public, anon, authenticated;

CREATE OR REPLACE FUNCTION public.has_active_sponsorship(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.sponsorships s JOIN public.organizations o ON o.id = s.organization_id
     WHERE s.user_id = _user_id AND s.status = 'active' AND o.status = 'active')
$$;
REVOKE EXECUTE ON FUNCTION public.has_active_sponsorship(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_active_sponsorship(uuid) TO authenticated, service_role;

-- Public check (no capacity or price data beyond father's own cost)
CREATE OR REPLACE FUNCTION public.check_partner_code(_code text)
RETURNS TABLE(valid boolean, code_type text, organization_name text, member_cost_cents integer, discount_pct smallint)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
DECLARE c record;
BEGIN
  SELECT pc.*, o.name AS org_name, o.status AS org_status INTO c
    FROM public.partner_codes pc LEFT JOIN public.organizations o ON o.id = pc.organization_id
   WHERE upper(pc.code) = upper(trim(_code));
  IF FOUND THEN
    IF NOT c.is_active OR (c.expires_at IS NOT NULL AND c.expires_at <= now())
       OR (c.max_redemptions IS NOT NULL AND c.redemption_count >= c.max_redemptions)
       OR (c.organization_id IS NOT NULL AND c.org_status <> 'active') THEN
      RETURN QUERY SELECT false, NULL::text, NULL::text, NULL::int, NULL::smallint; RETURN;
    END IF;
    RETURN QUERY SELECT true, c.code_type, c.org_name,
      CASE WHEN c.code_type IN ('sponsored','complimentary') THEN 0 ELSE NULL END, c.discount_pct;
    RETURN;
  END IF;
  IF public.validate_referral_code(_code) THEN
    RETURN QUERY SELECT true, 'referral'::text, NULL::text, NULL::int, NULL::smallint; RETURN;
  END IF;
  RETURN QUERY SELECT false, NULL::text, NULL::text, NULL::int, NULL::smallint;
END $$;
GRANT EXECUTE ON FUNCTION public.check_partner_code(text) TO anon, authenticated;

-- Core redemption (internal)
CREATE OR REPLACE FUNCTION public.redeem_partner_code_internal(_user_id uuid, _code text, _consent boolean DEFAULT false)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c record; o record; v_status text; v_sid uuid; v_paid boolean;
BEGIN
  SELECT * INTO c FROM public.partner_codes WHERE upper(code) = upper(trim(_code)) FOR UPDATE;
  IF NOT FOUND THEN RETURN 'invalid'; END IF;
  IF NOT c.is_active OR (c.expires_at IS NOT NULL AND c.expires_at <= now())
     OR (c.max_redemptions IS NOT NULL AND c.redemption_count >= c.max_redemptions) THEN
    RETURN 'invalid';
  END IF;
  IF EXISTS (SELECT 1 FROM public.partner_code_redemptions WHERE partner_code_id = c.id AND user_id = _user_id) THEN
    RETURN 'already_redeemed';
  END IF;

  IF c.code_type = 'sponsored' THEN
    IF c.organization_id IS NULL THEN RETURN 'invalid'; END IF;
    SELECT * INTO o FROM public.organizations WHERE id = c.organization_id FOR UPDATE;
    IF o.status <> 'active' THEN RETURN 'invalid'; END IF;
    IF EXISTS (SELECT 1 FROM public.sponsorships WHERE user_id = _user_id AND status IN ('pending','active')) THEN
      RETURN 'already_sponsored';
    END IF;
    v_paid := public.has_active_subscription(_user_id);
    IF v_paid AND NOT _consent THEN RETURN 'needs_consent'; END IF;
    IF o.auto_approve AND o.billing_authorized AND public.org_has_capacity(o.id) THEN
      v_status := 'active';
    ELSE
      v_status := 'pending';
    END IF;
    INSERT INTO public.sponsorships (organization_id, user_id, partner_code_id, status, price_cents,
      had_paid_membership, transfer_consent_at, approved_at)
    VALUES (o.id, _user_id, c.id, v_status, o.price_per_member_cents, v_paid,
      CASE WHEN _consent THEN now() END, CASE WHEN v_status = 'active' THEN now() END)
    RETURNING id INTO v_sid;
    INSERT INTO public.sponsorship_audit_log (organization_id, sponsorship_id, actor_id, action, details)
    VALUES (o.id, v_sid, _user_id, CASE WHEN v_status='active' THEN 'sponsorship_auto_approved' ELSE 'sponsorship_requested' END,
      jsonb_build_object('code', c.code, 'price', o.price_per_member_cents, 'had_paid_membership', v_paid));
  END IF;

  INSERT INTO public.partner_code_redemptions (partner_code_id, user_id) VALUES (c.id, _user_id);
  UPDATE public.partner_codes SET redemption_count = redemption_count + 1 WHERE id = c.id;
  RETURN COALESCE(v_status, 'redeemed');
END $$;
REVOKE EXECUTE ON FUNCTION public.redeem_partner_code_internal(uuid, text, boolean) FROM public, anon, authenticated;

-- Signed-in members claiming a code later
CREATE OR REPLACE FUNCTION public.claim_partner_code(_code text, _consent boolean DEFAULT false)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'not authenticated'; END IF;
  RETURN public.redeem_partner_code_internal(auth.uid(), _code, _consent);
END $$;
REVOKE EXECUTE ON FUNCTION public.claim_partner_code(text, boolean) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.claim_partner_code(text, boolean) TO authenticated;

-- Admin decisions
CREATE OR REPLACE FUNCTION public.admin_set_sponsorship_status(_id uuid, _status text, _reason text DEFAULT NULL)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE s record; o record;
BEGIN
  IF NOT public.is_admin(auth.uid()) THEN RAISE EXCEPTION 'not authorized'; END IF;
  IF _status NOT IN ('active','declined','ended') THEN RAISE EXCEPTION 'invalid status'; END IF;
  SELECT * INTO s FROM public.sponsorships WHERE id = _id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'not found'; END IF;
  SELECT * INTO o FROM public.organizations WHERE id = s.organization_id FOR UPDATE;
  IF _status = 'active' THEN
    IF s.status <> 'pending' THEN RETURN 'not_pending'; END IF;
    IF o.status <> 'active' THEN RETURN 'org_inactive'; END IF;
    IF NOT o.billing_authorized THEN RETURN 'billing_not_authorized'; END IF;
    IF NOT public.org_has_capacity(o.id, s.id) THEN RETURN 'over_limit'; END IF;
    UPDATE public.sponsorships SET status='active', approved_at=now(), approved_by=auth.uid(),
      price_cents=o.price_per_member_cents, updated_at=now() WHERE id=_id;
  ELSIF _status = 'declined' THEN
    IF s.status <> 'pending' THEN RETURN 'not_pending'; END IF;
    UPDATE public.sponsorships SET status='declined', end_reason=_reason, ended_at=now(), updated_at=now() WHERE id=_id;
  ELSE
    IF s.status <> 'active' THEN RETURN 'not_active'; END IF;
    UPDATE public.sponsorships SET status='ended', end_reason=_reason, ended_at=now(), updated_at=now() WHERE id=_id;
  END IF;
  INSERT INTO public.sponsorship_audit_log (organization_id, sponsorship_id, actor_id, action, details)
  VALUES (o.id, _id, auth.uid(), 'sponsorship_' || _status, jsonb_build_object('reason', _reason));
  RETURN 'ok';
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_set_sponsorship_status(uuid, text, text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.admin_set_sponsorship_status(uuid, text, text) TO authenticated;

-- Admin list with names (no sensitive data)
CREATE OR REPLACE FUNCTION public.admin_list_sponsorships(_org_id uuid)
RETURNS TABLE(id uuid, user_id uuid, display_name text, email text, status text, price_cents integer,
  had_paid_membership boolean, requested_at timestamptz, approved_at timestamptz, ended_at timestamptz, end_reason text, code text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT s.id, s.user_id, p.display_name, u.email::text, s.status, s.price_cents, s.had_paid_membership,
         s.requested_at, s.approved_at, s.ended_at, s.end_reason, pc.code
    FROM public.sponsorships s
    LEFT JOIN public.profiles p ON p.user_id = s.user_id
    LEFT JOIN auth.users u ON u.id = s.user_id
    LEFT JOIN public.partner_codes pc ON pc.id = s.partner_code_id
   WHERE s.organization_id = _org_id AND public.is_admin(auth.uid())
   ORDER BY s.requested_at DESC
$$;
REVOKE EXECUTE ON FUNCTION public.admin_list_sponsorships(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_sponsorships(uuid) TO authenticated;

-- Signup hook: partner codes in addition to existing referral codes
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE v_code_id uuid; v_code text;
BEGIN
  INSERT INTO public.profiles (user_id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email))
  ON CONFLICT (user_id) DO NOTHING;

  IF NOT EXISTS (SELECT 1 FROM public.program_assignments WHERE user_id = NEW.id AND is_active) THEN
    INSERT INTO public.program_assignments (user_id, program_id, assigned_by, current_day, is_active, status, scheduled_start_date)
    VALUES (NEW.id, 'd7a417b5-bdb6-4c2c-a91a-be89b278b2ca', 'bd99286f-3d70-4c19-81c5-bbf94a040c9a', 1, true, 'active', CURRENT_DATE);
  END IF;

  v_code := COALESCE(trim(NEW.raw_user_meta_data->>'partner_code'), trim(NEW.raw_user_meta_data->>'referral_code'), '');
  IF v_code <> '' THEN
    BEGIN
      IF EXISTS (SELECT 1 FROM public.partner_codes WHERE upper(code) = upper(v_code)) THEN
        PERFORM public.redeem_partner_code_internal(NEW.id, v_code, false);
      ELSE
        SELECT id INTO v_code_id FROM public.referral_codes WHERE upper(code) = upper(v_code) AND is_active;
        IF v_code_id IS NOT NULL THEN
          INSERT INTO public.referrals (code_id, referred_user_id) VALUES (v_code_id, NEW.id)
          ON CONFLICT (referred_user_id) DO NOTHING;
        END IF;
      END IF;
    EXCEPTION WHEN OTHERS THEN NULL;
    END;
  END IF;
  RETURN NEW;
END;
$function$;
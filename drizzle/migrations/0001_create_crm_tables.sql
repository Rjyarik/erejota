CREATE OR REPLACE FUNCTION public.is_crm_user()
RETURNS boolean LANGUAGE sql STABLE SET search_path = public AS $$
  SELECT lower(coalesce(auth.jwt() ->> 'email', '')) IN ('rjyarik@gmail.com', 'rauryuco@gmail.com')
$$;

CREATE TABLE public.crm_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project text NOT NULL CHECK (project IN ('erejota','rauyryu')),
  company text NOT NULL,
  city text, niche text,
  priority text CHECK (priority IN ('high','mid','low')),
  website text, instagram text, linkedin text, source text, hook text,
  created_at timestamptz DEFAULT now()
);
CREATE TABLE public.crm_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES public.crm_accounts(id) ON DELETE CASCADE,
  person text, role text, email text, phone text, handle text, channel_url text,
  created_at timestamptz DEFAULT now()
);
CREATE TABLE public.crm_touches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES public.crm_accounts(id) ON DELETE CASCADE,
  contact_id uuid REFERENCES public.crm_contacts(id) ON DELETE SET NULL,
  project text NOT NULL CHECK (project IN ('erejota','rauyryu')),
  channel text,
  step int NOT NULL DEFAULT 1,
  status text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','sent','reminded','yes','question','no','silent')),
  text text, reminder_text text, note text,
  contacted_at date, reminded_at date, answered_at date, answer text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
CREATE TABLE public.crm_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid REFERENCES public.crm_accounts(id) ON DELETE SET NULL,
  touch_id uuid REFERENCES public.crm_touches(id) ON DELETE SET NULL,
  kind text,
  url text NOT NULL,
  created_at timestamptz DEFAULT now()
);
CREATE TABLE public.crm_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES public.crm_accounts(id) ON DELETE CASCADE,
  body text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX ON public.crm_contacts(account_id);
CREATE INDEX ON public.crm_touches(project, status);
CREATE INDEX ON public.crm_notes(account_id);

CREATE OR REPLACE FUNCTION public.crm_touch_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;
CREATE TRIGGER crm_touches_updated_at BEFORE UPDATE ON public.crm_touches
FOR EACH ROW EXECUTE FUNCTION public.crm_touch_updated_at();

GRANT SELECT, INSERT, UPDATE, DELETE ON public.crm_accounts, public.crm_contacts, public.crm_touches, public.crm_assets, public.crm_notes TO authenticated;
GRANT ALL ON public.crm_accounts, public.crm_contacts, public.crm_touches, public.crm_assets, public.crm_notes TO service_role;

ALTER TABLE public.crm_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_touches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crm_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "crm team full access" ON public.crm_accounts FOR ALL TO authenticated USING (public.is_crm_user()) WITH CHECK (public.is_crm_user());
CREATE POLICY "crm team full access" ON public.crm_contacts FOR ALL TO authenticated USING (public.is_crm_user()) WITH CHECK (public.is_crm_user());
CREATE POLICY "crm team full access" ON public.crm_touches FOR ALL TO authenticated USING (public.is_crm_user()) WITH CHECK (public.is_crm_user());
CREATE POLICY "crm team full access" ON public.crm_assets FOR ALL TO authenticated USING (public.is_crm_user()) WITH CHECK (public.is_crm_user());
CREATE POLICY "crm team full access" ON public.crm_notes FOR ALL TO authenticated USING (public.is_crm_user()) WITH CHECK (public.is_crm_user());
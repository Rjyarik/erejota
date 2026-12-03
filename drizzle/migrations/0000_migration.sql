CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  brand text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  website text,
  first_product text NOT NULL,
  plan_interest text NOT NULL CHECK (plan_interest IN ('start','monthly','undecided')),
  preselected_plan text,
  brief text NOT NULL,
  language text NOT NULL CHECK (language IN ('es','en')),
  age_restricted boolean NOT NULL DEFAULT false,
  source text NOT NULL CHECK (source IN ('chat','form')),
  transcript jsonb,
  consent_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','won','lost')),
  proposal_draft text,
  notified_at timestamptz,
  utm jsonb
);
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.rate_limits (
  ip_hash text NOT NULL,
  bucket text NOT NULL,
  window_start timestamptz NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (ip_hash, bucket, window_start)
);
GRANT ALL ON public.rate_limits TO service_role;
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

-- Atomic check-and-increment of the chat limits (service role only).
CREATE OR REPLACE FUNCTION public.chat_rate_hit(_ip_hash text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  w10 timestamptz := to_timestamp(floor(extract(epoch FROM now()) / 600) * 600);
  d1 timestamptz := date_trunc('day', now());
  c10 int; cd int;
BEGIN
  INSERT INTO rate_limits(ip_hash, bucket, window_start, count) VALUES (_ip_hash, '10m', w10, 1)
    ON CONFLICT (ip_hash, bucket, window_start) DO UPDATE SET count = rate_limits.count + 1
    RETURNING count INTO c10;
  INSERT INTO rate_limits(ip_hash, bucket, window_start, count) VALUES (_ip_hash, 'day', d1, 1)
    ON CONFLICT (ip_hash, bucket, window_start) DO UPDATE SET count = rate_limits.count + 1
    RETURNING count INTO cd;
  DELETE FROM rate_limits WHERE window_start < now() - interval '2 days';
  RETURN c10 <= 20 AND cd <= 60;
END;
$$;
REVOKE ALL ON FUNCTION public.chat_rate_hit(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chat_rate_hit(text) TO service_role;
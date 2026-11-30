CREATE TABLE public.user_identity_map (
  source_user_id uuid PRIMARY KEY,
  cloud_user_id uuid NOT NULL UNIQUE,
  verified_email text NOT NULL,
  mapped_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.user_identity_map TO service_role;
ALTER TABLE public.user_identity_map ENABLE ROW LEVEL SECURITY;
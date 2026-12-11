ALTER TABLE public.leads
  ADD COLUMN IF NOT EXISTS solutions text[],
  ADD COLUMN IF NOT EXISTS objective text,
  ADD COLUMN IF NOT EXISTS investment text,
  ADD COLUMN IF NOT EXISTS role text,
  ADD COLUMN IF NOT EXISTS website text,
  ADD COLUMN IF NOT EXISTS source text,
  ADD COLUMN IF NOT EXISTS consent_at timestamptz;
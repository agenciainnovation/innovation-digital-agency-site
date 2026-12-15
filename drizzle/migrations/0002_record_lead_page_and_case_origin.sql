ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS source_page text, ADD COLUMN IF NOT EXISTS case_origin text;
ALTER TABLE public.leads ADD CONSTRAINT leads_source_page_length CHECK (source_page IS NULL OR length(source_page) <= 255), ADD CONSTRAINT leads_case_origin_length CHECK (case_origin IS NULL OR length(case_origin) <= 120);
CREATE INDEX IF NOT EXISTS leads_case_origin_idx ON public.leads (case_origin) WHERE case_origin IS NOT NULL;
COMMENT ON COLUMN public.leads.case_origin IS 'Published project slug that initiated the commercial conversation; not a verified attribution claim.';
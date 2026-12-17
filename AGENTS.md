# AGENTS.md

## Architecture rules

- All editable site content (stats, services, testimonials, contacts, socials, CNPJ, feature flags `showLogos`/`showCases`/`showTeam`) is centralized in `src/data/siteData.ts`. Components must import from there — never hardcode numbers or contact info, so each value stays consistent across sections.
- Form submissions (contact + newsletter) insert directly into Lovable Cloud tables `leads` and `newsletter_subscribers` from the browser with the anon key; RLS allows anon INSERT only. Honeypot field + zod validation on the client.
- Analytics (GA4 `G-NS21VWCHNF`, optional Meta Pixel) load only after cookie consent via `src/lib/tracking.ts` — do not add static tracker scripts to `index.html`; use `trackEvent()` for events.
- Sections hidden behind flags in siteData.ts (logos, cases, team) must stay built but render nothing until real content exists — never ship placeholder/fake content.

- Public pages share SiteLayout and use PageMeta; lazy-load secondary routes to keep the initial experience light. Why: navigation, consent and route metadata remain consistent without blocking the homepage.
- Commercial briefing writes additive structured fields to the existing leads table; success and analytics conversions follow confirmed inserts only. Why: existing leads stay intact and commercial submissions are not simulated.
- Business Scan is deterministic and local, using seven equally weighted dimensions and 0/1/2 answers normalized to 0–100; never gate results on personal data. Why: scoring stays transparent and works without third-party credentials.
- Insights editorial content is source-managed and exposed through siteData; no client-side admin or fake CMS. Why: publishing changes requires protected access rather than insecure browser permissions.
- Only authorized published project records are reachable through case routes or listed in navigation; missing cases return the noindex not-found view. Why: unverified drafts must not be presented as public work.

- Commercial access uses verified Auth users and protected user_roles; RLS guards leads, statuses, history and recipients, never client email comparisons. Why: public forms must not expose commercial data.
- Case source files are exposed through siteData and publication helpers; public result blocks require source, period and comparison-base validation. Why: editorial drafts and supplied claims are not independent evidence.

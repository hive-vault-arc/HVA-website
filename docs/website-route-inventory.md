# H.V.A website route inventory

Use this inventory with [SEO-01](sprints/in-code/seo-01-routing-and-indexing.md). The export snapshot is from `a63207f` on December 1, 2026. The established branch comparison is company `origin/main` at `304f39c`. Confirm the public URL and indexing evidence before approving a production redirect or canonical change.

## Current export and main counterparts

The [export sitemap](../public/sitemap.xml) has 14 English entries and nine French entries. The [Next rewrite](../next.config.js) sends `/fr`, `/fr.html` and every `/fr/*` request to the [French noindex page](../app/french-coming-soon/page.js). All French export entries below have this served state. The sitemap has zero Spanish or Arabic routes.

| Page | English canonical in the export | French export URL served as placeholder | Company main EN / FR counterparts |
| --- | --- | --- | --- |
| Home | `/` | `/fr` | `/` and `/fr` |
| About | `/about-us` | `/fr/about-us` | `/aboutus` and `/fr/qui-sommes-nous` |
| Contact | `/contacts` | `/fr/contacts` | `/contact` and `/fr/contact` |
| Case studies | `/cases` | `/fr/cases` | `/case-studies` and `/fr/etudes-de-cas` |
| Blog / insights copy | `/blog` | `/fr/blog` | `/blog` and `/fr/blog`, plus a distinct `/insights` hub and `/fr/publications` |
| Careers | `/career` | `/fr/career` | No matching route identified in the main route manifest |
| Privacy | `/policy` | `/fr/policy` | `/privacy-policy` and `/fr/politique-de-confidentialite` |
| Legal | `/legal` | `/fr/legal` | `/mentions-legales` and `/fr/mentions-legales` |
| Website information | `/terms` | `/fr/terms` | Review this page independently with the owner of legal copy |
| Five case details | `/cases/<slug>` | French case detail pages are absent from the export | `/case-studies/<slug>` and `/fr/etudes-de-cas/<slug>` route patterns. Verify the published documents and their slugs individually. |

In this export, `/index.html` and other static `.html` links can expose the same content as their clean paths. `/case-studies`, `/case-studies/<slug>`, `/privacy-policy` and `/mentions-legales` are rewrites to exported files. Include both the aliases and any links that still point to `.html` when building the redirect map. Current canonical tags name the clean export path, including `/cases`, `/contacts`, `/policy` and `/legal`.

Company `main` already defines Spanish and Arabic counterparts. Include `/es`, `/ar`, `/es/quienes-somos`, `/ar/من-نحن`, `/es/contacto`, `/ar/تواصل-معنا`, `/es/casos-de-estudio` and `/ar/دراسات-الحالة` in the migration review. Check the Spanish and Arabic detail slugs against their own published Sanity records. [Company routing at 304f39c](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/i18n/routing.ts)

## Five case-study records

The canonical export URL is `/cases/<slug>`. The [JSON source](../content/case-studies.json) feeds the [case renderer](../scripts/render_case_studies.cjs), listings, and the five rewritten `/case-studies/<slug>` aliases. If a case changes URL, map the specific old slug to its approved successor.

| Project | Export slug | Claim to preserve in translations |
| --- | --- | --- |
| ImmoWorld CRM | `top-tier-crm-transformation-program-real-estate-operations` | Live rollout since May 2025. Attribute published percentages to their documented basis. |
| Premium Advice & Training × KeepZen | `premium-advice-training-keepzen-digital-academy` | Delivered academy. Operational metrics await client confirmation. |
| Tarik Rami Immobilier | `tarik-rami-immobilier` | Delivered and in active use. Interface values are illustrative. |
| Healthcare AI receptionist CRM | `healthcare-ai-receptionist-crm` | Administrative concept demonstration using synthetic data. |
| Multilingual WhatsApp workflow | `multilingual-whatsapp-ai-agent` | Illustrative workflow reconstruction. |

## Pages that need a migration decision

- **ARC and capabilities.** The export has home and About content. Company `main` has `/arc`, `/capabilities`, capability details and `/industries`. Decide how to carry these URLs forward and where the approved AI Agents, CRM & Operational Systems, Custom Software, Real Estate & Construction and Pricing Approach scope will live.
- **Editorial.** The export generates a static `/blog` page. Company `main` has `/insights`, individual blog posts, news, perspectives and research reports. Map established articles to corresponding approved content and keep the distinction between a blog index and the broader Insights hub.
- **Local services.** Review `/ai-agents-tangier`, `/ai-agents-morocco`, `/it-consulting-tangier`, `/custom-software-morocco` and `/digital-services-tangier` against `main`. Its French counterparts are `/fr/agents-ia-tanger`, `/fr/agents-ia-maroc`, `/fr/conseil-informatique-tanger`, `/fr/logiciels-sur-mesure-maroc` and `/fr/services-digitaux-tanger`. KV also records `/services-digitaux-tanger` and `/whoweare/abouthva` as historical lookups. Verify their current status before recording a mapping.
- **Other legacy URLs.** Compare the main manifest, existing inbound links and [the KV indexing record](audit-and-measurement.md#search-console-history). Include portfolio and founder pages where the evidence shows a live or indexed URL. Select an equivalent destination for each moved page and record the decision for retired URLs.

## Approval fields and release order

1. For each page and locale, fill in the inventory fields in the [technical SEO guide](technical-seo.md#route-inventory-and-locales). Record `en`, `fr`, `es` and `ar` individually, including the served URL, canonical decision, content review, publish/index state and the old path's intended response.
2. While the French hold is active, exclude all nine French placeholder URLs from the production sitemap and French alternates. When an individual translation is approved, serve its translated content first, then add its final self-canonical URL and reciprocal alternates. Apply the same rule to Spanish and Arabic when they have routes.
3. Connect the approved route state to [metadata generation](../scripts/configure_site_metadata.cjs), navigation and [export validation](../scripts/verify_export.cjs). In the approved candidate build check `/fr`, `/fr.html`, `/fr/about-us`, an unknown French path, `/case-studies` and a case-detail alias. Record the actual status, page content, canonical and indexability before sign-off.

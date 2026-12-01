# SEO-02 · Four-language content and search intent

**Owner** Khalid for copy, page purpose, locale and metadata. Oubaye reviews rendering, nav, contact states and RTL layout. **Inputs** [SEO-01](seo-01-routing-and-indexing.md) supplies the route decisions and [OPS-01](../outside-code/ops-01-editorial-and-sanity.md) supplies reviewed page roles and copy. **Handoff** AEO-01 and AEO-02 receive stable page keys, primary questions and released locale states. SEO-03 receives the released template matrix.

## Objective and baseline

Every approved page serves a useful search intent in a fully reviewed locale. English uses the existing root, while French, Spanish and Arabic use the agreed prefixes and paths. The export's French files, its served placeholder, and company `main`'s four-locale implementation have different states. Read [the route inventory](../../website-route-inventory.md#current-export-and-main-counterparts) before using a translation or slug.

## Work

### SEO-02.1 · Assign search intent and preserve useful page roles

- [ ] Bring forward the September intent map and reviewed buyer questions. Match available Search Console queries and manual search observations to one distinct page key for each locale and market. Record query, language, country, observed URL, intent, source date, page role, evidence and conversion action. Keep a hypothesis label when buyer demand is unknown.
- [ ] Review Home, About, Contact, ARC, AI Agents, CRM and Operational Systems, Custom Software, Real Estate and Construction, Pricing Approach, cases and Insights. Compare `/blog`, Insights, capability details, local service pages and prospective new pages before assigning a route. Record keep, update, merge or hold in the manifest.
- [ ] Keep both Tangier and Morocco AI-agent pages only while they serve demonstrably different needs. Keep the capability index as a chooser, capability details as evaluation pages, ARC as delivery method, and research reports as evidence with a method. Use the September page-role decisions to avoid duplicated titles, openings and local doorway pages.

### SEO-02.2 · Write and wire four explicit locale records

- [ ] For each page key create one record per `en`, `fr`, `es` and `ar` with path, title, description, H1, answer, body, scoped offer, labels, form text, alt text, proof links, contact action, reviewer, approval date and publish/index state. Mark held variants explicitly. Use the company locale and translation-group flow where portable.
- [ ] Use [H.V.A page briefs](../../content-and-ai-discovery.md#hva-page-briefs). Lead commercial pages with service scope, fit and exclusions, geographic availability, process, proof and next action. Use ImmoWorld or Tarik Rami for delivered real-estate work, the academy for custom delivery, and clear demo labels for Healthcare and multilingual WhatsApp. Pricing Approach explains engagement and paid support with approved commercial terms.
- [ ] Wire reviewed copy in the shared navigation and the [launch page renderer](../../../scripts/render_launch_pages.cjs), [case renderer](../../../scripts/render_case_studies.cjs) or the approved replacement templates. Keep metadata, legal links and contact states localized. Request native review for French, Spanish and Arabic and legal or factual approval through OPS-01. Apply the documented strategic cohort and independent editorial release rules.

### SEO-02.3 · Publish localized metadata and internal links

- [ ] Give each released page one descriptive title, H1, localized description and self-canonical. Generate absolute, reciprocal and self-inclusive `hreflang` from released counterparts. Use the approved `x-default` only within the eligible group. Align the switcher, XML sitemap and Open Graph with the same state.
- [ ] Replace broad French placeholder routes as each approved path becomes eligible under the cohort rules. An unapproved variant remains out of public locale navigation, alternates and sitemap. Keep fallback UI explicit. A fallback English body cannot serve as the published Arabic, Spanish or French equivalent.
- [ ] Link Home and the relevant capabilities or industry pages to service and case detail pages. Link relevant proof and Insights back to the service, with descriptive same-language anchors and a real Contact path. Apply the September publishing check of three contextual incoming links to priority commercial pages where the approved sections support it.

### SEO-02.4 · Test the switcher, RTL and contact states

- [ ] Set document `lang` and Arabic `dir="rtl"`. Use logical layout properties in affected H.V.A components. Test real Arabic glyphs, mixed Latin and Arabic labels, phone numbers, links, controls, caret and focus order. Give Oubaye long EN/FR/ES/AR samples and confirm views at mobile width, desktop width and browser zoom.
- [ ] On Home, one commercial page, one case, one Insights detail and Contact, verify direct navigation, language switching, browser back, deep links, titles and accessible names. Check keyboard access to the switcher and form controls. Cover missing variants, loading where CMS content is fetched, and form invalid/error or draft-ready messaging. The current Contact flow opens an email draft.
- [ ] Run the candidate build, export and served route checks listed in [SEO-01](seo-01-routing-and-indexing.md#work). Add locale assertions to that candidate evidence. Capture screenshots of representative mobile and Arabic states and the raw locale metadata for each fixture.

## Exit checks

- [ ] Every in-scope page has four explicit outcomes with reviewer, status and next action. Each released page has complete reviewed title, description, H1, body, alt text, controls, claims and next action.
- [ ] Each priority intent has one approved canonical page per released locale. Overlapping or retired routes have the documented disposition and appropriate destination where one exists.
- [ ] Canonical, alternate cluster, sitemap, switcher and actual served content agree. Fixtures include a held sibling, independently eligible editorial entry and the first published Arabic route when available.
- [ ] Mobile, keyboard and RTL evidence covers the switcher, primary CTA, labels, bidirectional text, zoom and contact state. Record failures with the template and owner.
- [ ] Share the page-key/intents table, release matrix and native-review evidence with OPS-01. Give AEO-02 the stable locale and content contract and record any Sanity-backed approval blocks.

## Web research and sources

Official guidance checked on December 1, 2026. Record date, tool, query, actual URL, language and market for any live observation.

| Look up | What to record for H.V.A | Official source |
| --- | --- | --- |
| Actual buyer search results in Tangier and Morocco | Try buyer queries such as `agents IA Tanger`, `AI agents Morocco`, `software a medida Marruecos` and `برمجيات مخصصة في المغرب`. Compare intent and observed page type with the September map. A result snapshot is market evidence for review. | [Search Console performance](https://support.google.com/webmasters/answer/7576553) · [Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| Distinct language pages, reciprocal alternates and held locales | Decide which source path and approved equivalents belong in one cluster. Test return tags, `x-default` and language-specific copy. | [Localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) · [International site guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) |
| Title generation, snippets and duplicate local intent | Compare visible heading, title and descriptions. Decide whether local pages contain unique buyer value or need consolidation. | [Title links](https://developers.google.com/search/docs/appearance/title-link) · [Snippets](https://developers.google.com/search/docs/appearance/snippet) · [Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies) |
| Arabic direction and mixed-script text | Save an RTL fixture with locale name, a business phone number, a Latin brand and a localized CTA. Record the intended document direction and control behavior. | [W3C structural RTL markup](https://www.w3.org/International/questions/qa-html-dir) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |

For queries with local intent, compare organic pages and local-profile results separately. Ask GEO-03 to confirm the company profile and locality before reusing any business-listing information in copy. [Google Business Profile local ranking](https://support.google.com/business/answer/7091)

## Local sources and original sprint

- **KV** `Company/Defaults/Online Presence and Proof Policy.md` founder-approved website scope. `Company/Presence/Online Presence and Insights.md` sections Agreed Website Pages, AI Search and Service Discovery, and Brand and Content Consistency. `Knowledge/Engineering/Web Dev & SEO.md` sections AI Search for Service Businesses and Crawlability and Rendering.
- **This branch** [Approved page scope](../../online-presence-strategy.md#website-architecture), [page briefs](../../content-and-ai-discovery.md#hva-page-briefs), [route inventory](../../website-route-inventory.md), [editorial handoff](../outside-code/ops-01-editorial-and-sanity.md), and [reviewed case inputs](../../../content/case-studies.json).
- **Company baseline at `304f39c`** [Original SEO-02](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/sprints/seo-aeo-geo-2026/seo-02-intent-architecture-multilingual-content.md), [intent map](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/intent-map.csv), [page-role decisions](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/page-role-decisions.md), [locale audit](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/locale-content-audit.csv), and [publishing gate](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/publishing-gate.md). Read offline with `git show 304f39c:<repo-relative-path>`.

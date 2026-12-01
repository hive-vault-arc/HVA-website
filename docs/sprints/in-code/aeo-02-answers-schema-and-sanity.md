# AEO-02 · Publish answer-first pages from approved content

**Owner** Khalid for copy, models and query contract. Oubaye renders and checks the templates. **Inputs** [AEO-01](../outside-code/aeo-01-buyer-questions.md) supplies reviewed question IDs and answers, [GEO-01](geo-01-company-facts-and-crawlers.md) supplies approved company facts, and [SEO-02](seo-02-four-language-content.md) supplies release-eligible locale groups. **Handoff** [OPS-01](../outside-code/ops-01-editorial-and-sanity.md) coordinates review and publishing. [AEO-03](../outside-code/aeo-03-answer-testing.md) measures results after release.

## Objective and baseline

Serve accessible, evidence-backed buyer answers in the first HTML response. Keep the public answer, structured data, visible authorship, locale, canonical and sitemap state in sync. The export uses JSON for case studies and static launch-page templates. Company `304f39c` has Studio models, GROQ projections, an answer component, localized routes, preview and revalidation to reuse where compatible.

## Work

### AEO-02.1 · Map page keys, question IDs and Sanity ownership

- [ ] Map each approved AEO-01 question ID to the SEO-02 page key and eligible locale. Retain the question intent, review date, downstream CTA, approved proof IDs and scope qualifications. Review case studies and Insights first. Decide service blocks and shared company data with OPS-01.
- [ ] Compare [case data](../../../content/case-studies.json), [case renderer](../../../scripts/render_case_studies.cjs), and [launch pages](../../../scripts/render_launch_pages.cjs) with company `pageOptimization`, `caseStudy`, editorial contributor and `evidenceRecord` models. Reuse existing query/store patterns and translation groups where they express the same policy.
- [ ] Define the projection each template will require. Include stable ID, page key, question ID, translation group, localized slug, locale, approval and publication state, title and description, answer, follow-up questions, media and alt text, public evidence, real author or reviewer, dates and any methods or limitations. Make optional fields optional in the page and publisher preview.

### AEO-02.2 · Build published and preview query paths

- [ ] Use parameterized GROQ and an explicit published perspective for public content. Apply the company's approval and translation rules in both listing and detail queries. Derive route links from the locale contract. Keep preview drafts behind the authorized preview route. Handle missing documents, withdrawn content and query failure without exposing other locales as published equivalents.
- [ ] Test one delivery case (ImmoWorld), one demonstration (Healthcare concept), and one editorial detail. For each, compare the source document with listing, raw detail, metadata, answer, image, claim label and locale links. Include draft, unapproved source, held strategic translation, eligible independent editorial translation, missing and withdrawn fixtures.
- [ ] Decide build-time export versus server-rendered refresh for each page family. If build-time, verify the publishing event causes regeneration of affected files and lists. If server-rendered, verify revalidation of the changed document, detail, related lists and locale metadata. Assert unrelated pages remain cached where that is the contract. Use Studio preview or fixture data for these checks.
- [ ] For an approved migration, provide a dry run with specific document IDs, old and proposed values, affected routes and rollback information. Keep production dataset backup, approval and publishing with OPS-01.

### AEO-02.3 · Render useful answers and schema from the same facts

- [ ] Place the short direct answer by the main heading in the initial HTML. Follow it with practical scope, proof and limitations. On service pages cover fit, inclusions and exclusions, service area, ARC and delivery phases, approved commercial model, maintenance and real contact options. Add FAQs where actual follow-up questions have reviewed answers.
- [ ] Use crawlable links to approved case evidence and real authors. Keep a real-person or genuine organization byline and credit reviewers only when they reviewed the piece. Explain substantive AI assistance where a reader reasonably expects it.
- [ ] Emit JSON-LD from the same approved fields as the visible page. Reuse stable company `#organization` and `#website` references from GEO-01. Use case/page identifiers tied to the final canonical. Use `Article` and the correct author and dates where applicable, `BreadcrumbList` for the actual hierarchy, and general `Service` markup only when it describes visible content. Leave unapproved reviews, hidden claims and unsupported fields out.
- [ ] Keep FAQs accessible with proper disclosure controls and keyboard interaction. Google ended FAQ rich results in May 2026. Use visible helpful answers regardless of markup. Keep `FAQPage` markup only for a reviewed consumer and with exact visible-question and answer parity.

## Verification matrix

| Fixture | Expected public rendering and data |
| --- | --- |
| AI Agents service | Direct answer stating the workflow, practical boundary and human handoff. The multilingual WhatsApp link describes a reconstruction. |
| CRM / Real Estate service | Explain inquiry, lead ownership, property visits, follow-up and support. ImmoWorld or Tarik Rami supports the linked workflow. |
| ImmoWorld and Healthcare | Measured claims carry an approved basis and timespan. The synthetic-data concept label persists in the list, detail, previews and any machine-readable data. |
| Editorial detail with an approved translation | Correct title, H1, answer, author, sources, canonical, alternates and listing, using the same approved locale and source record. |
| Draft, held, missing, withdrawn and failure cases | Public query omits drafts and unapproved evidence. No foreign-language stand-in, orphan alternate or stale list card. Authorized preview shows only what that role can review. |

Run the candidate's build/export and served checks. If Studio code is part of the change, run the equivalent of company `studio:verify` only where it exists, and run added query/publication fixtures and the chosen refresh test. Parse rendered JSON-LD and capture raw GET/body, a browser check after navigation, the result for a supported type and generic schema validation as relevant. Use code input when public validation of a protected preview is unavailable.

## Exit checks

- [ ] Each release fixture connects a stable question/page/locale record to an accessible answer in raw HTML, a visible proof link and the intended action. The published page and listing use the same approved source.
- [ ] Draft, missing, held, withdrawn and unapproved claims are absent from public output and index surfaces. Urgency to publish leaves the approval rules intact.
- [ ] Structured data parses and matches visible author, evidence, headings, breadcrumbs where present, canonical and approved company IDs. Corrections to copy reach the corresponding machine-readable output.
- [ ] Preview and refresh evidence contain exact fixture states, route, document ID, commit and observed behavior. If backfill is applicable, OPS-01 receives the dry run and rollback steps.
- [ ] OPS-01 receives author/review status and remaining publishing decisions. AEO-03 receives the verified canonical and high-priority question IDs for post-release observation.

## Web research and sources

Official guidance checked on December 1, 2026. Record the platform decision and candidate evidence for each lookup.

| Look up | What to record for H.V.A | Official source |
| --- | --- | --- |
| Which Sanity data is returned in published vs preview queries | Perspective, translation-group approach and how held variants are excluded from public lists | [Sanity perspectives](https://www.sanity.io/docs/content-lake/perspectives) · [Sanity localization](https://www.sanity.io/docs/studio/localization) · [Sanity Visual Editing for Next](https://www.sanity.io/docs/visual-editing/visual-editing-with-next-js-app-router) |
| How the installed Next and Sanity versions handle refresh | Which webhook event or build trigger updates the case, collection and localized metadata | [Sanity webhooks](https://www.sanity.io/docs/content-lake/webhooks) · [Next revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag) |
| Which visible fields belong in supported markup and what changed for FAQs | Supported vs generic types, the result returned by each validator, and the May 2026 FAQ change | [Google structured-data rules](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) · [Article](https://developers.google.com/search/docs/appearance/structured-data/article) · [Breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) · [FAQ change log](https://developers.google.com/search/updates) |
| How to validate emitted data and author claims | Test result with the exact route or markup, reviewer identity and source agreement. Google AI features use ordinary search eligibility. | [Rich Results Test](https://search.google.com/test/rich-results) · [Schema validator](https://validator.schema.org/) · [Helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [AI features](https://developers.google.com/search/docs/appearance/ai-features) |

The original September sprint cited Google's 2023 FAQ and HowTo visibility announcement. Use it as historical context and apply the May 2026 FAQ retirement in the change log above. [2023 FAQ and HowTo announcement](https://developers.google.com/search/blog/2023/08/howto-faq-changes)

## Local sources and original sprint

- **KV** `Knowledge/Engineering/Web Dev & SEO.md` sections AI Search for Service Businesses, Structured Data Implication, and Sanity CMS and Insights. `Company/Presence/Online Presence and Insights.md` sections AI Search and Service Discovery, Sanity CMS and Insights, and Accurate Authorship and AI Assistance.
- **This branch** [Page briefs](../../content-and-ai-discovery.md#hva-page-briefs), [structured-data guidance](../../content-and-ai-discovery.md#structured-data), [Sanity integration map](../../sanity-publishing.md#hva-integration-map), and [buyer question handoff](../outside-code/aeo-01-buyer-questions.md).
- **Company baseline at `304f39c`** [Original AEO-02](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/sprints/seo-aeo-geo-2026/aeo-02-answer-first-pages-structured-data.md), [answer inventory](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/answer-inventory.csv), [answer renderer](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/components/PageOptimizationAnswer.tsx), [site query](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/sanity/queries/site.ts), [editorial queries](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/sanity/queries/insights.ts), and [optimization schema](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/studio/schemaTypes/documents/pageOptimization.ts). Read offline with `git show 304f39c:<repo-relative-path>`.

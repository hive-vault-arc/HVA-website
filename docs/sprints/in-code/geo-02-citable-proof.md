# GEO-02 · Publish citable first-party evidence

**Owner** Khalid for rendering approved proof. **Depends on** [GEO-01](geo-01-company-facts-and-crawlers.md), the rendering pattern from [AEO-02](aeo-02-answers-schema-and-sanity.md), and a reviewed asset from [identity and proof operations](../outside-code/ops-03-identity-and-proof.md).

## Work

1. Match the approved claim IDs and page keys to the [five case-study records](../../website-route-inventory.md#five-case-study-records) and the candidate content. Flag conflicts in wording, language or evidence status for review before release.
2. Project only verified, publicly citable fields. Keep measured outcomes, estimates, client-reported outcomes and demonstrations clearly labeled at the point of use. Render evidence links, attribution, measurement dates and limitations from the approved data.
3. Implement the first approved HTML case study or methods-led article with accessible media, author or reviewer and review date. Make supporting PDFs optional and use the authorized public version of any client asset.
4. Render the reviewed locale variants and test that figures, measurement periods, qualifiers and source links remain consistent across languages. Confirm private evidence remains absent from public queries and output.
5. Verify the candidate canonical, rendering, links, structured data and sitemap inclusion. Test correction or withdrawal behavior across the page, its metadata and locale variants. Give the approved production release checks to [identity and proof operations](../outside-code/ops-03-identity-and-proof.md).

## Claim records and H.V.A fixtures

Use the [KV public-proof rules](../../online-presence-strategy.md#public-proof) and review `304f39c:studio/schemaTypes/documents/evidenceRecord.ts`, `src/lib/proof.ts` and `docs/research/claim-registry.csv` before duplicating models. For each approved public claim, keep a stable ID, rendered wording, project and phase, source method, baseline or comparison, timeframe, attribution, limitations, reviewer and permitted public asset. Use a public-safe projection for rendering and data feeds.

| Candidate | Keep this qualification with the public text |
| --- | --- |
| ImmoWorld CRM | Confirm evidence for the published lead-response and tour-conversion figures. Keep method, baseline and period beside the figures when cleared. |
| Tarik Rami Immobilier | Delivered and in active use. UI examples show illustrative values. Keep the work scope clear and leave performance figures out unless supported and approved. |
| Premium Advice & Training × KeepZen | Delivered academy. Preserve the implementation scope and the pending status of operational metrics. |
| Healthcare receptionist and multilingual WhatsApp | Label the first as a synthetic-data administrative concept and the second as a workflow reconstruction. Carry the labels into cards, headings or summaries where a reader first encounters each example. |

Check public case cards, detail HTML, shared previews, JSON-LD, sitemap and linked service pages against the approved claim IDs. Test a corrected or withdrawn claim through the translated variants and any cached listing. Give distribution a verified canonical URL and the approved attribution wording. The early-December off-site experiments are downstream of that public proof. [Off-site testing guidance](../../off-site-visibility.md#editorial-distribution-experiments)

## Exit checks

- Every factual or numeric claim in the release cohort has an explicit disposition and traceable source. Unverified or private fields stay out of public HTML, JSON and markup.
- The authorized proof page is ready for release and linked from the relevant service or collection. [Off-site visibility operations](../outside-code/geo-03-off-site-visibility.md) starts distribution after the public URL is verified.

[Public-proof rules](../../online-presence-strategy.md#public-proof) · [Content and AI discovery guide](../../content-and-ai-discovery.md#make-proof-usable-and-accurate)

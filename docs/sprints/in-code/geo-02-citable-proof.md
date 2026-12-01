# GEO-02 · Publish citable first-party evidence

**Owner** Khalid for the public proof implementation. **Inputs** [OPS-03](../outside-code/ops-03-identity-and-proof.md) supplies client and evidence approval, [GEO-01](geo-01-company-facts-and-crawlers.md) supplies company facts, [AEO-02](aeo-02-answers-schema-and-sanity.md) supplies the content/preview pattern. **Handoff** [GEO-03](../outside-code/geo-03-off-site-visibility.md) distributes a verified public URL and [AEO-03](../outside-code/aeo-03-answer-testing.md) records later citation observations.

## Objective and baseline

Ship one approved case study or methods-led article whose evidence someone can inspect and cite from HTML. H.V.A has five cases in the current export and an earlier claim registry with both cleared and pending records. Use the approved evidence for each claim. Treat a claim appearing in JSON or older marketing copy as a review input.

## Work

### GEO-02.1 · Reconcile claim IDs, proof types and release permissions

- [ ] Compare the [five case records](../../website-route-inventory.md#five-case-study-records), case JSON, listings, page copy and existing organization resources with the September claim registry. Give each material factual, numerical, comparative or client claim a stable ID tied to page key, locale, source, exact wording and planned use.
- [ ] Record verification class, contributor, measurement method, sample/denominator, baseline or comparison period, units, geography, limitations, attribution, source date, reviewer, review date and publication permission. Mark each claim approved, qualified, held, expired or withdrawn. A deliberate omission has a disposition.
- [ ] Confirm written permission for identifiable names, logos, quotes, outcomes and media through OPS-03. Clear which source may be linked publicly. Keep underlying CRM records, screenshots with personal data, interview notes, credentials and confidential evidence outside public queries and assets.

### GEO-02.2 · Implement one proof page and its public projection

- [ ] Choose the first eligible source with OPS-03. ImmoWorld or Tarik Rami is a candidate when cleared. Preserve the labels in the case matrix below. If a first-party report has better evidence, use a reviewed method and clearly labeled results.
- [ ] Reuse `evidenceRecord`, `caseStudy` and case metric/outcome objects from company `304f39c` where they fit. Build a public projection containing the approved display fields and cleared links. Keep public and internal records linked by claim ID, with private reference data excluded.
- [ ] Render an indexable canonical HTML page with direct summary, author or genuine organizational byline, reviewer when applicable, dates, problem, scope, what was delivered, method, results, limitations, source links and contact or correction route. Use stable section anchors and accessible captions, alt text or an HTML equivalent for key figures. Clearly label public supporting PDFs, demos, diagrams and any safe downloadable data.
- [ ] Keep the result understandable in HTML before JavaScript. Link it from the relevant service and case collection. Use accurate image, title, description, summary and schema, with a valid copyright or permission record for each public asset.

### GEO-02.3 · Validate localization, updates and downstream handoff

- [ ] Compare release-eligible locale variants. Lock evidence IDs, numerical values, units, denominators, dates, attribution and limitations across translated versions while allowing native-language wording and number formatting. A held translation stays outside public alternate and sitemap sets.
- [ ] Test approved, absent, expired, corrected and withdrawn claim fixtures. Check detail, listing card, related service copy, Open Graph, JSON-LD, any canonical company summary and cached output. Ensure the withdrawal or correction reaches every approved locale and stale listing.
- [ ] Prepare a concise public attribution and evidence summary for the verified canonical. Hand the cleared asset and search/citation test prompts to outside-code operations. Their distribution and live observations follow a real public URL. Keep encounter dates, prompt, locale, engine, cited URL and quoted claim accuracy in the measurement handoff.

## Case evidence matrix

| Candidate | Claim boundary to check |
| --- | --- |
| ImmoWorld CRM | Review the published lead-response and tour-conversion figures against the actual evidence. Keep exact method, basis, baseline and period next to the cleared values. |
| Tarik Rami Immobilier | Delivered and in active team use. Display values are illustrative. Leave outcome percentages out unless separately documented and approved. |
| Premium Advice & Training × KeepZen | Delivered digital academy. Keep clear delivery scope and mark operational metrics as pending client confirmation. |
| Healthcare receptionist concept | Administrative workflow demo with synthetic data. Preserve that label wherever the example is first shown. |
| Multilingual WhatsApp workflow | Illustrative reconstruction. Explain intake, qualification, matching and human handoff within the evidence available. |

The September sprint proposed an AI qualification benchmark, a reliability readiness index and a Morocco workflow operating guide. Keep those as research candidates. A benchmark needs a documented sample, method, scoring and limitations. A practical guide can use referenced sources and identifiable expert judgment when a benchmark dataset is unavailable.

## Exit checks

- [ ] One approved proof page or methods-led article passes the candidate's raw GET, rendered browser, accessibility, canonical and indexability checks.
- [ ] All material release claims map to IDs and dispositions. A reviewer can trace each published claim to its cleared source, limitations, dates and permission. Held and private fields are absent from public HTML, social previews, feeds and schema.
- [ ] The page and linked cards keep the same evidence class and scope. Native-reviewed locales retain units, denominators and caveats. A correction or withdrawal test confirms affected lists, caches and locale output are updated.
- [ ] The released artifact has real author/reviewer attribution where appropriate, visible evidence near claims, a stable canonical, and a contextual link from a relevant service or collection.
- [ ] Supply OPS-03 and GEO-03 with the proof ID set, verified candidate output, approved attribution, public media list and correction owner. Supply AEO-03 with relevant questions and claims to test after release.

## Web research and sources

Official guidance and original research references checked on December 1, 2026. Search for the source that supports the exact claim, population, date and location. Log publication date, access date, method, sample and limitations. A published source can support an input while H.V.A's delivery claim still requires its own approved proof.

| Look up | What to record for H.V.A | Source |
| --- | --- | --- |
| Authentic authorship, originality and useful evidence | How the author or organization, methodology, limitations and dates appear on the HTML page | [Google helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Google Article guidance](https://developers.google.com/search/docs/appearance/structured-data/article) |
| Exact source for a market, performance or platform claim | Primary report or documentation, exact wording or result, period, applicability and any disagreement with the copy | [Google content sourcing questions](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |
| Search eligibility and how client testimonials can be presented | Crawl and snippet eligibility, approved testimonial use and applicable review-markup limits | [Google AI features](https://developers.google.com/search/docs/appearance/ai-features) · [Google review snippets](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) |
| Methods for observing generative citations | Treat an observed link and faithful use of the claim as distinct measurements. Record the test conditions and limitations. Use experiments as hypotheses applied to H.V.A. | [Original GEO study](https://arxiv.org/abs/2311.09735) · [Citation selection and absorption study](https://arxiv.org/abs/2604.25707) · [GEO critical survey](https://arxiv.org/abs/2607.14035) |
| Appropriate channels for confirmed public evidence | Record whether a public article, original resource or discussion serves the audience, its approved destination and measurement plan | [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies) · [H.V.A off-site experiment guidance](../../off-site-visibility.md#editorial-distribution-experiments) |

## Local sources and original sprint

- **KV** `Company/Defaults/Online Presence and Proof Policy.md` section Proof Assets Approved. `Company/Presence/Online Presence and Insights.md` sections Agreed Proof Assets and Accurate Authorship and AI Assistance. `Knowledge/Engineering/Off-Site Search Visibility.md` section Candidate for the December review. `tasks/global.md` sections Online Presence / Proof Sprint and Website Audit.
- **This branch** [Public-proof rules](../../online-presence-strategy.md#public-proof), [evidence and authorship guide](../../content-and-ai-discovery.md#make-proof-usable-and-accurate), [five case records](../../website-route-inventory.md#five-case-study-records), [case content](../../../content/case-studies.json), and [identity and proof operations](../outside-code/ops-03-identity-and-proof.md).
- **Company baseline at `304f39c`** [Original GEO-02](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/sprints/seo-aeo-geo-2026/geo-02-original-evidence-citation-assets.md), [claim registry](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/research/claim-registry.csv), [flagship evidence briefs](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/research/flagship-evidence-briefs.md), [published evidence model](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/studio/schemaTypes/documents/evidenceRecord.ts), and [case proof integration](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/lib/proof.ts). Read offline with `git show 304f39c:<repo-relative-path>`.

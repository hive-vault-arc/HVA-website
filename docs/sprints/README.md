# Hive Vault Arc SEO, AEO, and GEO implementation sprints

December 1, 2026. The active work targets `khalid-seo` and review into `dev`. It uses the [website route inventory](../website-route-inventory.md) and six H.V.A guides. The September implementation on company `main` is a source for reusable code, existing inventories, and measured results.

The candidate inherited 23 sitemap entries and five case studies from `dev` at `a63207f`. Nine French URLs are included in the sitemap even though the routing layer serves a `noindex` placeholder. The current export has neither Spanish nor Arabic routes. The comparison baseline for the established website is company `origin/main` at `304f39c`, whose route and Sanity contracts support all four locales.

## Sprint folders

- [In-code sprints](in-code/README.md) for SEO, AEO and GEO implementation and verification in Git.
- [Outside-code sprints](outside-code/README.md) for approvals, live CMS publishing, dashboards, answer testing and outreach.

## Sprint order

| Sprint | Deliverable | Starts after |
| --- | --- | --- |
| [SEO-01](in-code/seo-01-routing-and-indexing.md) | URL map, deterministic export check and indexable inventory | [OPS-02](outside-code/ops-02-release-indexing-and-analytics.md) supplies dated URL evidence |
| [SEO-02](in-code/seo-02-four-language-content.md) | Four-language routes, metadata, navigation and internal links | SEO-01 route decisions and [OPS-01](outside-code/ops-01-editorial-and-sanity.md) page roles and reviewed copy |
| [GEO-01](in-code/geo-01-company-facts-and-crawlers.md) | Canonical company resources, shared facts and crawler controls | SEO-01 canonical decisions and [OPS-03](outside-code/ops-03-identity-and-proof.md) approved facts and policy |
| [AEO-01](outside-code/aeo-01-buyer-questions.md) | Buyer questions and evidence-backed copy briefs | OPS-01 page roles and SEO-02's agreed URL map |
| [AEO-02](in-code/aeo-02-answers-schema-and-sanity.md) | Answer-first rendering, structured data and Sanity queries | AEO-01 briefs, GEO-01 facts and SEO-02 locale contract. OPS-01 reviews Studio preview and publication. |
| [SEO-03](in-code/seo-03-performance-and-measurement.md) | Candidate lab QA, consent and event instrumentation | Start after SEO-01. OPS-02 performs approved live checks. |
| [GEO-02](in-code/geo-02-citable-proof.md) | Approved proof rendered with source, scope, method and limitations | GEO-01 facts, AEO-02 content pattern and OPS-03 review |
| [AEO-03](outside-code/aeo-03-answer-testing.md) | Dated multilingual answer and citation baseline with correction queue | Draft after AEO-01, measure after AEO-02 publication and OPS-02 release checks |
| [GEO-03](outside-code/geo-03-off-site-visibility.md) | Verified profiles, distribution and attribution | GEO-01 facts and OPS-03 confirmation of GEO-02's public proof URL |

## Ownership and handoff

Khalid owns copy, translations, route decisions, metadata, CMS queries, and verification. Oubaye owns presentation and responsive template changes. Agree on shared file ownership before editing routing, navigation or renderers. Land focused changes into `dev` through the agreed company review workflow.

A sprint closes when its exit checks have dated evidence tied to a branch or deployment SHA. Keep tasks awaiting external access, native review, company approval, or post-release data open with an owner and next check. Carry forward only the open items from the [September implementation record](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/implementation-status.md) and [indexing ledger](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/search-console-indexing-ledger.md).

Use company-controlled GitHub, Vercel, Search Console, GA4, Clarity and Sanity accounts. Follow the [existing release hold](../../plans/SPRINTS.md#release-constraint). Sales, legal, factual and client-proof approvals stay with their recorded owners. Production promotion, indexing requests and CMS writes are release actions that require separate authorization in the workflow.

## References

- [Technical SEO](../technical-seo.md) and [route inventory](../website-route-inventory.md)
- [Online presence strategy](../online-presence-strategy.md) and [content and AI discovery](../content-and-ai-discovery.md)
- [Sanity publishing](../sanity-publishing.md), [off-site visibility](../off-site-visibility.md), and [audit and measurement](../audit-and-measurement.md)

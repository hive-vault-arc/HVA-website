# Hive Vault Arc SEO, AEO, and GEO implementation sprints

December 1, 2026. The active work targets `khalid-seo` and review into `dev`. It uses the [website route inventory](../website-route-inventory.md) and six H.V.A guides. The September implementation on company `main` is a source for reusable code, existing inventories, and measured results.

The candidate inherited 23 sitemap entries and five case studies from `dev` at `a63207f`. Nine French URLs are included in the sitemap even though the routing layer serves a `noindex` placeholder. The current export has neither Spanish nor Arabic routes. The comparison baseline for the established website is company `origin/main` at `304f39c`, whose route and Sanity contracts support all four locales.

## Sprint order

| Sprint | Deliverable | Starts after |
| --- | --- | --- |
| [SEO-01](seo-01-routing-and-indexing.md) | Old-to-new URL map, clean build verification and one indexable URL inventory | Start here |
| [SEO-02](seo-02-four-language-content.md) | Approved four-language routes, metadata, navigation and internal links | SEO-01 inventory and route decisions |
| [GEO-01](geo-01-company-facts-and-crawlers.md) | Approved public facts, canonical company resources and crawler policy | SEO-01 canonical decisions |
| [AEO-01](aeo-01-buyer-questions.md) | Buyer questions and evidence-backed copy briefs for the new pages | SEO-02 page ownership decisions |
| [AEO-02](aeo-02-answers-schema-and-sanity.md) | Page answers and structured data rendered from approved content, with Sanity wiring where required | AEO-01 briefs and GEO-01 facts |
| [SEO-03](seo-03-performance-and-measurement.md) | Release QA, consent-safe measurement and performance baseline | Start QA after SEO-01, complete on the approved candidate |
| [GEO-02](geo-02-citable-proof.md) | Approved first-party proof with source, scope, method and limitations | GEO-01 facts and AEO-02 content pattern |
| [AEO-03](aeo-03-answer-testing.md) | Dated multilingual answer and citation baseline with a correction queue | Draft after AEO-01, measure after pages are public |
| [GEO-03](geo-03-off-site-visibility.md) | Verified company profiles, approved proof distribution and attribution | GEO-01 facts and GEO-02 public proof |

## Ownership and handoff

Khalid owns copy, translations, route decisions, metadata, CMS queries, and verification. Oubaye owns presentation and responsive template changes. Agree on shared file ownership before editing routing, navigation or renderers. Land focused changes into `dev` through the agreed company review workflow.

A sprint closes when its exit checks have dated evidence tied to a branch or deployment SHA. Keep tasks awaiting external access, native review, company approval, or post-release data open with an owner and next check. Carry forward only the open items from the [September implementation record](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/implementation-status.md) and [indexing ledger](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/search-console-indexing-ledger.md).

Use company-controlled GitHub, Vercel, Search Console, GA4, Clarity and Sanity accounts. Follow the [existing release hold](../../plans/SPRINTS.md#release-constraint). Sales, legal, factual and client-proof approvals stay with their recorded owners. Production promotion, indexing requests and CMS writes are release actions that require separate authorization in the workflow.

## References

- [Technical SEO](../technical-seo.md) and [route inventory](../website-route-inventory.md)
- [Online presence strategy](../online-presence-strategy.md) and [content and AI discovery](../content-and-ai-discovery.md)
- [Sanity publishing](../sanity-publishing.md), [off-site visibility](../off-site-visibility.md), and [audit and measurement](../audit-and-measurement.md)

# In-code sprints

Use these sprints for changes reviewed in Git. They cover app routing, tracked translations, metadata, analytics instrumentation, Studio schemas and queries, and tests. The [outside-code sprints](../outside-code/README.md) supply approvals and verify the live outcomes.

| Track | Sprints |
| --- | --- |
| SEO | [SEO-01 routes and indexability](seo-01-routing-and-indexing.md), [SEO-02 four-language content](seo-02-four-language-content.md), [SEO-03 performance and analytics instrumentation](seo-03-performance-and-measurement.md) |
| AEO | [AEO-02 answer-first pages, structured data and Sanity](aeo-02-answers-schema-and-sanity.md) |
| GEO | [GEO-01 company facts and crawler controls](geo-01-company-facts-and-crawlers.md), [GEO-02 public proof pages](geo-02-citable-proof.md) |

## How to run these sprints

Use company `origin/main` at `304f39c` for reusable code and September inventories. Use the [H.V.A route inventory](../../website-route-inventory.md) for the candidate's known differences. Start implementation with [SEO-01](seo-01-routing-and-indexing.md). Use the route decisions to unblock localized copy and company facts, then run the answer, proof and measurement checks on the actual candidate.

| KV knowledge | Where to apply it |
| --- | --- |
| Crawlable HTML, durable URLs, approved locales and accessibility | SEO-01 GET fixtures, SEO-02 page roles and locale QA, and SEO-03 performance and browser evidence |
| Direct buyer answers with supported claims | AEO-02 service and Sanity fixtures, then GEO-02 first-party evidence checks |
| Verified company identity and public-trust signals | GEO-01 public parity and crawler checks, with the identity approvals in the outside-code folder |

Each sprint contains numbered task checklists, candidate checks, exit criteria, and a **Web research and sources** table. Its **Local sources and original sprint** section points to the exact KV notes, companion files in this branch and the original September spec at `304f39c`. Use the web lookup rows to record the source, date, finding and implementation decision as the sprint runs.

Attach the SHA, environment, route or locale, expected output, actual output and evidence to each sprint handoff. Keep candidate implementation evidence distinct from live indexing, analytics and citation observations. Follow the [existing release hold](../../../plans/SPRINTS.md#release-constraint).

[See the sprint order and handoffs](../README.md#sprint-order).

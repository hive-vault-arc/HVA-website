# H.V.A website SEO and online presence

This is the website reference brought over from KV on 2026-12-01. Start with the [active SEO, AEO, and GEO sprints](sprints/README.md) when preparing work on `khalid-seo`. Use these guides for the requirements, rationale, and evidence behind the sprints.

| Guide | What it covers |
| --- | --- |
| [Online presence strategy](online-presence-strategy.md) | Founder decisions, ARC positioning, page scope, public proof, and ownership |
| [H.V.A website route inventory](website-route-inventory.md) | Actual export and main paths, aliases, case-study slugs and launch decisions |
| [Technical SEO](technical-seo.md) | Rendering, indexation, international routes, redirect mapping, and release checks |
| [Content and AI discovery](content-and-ai-discovery.md) | Buyer questions, service and proof pages, structured data, and `llms.txt` |
| [Sanity publishing](sanity-publishing.md) | Content models, localization, authorship, approvals, preview, and access |
| [Off-site visibility](off-site-visibility.md) | Company profiles, Google Business Profile, LinkedIn, directories, and editorial tests |
| [Audit and measurement](audit-and-measurement.md) | Dated results, the branch snapshot, open work, analytics, and accessibility |

## Start with the H.V.A website

1. Use the [website route inventory](website-route-inventory.md) to compare the export with the company `main` baseline. It includes the nine French placeholder paths, current aliases, five case-study slugs, and established service and editorial routes to reconcile.
2. Resolve the [French sitemap and alias checks](technical-seo.md#hva-release-checks) before publishing new alternates. Compare actual response content with the route decision.
3. Use [page briefs and evidence](content-and-ai-discovery.md#hva-page-briefs) for the homepage, service copy, Insights and contact. Reconcile the [public contact and profile fields](off-site-visibility.md#hva-identity-reconciliation) before reusing them in schema or listings.
4. Use the [Sanity integration map](sanity-publishing.md#hva-integration-map) when deciding which frontend data to carry forward. Record checks under [measurement and ownership](audit-and-measurement.md#measurement-and-ownership).

## Working context

- `khalid-seo` starts from `dev` at `a63207f`. The worktree serves Framer-exported pages through Next.js and generates metadata during the export build. Company `origin/main` at `304f39c` has a separate Next.js implementation with route-aware metadata, a sitemap, Sanity queries and consented GA4. Inspect that commit when reusing code.
- The December 1 scope includes English, French, Spanish and Arabic. Publication and indexing depend on the approved status of each page variant. [Four-language sprint](sprints/in-code/seo-02-four-language-content.md)
- The October 30 release hold applies to production promotion and merges, domain assignment, and DNS changes. The branch checklist targets `dev` for review. [Sprint record](../plans/SPRINTS.md#release-constraint)
- For a status decision, record the branch or deployment, date, URL, tool or check, and evidence. A historical site audit, an indexing request, and an HTML file on a branch answer distinct questions. [Audit and measurement](audit-and-measurement.md)

The source notes at the end of each guide are paths relative to the KV vault. Company policy and internal records are maintained there. Platform guidance is linked at the point where it affects an implementation decision.

# SEO-01 · Route preservation and crawl checks

**Owner** Khalid for route and indexability decisions. Oubaye reviews shared rendering and navigation. **Inputs** [OPS-02](../outside-code/ops-02-release-indexing-and-analytics.md) supplies dated production URL evidence. [Website route inventory](../../website-route-inventory.md) records the export and company baseline. **Handoff** SEO-02, GEO-01 and OPS-02 receive the approved route map, candidate checks and unresolved decisions.

## Objective and baseline

Ship one inventory that drives which pages are served, where aliases redirect, and which paths appear in canonicals, alternates and the sitemap. The inherited export has 23 sitemap entries, including nine French paths served as a `noindex` placeholder. It also serves duplicates through clean paths, `.html` files and Next rewrites. Company `304f39c` is the reuse baseline. OPS-02's dated export is the source for current production URL evidence.

## Work

### SEO-01.1 · Inventory established and candidate URLs

- [ ] Import old sitemap URLs, indexed or visited URLs from Search Console and landing-page reports, and inbound link evidence from OPS-02. Record source, date, environment, locale and evidence type. Keep historical sitemap discovery, an indexing request and actual indexed status distinct.
- [ ] Compare each row with company `src/i18n/route-manifest.ts`, routing, sitemap and legacy redirect tests at `304f39c`, and the export files under `public/`. Include canonical hosts, `.html` variants, localized and encoded Arabic slugs, editorial details, case details, company resources and known aliases.
- [ ] Use one record per observed URL with `pageKey`, locale, source URL, source evidence, candidate final path, expected HTTP status, disposition, indexability, translation group, decision owner and approval. Mark unreconciled public URLs with an owner before signing off the migration.

### SEO-01.2 · Implement the route dispositions

- [ ] Preserve the established path where it serves the same approved page. For a confirmed move, send the old URL in one `301` or `308` hop to an equivalent page in the same language. Use `404` or `410` for approved retirements without an equivalent. Leave pending legacy pages on the established site and record the decision before changing the canonical or redirect.
- [ ] Compare the recommended destination pairs `/contacts` and `/contact`, `/cases` and `/case-studies`, a case-detail alias, and the privacy and legal aliases. Inspect actual copy and indexed URL evidence before choosing each final path. Check `/index.html` and the static `.html` forms.
- [ ] Implement route resolution in [Next config](../../../next.config.js) or the approved routing layer. Use the manifest for direct redirects, navigation, self-canonicals, page-specific Open Graph URLs, and reciprocal `hreflang`. All generated absolute links use the approved canonical HTTPS host.

### SEO-01.3 · Generate only eligible sitemap entries

- [ ] Update the [metadata generator](../../../scripts/configure_site_metadata.cjs) and [export validator](../../../scripts/verify_export.cjs) together. Derive the expected sitemap from the approved canonical `200` set rather than exported HTML files. Keep redirects, errors, held translations, preview URLs and JSON company resources out. Use meaningful `lastmod` only when the source supplies an actual substantive update.
- [ ] Treat the nine French entries as release-state mismatches while the broad rewrite is active. Keep held routes out of the sitemap and alternates. Evaluate a known held `/fr` path separately from an undefined `/fr/*` path. An undefined path returns `404` unless an explicit redirect or retirement applies. Keep the `noindex` response readable where it must work as an indexing directive.
- [ ] Verify normal Production crawl access and protected Preview access as separate deployment profiles. Check that the canonical sitemap and publicly required CSS, JS and media are reachable in the correct environment. Coordinate the named crawler rules with [GEO-01](geo-01-company-facts-and-crawlers.md).

### SEO-01.4 · Repair the Windows export check and add content-aware checks

- [ ] Reproduce the generated contact-helper fingerprint mismatch on an ordinary Windows checkout. The Git-stored LF bytes match the filename hash. Preserve those bytes using a scoped Git attribute or deterministic generation, and record hash matches before and after. Keep this check alongside the manifest validation.
- [ ] Extend the current [route checker](../../../scripts/check_export_routes.cjs) or add a focused GET check. Preserve the existing asset status and caching coverage. Assert final URL, HTTP status, HTML language, body or H1, robots directives or headers, self-canonical, alternate targets, and `og:url`. Verify redirects without following them first, then verify the destination with a second GET.
- [ ] Run `npm run build` and `npm run check:export` with the same recorded build profile. Start the candidate locally with `npm run start -- --port 3092`, then run `npm run check:routes -- http://127.0.0.1:3092` in a second terminal. Use the actual port if it differs. The existing route checker uses HEAD, so also run the GET assertions. Test SSR or static HTML with JavaScript disabled and compare rendered output after hydration.

## Verification matrix

| Fixture | Expected evidence |
| --- | --- |
| Home and representative approved service, contact, case and editorial pages | `200` at the chosen canonical. Main heading, copy and crawlable links exist in initial HTML and survive client navigation. |
| Representative old hosts and paths from OPS-02, HTML aliases and changed case slugs | Each approved move is a single permanent redirect to a self-canonical equivalent. Check alternate and sitemap outputs use the destination. |
| `/fr`, `/fr.html`, `/fr/about-us`, `/fr/blog` and an unknown French path | Known held responses follow the documented candidate behavior and are absent from alternates and sitemap. Unknown paths serve the expected error or explicit disposition. |
| First published Spanish and Arabic variants, when approved | Raw UTF-8 and percent-encoded Arabic URLs resolve to the same intended page. Locale, direction, canonical and links match the approved record. |
| Sitemap, robots and Preview | Complete set equality against the manifest. Correct host and status. Protected Preview and readable Production signals. |

## Exit checks

- [ ] Each established URL in the migration evidence has an approved disposition or an explicit launch blocker with an owner. Tested redirects reach the expected final `200` in one hop.
- [ ] All sitemap URLs are canonical, indexable and `200` with representative bodies checked. Held locales, aliases, JSON resources and errors are absent. The test catches the inherited French mismatch.
- [ ] The plain export check passes in an ordinary Windows checkout. Build and route checks pass with the updated expected states. Raw and rendered output agree on the indexable content.
- [ ] Hand OPS-02 the candidate SHA, environment, source and disposition table, redirect and sitemap diffs, raw and rendered results, and rollback risks. Live verification and Search Console actions use the [release workflow](../outside-code/ops-02-release-indexing-and-analytics.md).

## Web research and sources

Official guidance checked on December 1, 2026. Use the lookup to decide what to verify on the candidate, then log the URL, date, finding and effect on the route map.

| Look up | What to record for H.V.A | Official source |
| --- | --- | --- |
| How Google evaluates individual moves, canonicals and sitemap entries | Expected redirect, canonical and sitemap signals for site moves and old aliases | [Site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [Canonicals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |
| How Next selects rewrites and when it preserves the visible URL | Which rules intercept `/fr` or `.html` first and which paths require an HTTP redirect | [Next rewrites](https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites) · [Next redirects](https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects) |
| How crawler access, `noindex` and JS rendering interact | Protected Preview versus a crawlable held URL, required assets and raw/rendered evidence | [Noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · [JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) · [Vercel deployment protection](https://vercel.com/docs/deployment-protection) |
| Published-language alternate rules and actual inspection | Excluded held variants, returned links, and the difference between live and indexed inspection | [Localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) · [URL Inspection](https://support.google.com/webmasters/answer/9012289) |
| Git checkout line-ending attributes | Exact policy for hashing generated bytes on Windows | [Git attributes and end-of-line handling](https://git-scm.com/docs/gitattributes) |

For the production handoff, the original sprint also references Google's crawling FAQ and Search Console performance documentation. Use them to check why a path is absent and identify landing pages that need to be preserved. [Crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq) · [Search Console performance report](https://support.google.com/webmasters/answer/7576553)

## Local sources and original sprint

- **KV** `Knowledge/Engineering/Web Dev & SEO.md` sections Crawlability and Rendering, Clean Sitemap, and H.V.A Public-Site Gate. `Company/Presence/Online Presence and Insights.md` sections Website Audit 2026-05-17 and Website Fix Priorities. `tasks/global.md` sections Website — Schema & Indexing and Website Audit.
- **This branch** [Route inventory](../../website-route-inventory.md), [technical SEO guide](../../technical-seo.md), [audit history and Windows diagnostic](../../audit-and-measurement.md), and [branch release constraint](../../../plans/SPRINTS.md#release-constraint).
- **Company baseline at `304f39c`** [Original SEO-01](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/sprints/seo-aeo-geo-2026/seo-01-canonical-index-recovery.md), [indexable inventory](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/indexable-inventory.md), [Search Console indexing ledger](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/search-console-indexing-ledger.md), and [route manifest](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/i18n/route-manifest.ts). Read offline with `git show 304f39c:<repo-relative-path>`.

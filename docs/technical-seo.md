# Technical SEO

## Route inventory and locales

Use one inventory for navigation, metadata, aliases, sitemap entries, and CMS routing. Include a stable page key, page type, owner, locale, preferred production path, legacy paths, translation status, native-language review, publication and indexability state, expected HTTP response, and canonical target. Record the redirect destination or retirement decision for legacy URLs.

- Plan for `en`, `fr`, `es`, and `ar`. Localize the main copy, titles, descriptions, headings, FAQs, labels, nav, forms, and footer. Set document language and use `dir="rtl"` for Arabic. Check long labels, mixed-direction content, touch targets, and mobile layouts with Oubaye.
- Point each language-switcher link to the corresponding published page. Define an explicit user-facing fallback for missing translations and give each published route a native-language review. Keep legal and factual copy under the appropriate approval.
- Write reciprocal, self-inclusive `hreflang` annotations with absolute URLs for the actual published and indexable translations. Use a reviewed `x-default` where there is a default destination. If HTML and sitemap both carry alternates, use the same source and verify both outputs. [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- Send permanently moved aliases and legacy paths directly to the equivalent preferred route in the same language. Inventory both clean URLs and `.html` paths, and compare the release against historic routes from [the audit](audit-and-measurement.md#search-console-history). Use a genuine `404` for unknown URLs and an appropriate response for intentionally retired URLs.

## Rendering, metadata, and crawl controls

1. Deliver meaningful static or server-rendered HTML for indexable pages. Include the headline, core copy, useful links, and contact path in the response. JavaScript can enhance interactions after the content loads. Use crawlable `<a href>` links between service, proof, insights, and contact pages. [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
2. Give each indexable page one self-referencing canonical on the preferred HTTPS production domain, a descriptive localized title, a page-specific description, and a clear H1. Align Open Graph and social metadata, canonical URLs, absolute preview-image URLs, and structured data with the page language and public content. [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
3. Generate `sitemap.xml` from the approved inventory of canonical, indexable `200` URLs. Omit aliases, preview hosts, placeholders, unpublished translations, and error pages. Point production `robots.txt` to the canonical sitemap and keep CSS, JS, and images needed for rendering accessible. Use deployment protection for private previews. For public URLs that need `noindex`, ensure the crawler can read it. A crawl block can prevent Google from seeing a removal directive. [Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
4. Apply changes to the routing and export generation sources. On `khalid-seo`, [Next config](../next.config.js) maps the export and its aliases, [metadata generation](../scripts/configure_site_metadata.cjs) writes canonical and alternate links plus sitemap/robots files, and [export preparation](../scripts/prepare_export.cjs) runs the transformation and verification sequence. Company `main` at `304f39c` has an indexable route manifest and localized sitemap in `src/i18n/route-manifest.ts` and `src/app/sitemap.ts`.

## H.V.A release checks

- **French placeholder.** The metadata generator adds French alternates when it finds French files. Next serves the same `noindex` placeholder for those URLs, including `/fr/about-us` and `/fr/blog`. Use served route state to decide inclusion, and check the [nine affected routes](website-route-inventory.md#current-export-and-main-counterparts) from the built output.
- **Public aliases.** The same content is reachable through export paths and aliases such as `/cases` and `/case-studies`. Agree on one preferred production path for each approved page and locale, then align permanent redirects, internal links, canonical, alternates and the sitemap. Use the route inventory to preserve old paths that have Search Console or inbound-link evidence.
- **Build coverage.** `check:export` compares the export files' canonical set with the generated sitemap. `check:routes` checks response status and content type via HEAD. Use HTTP GET and inspect the final HTML to establish that a listed URL serves the intended page and locale with the expected indexing signals. Test one localized case detail separately because the export currently lacks French case-detail files.
- **Windows checkouts.** A local verification run found that CRLF conversion changed the bytes of a fingerprinted contact helper. Run release checks on a byte-preserving build or generated checkout, and record the failure separately from route behavior. [Diagnostic evidence](audit-and-measurement.md#local-export-check)

## Verification and release

| Check | Evidence to record |
| --- | --- |
| Build and export | Run `npm run build` and `npm run check:export` on the implementation branch. With the local server available, run `npm run check:routes`. Record commit and output. |
| Raw HTTP and HTML | Check intended responses, redirects, headers and canonicals on home, service, case study, insight, contact, language, alias, placeholder and unknown URLs. Inspect headings, body, anchor links, metadata and crawler directives with JavaScript disabled or from the raw response. |
| Rendered browser | Check mobile and desktop navigation, language switching, focus, consent, forms, visible content, schema, and assets. Compare direct visits with client navigation and inspect console and network errors. |
| Sitemap agreement | Confirm every listed URL resolves directly to the intended indexable content. Compare the route inventory, canonicals and alternate groups, including the French placeholder and unpublished Spanish and Arabic variants. |
| Search tooling | On an approved production release, submit or refresh the canonical sitemap in Search Console and Bing. Inspect representative pages and Google-selected canonicals. Use the Rich Results Test for eligible types and a schema validator for generic types. |
| Production release | Follow the [release hold](../plans/SPRINTS.md#release-constraint). On a separately approved migration, confirm company-controlled primary and backup Vercel access with 2FA, inventory billing, domains, configuration, integrations and deployment protection, confirm rollback, and verify redirects, contact, analytics and search metadata before removing obsolete access. |

Capture comparable mobile and desktop measurements after material changes. For trend checks, record route, commit, device/viewport, cache, network and tool. Use field Core Web Vitals where available alongside controlled lab runs. Track LCP, INP and CLS, plus TTFB and FCP when diagnosing rendering or CDN delays. Verify responsive image variants, background media, preloads, compression, cache headers, fonts and post-hydration behavior. Check the active [performance size evidence](../plans/PERFORMANCE-SIZES.md) and [browser QA record](../plans/BROWSER-QA-RESULTS.md) for their test limits. [Web Vitals thresholds and measurement](https://web.dev/articles/vitals)

## KV sources

- `Knowledge/Engineering/Web Dev & SEO.md`
- `Company/Presence/Online Presence and Insights.md` and `Company/Defaults/Online Presence and Proof Policy.md`
- `Company/Operations/Launch Checklist.md` and `tasks/global.md`

# SEO-03 · Performance and release measurement

**Owner** Khalid for implementation and candidate verification. Oubaye owns performance changes to visual templates. **Depends on** [SEO-01](seo-01-routing-and-indexing.md) for routing and [SEO-02](seo-02-four-language-content.md) for final release variants.

## Work

1. Reuse the September budgets, scorecard and event definitions. Run controlled mobile and desktop lab checks on Home, Contact, one service template, one case detail and one editorial template. Keep commit, viewport, cache state, network profile, tool and date fixed across comparisons. Send lab results to [release and measurement operations](../outside-code/ops-02-release-indexing-and-analytics.md) for field comparison.
2. Trace any regressions to specific images, fonts, scripts, animation, or layout on mobile before changing them. Check the hero and case assets, keyboard navigation, Arabic direction, contact behavior and priority links with Oubaye. Document the before/after trace and start with the biggest verified bottleneck.
3. Compare the candidate against the existing main consent implementation. Where absent, carry over the direct GA4 and approved Clarity integrations behind analytics consent. Verify reject and pre-choice sessions make no analytics requests, accept loads one GA4 tag and at most one approved Clarity integration, and Preview keeps production analytics disabled. Confirm browser-history pageviews once per route without manual duplicate pageviews or a GTM GA4 installation.
4. Keep `generate_lead` for actual submission success. While Contact opens a visitor-reviewed email draft, measure that interaction only as a click if approved. Check the documented consultation CTA event definition before wiring a booking click, and verify `case_study_open` in the relevant views. Check payloads and replay for personal data, including names, email, phone, form text and identifiers.
5. Package the candidate performance traces, locale QA, redirect results and sanitized consent/event evidence for [release and measurement operations](../outside-code/ops-02-release-indexing-and-analytics.md). Reuse the existing IndexNow tooling if the changed-URL manifest requires adjustments. Test it against approved canonical URLs in dry-run mode.

## Repeatable candidate checks

Use the September references `304f39c:docs/seo/performance-budgets.json`, `docs/seo/performance-baseline.csv` and `docs/seo/tracking-plan.csv`. Record field Core Web Vitals at the 75th percentile where available and keep missing samples explicit. Compare lab traces for the same template, viewport, network, cache and tool. Check the established transfer and JavaScript budgets in the JSON and record a reviewed exception if the release requires one.

- **Framer and accessibility.** On Home and a case detail, capture the hero image or video, poster, responsive image sizes, fonts and script waterfall. Use WCAG 2.2 AA as the engineering target. Test accessible names, landmarks, one visible H1, keyboard focus, zoom/reflow and reduced motion. Recheck the mobile hero contrast, FAQ semantics and hidden marquee focus from the [KV audit](../../audit-and-measurement.md#what-kv-recorded). Use the H.V.A template controls for fixes and compare the approved hero motion with the [sprint evidence](../../../plans/SPRINTS.md). Keep browser QA within the agreed scope.
- **Consent matrix.** Run a fresh session through no choice, reject, accept, route change, withdrawal and reload. Inspect tag initialization and network calls, and verify that withdrawal stops collection. Use company `main` references `src/lib/privacy/consent.ts`, `google-analytics.ts` and `clarity.ts` in that directory, plus `src/lib/analytics-events.ts`. Confirm Previews use disabled or explicitly non-production instrumentation. Test Clarity only if the integration and masking configuration are approved. Keep form fields, email-draft contents, phone and identifying values out of event payloads and replay.
- **Event evidence.** Use the safe parameters in the tracking plan. A Contact draft can be verified without sending mail. Count an actual lead only on confirmed submission. The legacy tracking plan used `book_call_click` for an internal consultation CTA to Contact. If the current release reports a CalBook.ai click with different semantics, document the definition change or approve a distinct event before comparing counts. Keep case-study clicks tied to the released slug and the placement that caused the click.

## Exit checks

- Candidate build, GET, mobile and consent checks have repeatable evidence. Compare the same templates before and after fixes.
- No duplicate or personal-data-bearing tracking in candidate checks. Dashboard, post-release validation and production observations are tracked in [release and measurement operations](../outside-code/ops-02-release-indexing-and-analytics.md).
- Record comparable lab results and unresolved regressions with their affected template and owner.

[Audit and measurement guide](../../audit-and-measurement.md) · [Google Core Web Vitals guidance](https://developers.google.com/search/docs/appearance/core-web-vitals) · [September indexing ledger](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/search-console-indexing-ledger.md)

# SEO-03 · Performance and release measurement

**Owner** Khalid for evidence and account verification. Oubaye owns performance changes to visual templates. **Depends on** [SEO-01](seo-01-routing-and-indexing.md) for routing and [SEO-02](seo-02-four-language-content.md) for final release variants.

## Work

1. Reuse the September budgets, scorecard and event definitions. Record a baseline for Home, Contact, one service template, one case detail and one editorial template. Keep commit, viewport, cache state, network profile, tool and date fixed across comparisons. Run controlled mobile and desktop lab checks and capture field Core Web Vitals when available. Use LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 as field targets at the 75th percentile. Mark unavailable field data explicitly.
2. Trace any regressions to specific images, fonts, scripts, animation, or layout on mobile before changing them. Check the hero and case assets, keyboard navigation, Arabic direction, contact behavior and priority links with Oubaye. Document the before/after trace and start with the biggest verified bottleneck.
3. Compare the candidate against the existing main consent implementation. Where absent, carry over the direct GA4 and approved Clarity integrations behind analytics consent. Verify reject and pre-choice sessions make no analytics requests, accept loads one GA4 tag and one approved Clarity integration, and Preview keeps production analytics disabled. Confirm browser-history pageviews once per route without manual duplicate pageviews or a GTM GA4 installation.
4. Keep `generate_lead` for actual submission success. While Contact opens a visitor-reviewed email draft, measure that interaction only as a click if approved. Verify `book_call_click` only for a working approved booking link, and `case_study_open` in the relevant views. Check payloads and replay for personal data, including names, email, phone, form text and identifiers.
5. After separate release approval, verify company-owned Search Console and GA4 access and verified Search Console ownership for the GA4 link. Recheck the production canonical and sitemap, submit the sitemap where appropriate, inspect representative routes, and record outcomes rather than treating submission as indexing. Validate IndexNow only for changed canonical eligible URLs and only if the company configuration is active. Record organic landing page, coverage and conversion baselines with property, date, locale and report window.

## Exit checks

- Candidate build, GET, mobile and consent checks have repeatable evidence. Compare the same templates before and after fixes.
- No duplicate or personal-data-bearing tracking. Account or production checks that cannot run are recorded with a concrete owner and blocker.
- Capture a dated release baseline ready for the [answer panel](aeo-03-answer-testing.md); separate lab, field, search, referral and conversion evidence.

[Audit and measurement guide](../audit-and-measurement.md) · [Google Core Web Vitals guidance](https://developers.google.com/search/docs/appearance/core-web-vitals) · [September indexing ledger](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/search-console-indexing-ledger.md)

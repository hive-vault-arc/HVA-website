# OPS-02 · Release, indexing and analytics operations

**Owner** Khalid gathers evidence with company-controlled Vercel, Search Console, GA4 and Clarity access. **Timing** Collect existing URL evidence before [SEO-01](../in-code/seo-01-routing-and-indexing.md). Perform live checks after the approved [SEO-03 candidate](../in-code/seo-03-performance-and-measurement.md) is released.

## Work

1. Gather the company production sitemap, available Search Console and landing-page exports, and inbound link evidence for URLs that may move. Date each source, include all four locales and established company and editorial paths, and hand the inventory to SEO-01. Approve the disposition of merged or retired pages with the relevant page owner.
2. Confirm release approval and company access. Check the deployed canonical domain, Preview protection, aliases, redirects, sitemap, language alternates and representative pages. If the release affects production, record the deployment SHA, the prior known-good deployment and the rollback path.
3. Confirm Search Console ownership and GA4 Editor access before linking the company property and matching GA4 web stream. Verify the canonical sitemap, submit or refresh it as needed, and inspect representative pages. Record indexed, queued, excluded and held URLs separately. Submit only changed canonical eligible URLs to IndexNow if the company setup is active.
4. Check post-release consent in a fresh browser, then confirm accepted traffic in GA4 and the approved Clarity integration. Compare approved events with actual behavior. An email-draft click is a click event. Count a lead only after confirmed submission. Check that form fields and other personal data are absent from analytics and replay evidence.
5. Capture dated search coverage, organic entrances, approved conversions and field Core Web Vitals by route group or locale where data permits. Use LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 as field targets at the 75th percentile. Compare with the same pre-release report window and the SEO-03 lab evidence. Mark missing field samples explicitly. Keep a separate baseline for [answer testing](aeo-03-answer-testing.md).

## Exit checks

- The approved deployment, sitemap and verification URLs have a dated record with the company property and report window.
- External blockers such as account ownership, quota or unavailable field data have an owner and next check. Indexing requests and confirmed inclusion are recorded separately.

[Release hold](../../../plans/SPRINTS.md#release-constraint) · [Audit and measurement](../../audit-and-measurement.md)

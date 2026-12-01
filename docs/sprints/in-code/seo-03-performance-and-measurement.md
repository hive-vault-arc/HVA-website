# SEO-03 · Performance and release measurement

**Owner** Khalid for measurement and integration. Oubaye owns visual-template changes. **Inputs** [SEO-01](seo-01-routing-and-indexing.md) supplies routes, [SEO-02](seo-02-four-language-content.md) supplies released templates and locales, and [OPS-02](../outside-code/ops-02-release-indexing-and-analytics.md) supplies approved properties and field evidence. Start baseline capture after SEO-01. Final checks use the approved release cohort.

## Objective and baseline

Give H.V.A a repeatable way to catch crawl, speed, accessibility and instrumentation regressions in the candidate. The May KV audit and October Framer preview results describe older runs. Compare like-for-like traces on the new candidate. The current export opens an email draft and has an outstanding CalBook.ai integration. Use the company baseline for performance budgets, consent behavior and historic event definitions.

## Work

### SEO-03.1 · Baseline and diagnose the released templates

- [ ] Read the September `performance-budgets.json`, baseline CSV and search scorecard. Choose Home, Contact, capability or commercial service detail, case detail, editorial detail and published Arabic when available. For each trace record URL, commit, tool/version, date, browser/device, viewport, cache and network profile.
- [ ] Run comparable mobile and desktop Lighthouse/DevTools checks on the prior and candidate versions. Capture LCP element and phases, layout-shift sources, JS/main-thread work, image/font/network waterfall and first-load transfer. Use field LCP, INP and CLS at the 75th percentile where available. Label missing samples. Keep Lighthouse diagnosis separate from field evidence.
- [ ] Compare output with the September guardrails for added blocking third parties, initial JS and HTML transfer, largest above-fold image, one visible H1, and analytics initialization. Use the source JSON for exact thresholds. Log any proposed budget exception with the route, impact, rationale and reviewer. Avoid reporting size estimates as observed transfer or time improvements.
- [ ] Work on the largest measured cause first. Check hero/video poster and playback, priority images, offscreen loading, reserved media dimensions, hashed files and cacheability, font preload discovery, hydration and reduced motion. Agree template changes with Oubaye and compare before/after evidence against the approved hero and scroll behavior.

### SEO-03.2 · Verify accessibility and agent-readable interaction

- [ ] Use WCAG 2.2 AA as the H.V.A engineering target. Recheck the KV audit's low contrast on the mobile hero, heading order, invalid FAQ semantics and focusable content hidden in duplicate marquees. Check whether those defects still occur on this branch before filing them as current.
- [ ] Test one visible H1, useful landmarks, descriptive links, keyboard focus and errors, mobile reflow and Arabic direction. Use H.V.A component patterns. Record actual failures at a template/component level and verify both raw HTML and post-hydration output when relevant. Run browser interactions within the agreed candidate QA scope.

### SEO-03.3 · Implement consent-aware analytics and measure actual actions

- [ ] Compare the candidate against company `304f39c` consent, GA4, Clarity, cookie controls and event helpers before porting code. Use the company data inventory and approved configuration. One GA4 installation and at most one approved Clarity integration initialize after analytics consent. Previews use disabled production analytics or an approved non-production property. Reuse the existing approach before introducing a tag manager.
- [ ] Test pre-choice, reject, accept, client navigation, withdrawal and reload with clean browser sessions. Inspect network requests and cookies. Expect no analytics collection before a choice, after reject, or after withdrawal. Check one intentional page view per navigation in a consented session, with no duplicate auto/manual tracking. Mask contact fields and inspect sanitized payloads and replay.
- [ ] Confirm the event definitions below with OPS-02 and record any version change. Avoid sending real inquiries during candidate testing. Use a test or stub success/failure response for server form verification if a submission handler is in the release.

| Interaction | Candidate expectation |
| --- | --- |
| Email-draft Contact action | Optional approved click only. The draft still needs the visitor to send it. Never record the draft as `generate_lead`. |
| Supported contact submission | `generate_lead` once after an actual successful handler response. Failed validation, cancellation or failed requests produce zero lead events. Use agreed fields such as locale, form ID and method. |
| Consultation CTA or CalBook.ai action | The September `book_call_click` event described an internal CTA to Contact. Keep that meaning if retaining the historic series. If tracking an actual approved booking-link click, document or approve a distinct event before comparing results. Require the working company URL and consent. |
| Deliberate case card or feature selection | `case_study_open` once with reviewed locale, slug and placement. Track clicks according to the event plan. Keep visitor identity and raw form text out. |

### SEO-03.4 · Prepare release smoke checks and IndexNow handoff

- [ ] Bundle SEO-01 GET/redirect evidence, the localized template matrix, traces and sanitized consent/event checks. Record any blocked property or missing field report and its owner.
- [ ] If IndexNow is in scope, reuse company `scripts/indexnow-core.mjs` and `scripts/submit-indexnow.mjs`. Use a dry run with changed, approved canonical URLs and verify deduplication and rejection of noncanonical hosts. The script is on the company baseline. Only use it in a checkout where it exists or after porting it. No submission is needed to pass candidate QA.
- [ ] Run `npm run build`, `npm run check:export` and the candidate's served checks as defined in [SEO-01](seo-01-routing-and-indexing.md#work). Capture GA4 DebugView only against an authorized test property where available. OPS-02 owns live Search Console and GA4 linking, eligible IndexNow notification and post-release monitoring.

## Exit checks

- [ ] Repeatable before/after evidence covers the agreed representative routes. Performance budgets pass or a documented exception has an owner, rationale and reviewer. Field sample availability is explicit.
- [ ] Applicable manual accessibility checks and mobile/desktop behavior pass, or each failure is recorded with impact and owner. No outstanding rendering or crawl regression is silently treated as closed.
- [ ] Consent fixtures show zero analytics collection in rejected, pre-choice and withdrawn sessions, and one configured integration per approved product after consent. Route events are deduplicated and contain only approved low-risk parameters. Clarity evidence shows required masking if used.
- [ ] Contact outcomes match actual behavior. Draft, failed form, successful form, booking CTA and case selection are separate evidence cases with documented event semantics.
- [ ] OPS-02 has candidate SHA, environment, route/template list, trace files, sanitized network samples, event results, dry-run output if applicable, and any follow-up after release.

## Web research and sources

Official guidance checked on December 1, 2026. Record the source, tool settings, observed behavior and decision for your candidate.

| Look up | What to record for H.V.A | Official source |
| --- | --- | --- |
| Field vs lab and Core Web Vitals thresholds | Which report provides real-user samples, which trace shows the bottleneck, and how observations map to the September budgets | [Web Vitals](https://web.dev/articles/vitals) · [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring) |
| WCAG checks relevant to navigation, focus, contrast, reflow and controls | The applicable criteria and the manual checks for Home, FAQ, contact and the language switcher | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Consent mode versus deliberately preventing analytics requests | How GA4 and Clarity initialize, what requests are made before/after choice and what happens after withdrawal | [Google tag consent setup](https://developers.google.com/tag-platform/security/guides/consent) · [Clarity consent](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode) |
| Debugging without personal data and replay masking | Approved parameter names, a sanitized DebugView/network record and replay masking result | [GA4 DebugView](https://support.google.com/analytics/answer/7201382) · [GA4 personal-data guidance](https://support.google.com/analytics/answer/6366371) · [Clarity masking](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking) |
| IndexNow eligibility and company reporting links | Changed canonical URL input, dry-run result, and the authorized property/stream handoff | [IndexNow protocol](https://www.indexnow.org/documentation) · [Connect Search Console to GA4](https://support.google.com/analytics/answer/10737381) |

For the reporting handoff, check which search and generative AI reports are available in the authorized company property. Record the report, window and scope before comparing results. [Search Console performance](https://support.google.com/webmasters/answer/7576553) · [Search Console generative AI reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) · [Core Web Vitals and Google Search](https://developers.google.com/search/docs/appearance/core-web-vitals)

## Local sources and original sprint

- **KV** `Knowledge/Engineering/Web Dev & SEO.md` sections Public Website Compliance, Post-Launch Monitoring and Web Performance. `Company/Presence/Online Presence and Insights.md` sections Browser Audit Results and Accessibility and Agent Readability. `tasks/global.md` sections Analytics and Recurring / Later.
- **This branch** [Audit and measurement guide](../../audit-and-measurement.md), [performance size evidence](../../../plans/PERFORMANCE-SIZES.md), [preview QA evidence](../../../plans/BROWSER-QA-RESULTS.md), and [contact draft implementation](../../../scripts/contact_forms_client.js).
- **Company baseline at `304f39c`** [Original SEO-03](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/sprints/seo-aeo-geo-2026/seo-03-performance-measurement-operations.md), [performance budgets](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/performance-budgets.json), [performance baseline](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/performance-baseline.csv), [tracking plan](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/tracking-plan.csv), and [analytics event helpers](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/lib/analytics-events.ts). Also inspect `src/lib/privacy/consent.ts`, `google-analytics.ts` and `clarity.ts` in that directory. Read offline with `git show 304f39c:<repo-relative-path>`.

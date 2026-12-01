# Audit and measurement

## What KV recorded

The May 17, 2026 browser audit of the earlier live site reported these scores.

| Check | Desktop | Mobile |
| --- | ---: | ---: |
| Lighthouse SEO | 100 | 100 |
| Lighthouse Best Practices | 100 | 100 |
| Lighthouse Accessibility | 89 | 86 |
| Agentic Browsing | 33 | 33 |

The audit recorded 42 sitemap URLs, core routes returning `200`, homepage metadata and canonical, robots rules with a sitemap reference, `llms.txt`, Organization/ProfessionalService and other JSON-LD, and alt text on the homepage images it checked. Its accessibility and agent-readability findings were muted copy and control contrast, invalid FAQ definition-list markup, skipped headings, focusable links inside hidden marquee clones, and a text file without useful Markdown navigation links. These measurements describe the audited version.

July 15 records an end-to-end contact form and inbox test on the earlier site. KV's August 17 review confirmed minimum French coverage, submitted case-study URLs, public proof permissions, a client-safe CRM demo, evidenced CRM case studies, reviewed numerical claims, technical proof packaging and the first five founder posts. The older audit and newer global checklist contain both completion and recheck entries for phone consistency, official profiles, `sameAs` and GitHub. Reconcile individual public surfaces against approved data when working on them.

## Search Console history

KV recorded sitemap submission and 42 discovered URLs. It recorded requests or submissions for `/`, `/arc`, `/capabilities`, `/industries`, `/contact`, `/whoweare/abouthva`, `/insights`, `/case-studies`, individual case studies, and these local pages:

- `/ai-agents-tangier`
- `/ai-agents-morocco`
- `/it-consulting-tangier`
- `/custom-software-morocco`
- `/digital-services-tangier`
- `/services-digitaux-tanger`

The May route audit also recorded `/whoarewe/portfolio` and `/blog`. Keep the original URL spellings in the legacy inventory until their real status and destinations are checked. The task record shows past and pending work for `/blog`, individual posts, and local-page index confirmations. Check Google-selected canonical, coverage, live render and actual indexing per URL. Track favicon and site-name presentation for branded results. [H.V.A Search Console property](https://search.google.com/search-console?resource_id=https%3A%2F%2Fhivevaultarc.com%2F)

## December 1 branch snapshot

| Check | Local evidence at `a63207f` |
| --- | --- |
| Routing | A Next.js wrapper serves the Framer export. `/case-studies` aliases `/cases.html`, and clean and `.html` URLs coexist. [Next config](../next.config.js) |
| French placeholders | The checked-in sitemap has 23 URLs, including nine under French paths and zero Spanish or Arabic paths. French rewrites resolve to the `noindex` coming-soon page. [Sitemap](../public/sitemap.xml) · [French page](../app/french-coming-soon/page.js) |
| Export metadata | The build generates metadata and sitemaps from exported pages. The checked-in robots file blocks crawling. The generator switches to `Allow: /` when `VERCEL_ENV` is `production`. [Metadata script](../scripts/configure_site_metadata.cjs) |
| Case studies | Five detail pages are based on local JSON. The collection includes delivered work, a synthetic-data healthcare concept, and an illustrative WhatsApp workflow reconstruction. Preserve these labels in all localized claims. [Case data](../content/case-studies.json) |
| Contact | The development record describes an email-draft handoff. Track an email click separately from a delivered enquiry. It also records CalBook.ai as the intended booking integration once the approved H.V.A booking URL is supplied. [Sprint record](../plans/SPRINTS.md) |
| Rendering evidence | The October preview report contains partial desktop observations and unresolved rendering, mobile, interaction, and timings checks. Use the [browser results](../plans/BROWSER-QA-RESULTS.md) within their recorded limits. |

This snapshot describes local code and committed artifacts. Use the [technical checks](technical-seo.md#verification-and-release) to collect evidence for a new build or deployment.

## Local export check

On December 1, `npm run check:export` failed in the Windows worktree because `hva-contact-ea20c793c9da925baf2e.js` was checked out as CRLF. The Git-stored LF bytes match the filename fingerprint. A read-only diagnostic using those bytes for that file passed the export script for all 23 pages and 100 generated asset references. The check evaluates generated files. Use GET checks to establish the served locale, body and index state, particularly for French. [H.V.A release checks](technical-seo.md#hva-release-checks)

## Open work from KV

| Area | Work to reconcile or verify |
| --- | --- |
| Page architecture and proof | Strengthen service specificity, ARC and contact copy, pricing-approach explanation, supported case studies, and indexable insights. Reuse approved technical proof and publish useful GitHub assets where ready. |
| Accessibility and content polish | Fix FAQ semantics, heading order, hidden focusable controls, contrast, muted mobile text, footer alias repetition, and relevant image/preload behavior. Re-run the checks and compare with the dated audit. |
| Company facts and profiles | Confirm the public phone across the website, profiles, signatures and approved collateral. Recheck company and founder profiles, public entity URLs and `sameAs`. Verify Google Business Profile eligibility and enhancement work. |
| Indexing and discovery | Reconcile historical Search Console requests and blog/local-page checks. Verify Bing Webmaster Tools, sitemap, crawler and URL status, and enable IndexNow only where appropriate. |
| Analytics and ownership | Verify direct GA4 and the approved Clarity integration behind analytics consent. Company `main` has the consent and GA4 code. Obtain property and deployment evidence when certifying an installation. [In-code instrumentation](sprints/in-code/seo-03-performance-and-measurement.md) · [Live measurement](sprints/outside-code/ops-02-release-indexing-and-analytics.md) |
| CMS | Confirm the Sanity role, approval and backup-owner process, preview path, localized templates and first insights batch. [Publishing guide](sanity-publishing.md) |

## Measurement and ownership

- Keep one register for Search Console, Bing Webmaster Tools, GA4, Tag Manager if used, Clarity, and the applicable consent policy. Record property or project, production host, owner and backup, access/offboarding, environment, configuration status, and last test evidence. Keep secrets in the approved system.
- Verify event behavior with a consent-aware browser and the tool's debug or live reporting. Track page views, links to contact, booking and email actions, real contact completion where supported, case-study engagement, and language switching. Keep field values and personal data out of analytics. Mask sensitive fields before Clarity is enabled and verify that replay respects the consent choices.
- For search, track index coverage, impressions, clicks, click-through rate, branded and relevant non-branded queries, country, language, and important landing pages. Review search and AI observations on a repeatable prompt/query set, and compare qualified enquiries and proof visits when evidence is available.
- Review Search Console Core Web Vitals monthly per the vault task. Use uptime, unexpected `4xx` and `5xx` rates, response-time trends, and sudden traffic changes to identify operational regressions. Record measurement conditions before comparing lab results. [Web Vitals](https://web.dev/articles/vitals)

## Accessibility, data and consent checks

Use WCAG 2.2 AA as H.V.A's engineering target. Check keyboard-only navigation and focus return, mobile and zoom reflow, working labels and errors, text/control contrast, purposeful alt text, accessible FAQ and hidden duplicate content, and captions or transcripts where media carries necessary information. Combine automation with representative keyboard, form and screen-reader checks. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

Before enabling a new form, CRM integration, analytics tag, replay script, chat, newsletter, scheduler, or external embed, record the data, purpose, processor, destination, retention, contact and withdrawal path. Align the notices, vendor settings, consent controls and real browser requests. Keep collection minimal and avoid unnecessary fields. Test accept, reject and withdrawal from a fresh browser under the applicable configuration. Resolve the regional privacy, notification and transfer questions with the appropriate reviewer as part of launch approval. [CNDP processing conditions](https://www.cndp.ma/conditions/) · [EUR-Lex GDPR text](https://eur-lex.europa.eu/eli/reg/2016/679/oj)

## KV sources

- `Company/Presence/Online Presence and Insights.md`, especially the May 17 audit
- `tasks/global.md`, including August 17 review and website, analytics, indexing, and entity sections
- `Company/Operations/Launch Checklist.md` and `Knowledge/Engineering/Web Dev & SEO.md`
- `Company/Presence/Khalid LinkedIn/November 2026 LinkedIn Review.md`

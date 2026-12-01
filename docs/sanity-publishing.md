# Sanity publishing

KV records the integration for website insights on July 2, 2026. Company `origin/main` at `304f39c` contains Studio, frontend queries, localized content and revalidation code. The `khalid-seo` export currently builds case studies from `content/case-studies.json`, including some Sanity-hosted media URLs. Reconcile the existing Studio models and queries with the four-language route inventory and the new templates. [Sanity and answer implementation](sprints/in-code/aeo-02-answers-schema-and-sanity.md) · [Editorial and publishing operations](sprints/outside-code/ops-01-editorial-and-sanity.md)

## What Sanity can manage

| Model | Public content |
| --- | --- |
| Insight article, news, perspective or research report | Question, original answer, method, findings, sources, limitations, related topics, and responsible contributor |
| Case study | Problem, workflow, implementation, status, approved metrics, screenshots, permissions, and any testimonial |
| Capability or service block | Buyer question, audience, scoped service, process, deliverables, areas served, proof, FAQs, and contact |
| Founder or author | Approved name, title, bio, photo, qualifications, profile links, and content attributed to them |
| Topic or industry | Taxonomy and useful context for real estate, healthcare, AI systems, cloud, or relevant markets |
| Shared public facts | Approved identity and contact fields, reusable FAQs and verified entity references where the schema supports them |

Define which route types the CMS owns before changing schemas. The vault proposed starting with insights, reports, case studies and proof. Using the CMS for service blocks or full service pages remains a scope decision. Preserve the presentation agreed for the public site while making the content portable as fields and reusable sections.

## Fields and query behavior

- Use a stable identity or translation group, locale, localized slug, translation review state, and a separate publishing state. Capture title, description, headings, body, optional direct answer, FAQs, media and alt text, SEO fields, sources and evidence links where the type needs them.
- Have public queries select the intended locale and published, approved content. Handle incomplete or missing translations explicitly. Align the page, canonical, social preview, alternate URLs, sitemap and switcher with that publication decision.
- Review query projections against actual template fields. Link valid published items only. Test the draft, pending-translation, published, missing, and withdrawn cases. Verify visible content and metadata against the same stable ID and localized slug.
- Check the existing `main` references in `docs/sanity-studio-cofounder-guide.md`, `src/sanity/lib/fetch.ts`, `src/sanity/queries/`, `src/lib/sanity-content.ts` and `src/app/api/revalidate/sanity/route.ts`. The handover guide locates Studio source separately from the public frontend. Confirm the current Studio source location and access before changing schema or deployment.

## H.V.A integration map

| Area | Current export | Company main reference |
| --- | --- | --- |
| Case studies | [Case JSON](../content/case-studies.json) supplies slug, summary, status, challenge, solution, metrics, media and any approved testimonial to the [case renderer](../scripts/render_case_studies.cjs). | `src/lib/proof.ts` and the `caseStudy` projections in `src/sanity/queries/insights.ts`. Compare each of the five branch records by identity, locale and slug before choosing the authoritative content. |
| Insights | [Launch page renderer](../scripts/render_launch_pages.cjs) builds static English and French blog copy. | `src/lib/blog.ts`, `src/lib/insights.ts`, `src/lib/perspectives.ts`, and `src/sanity/queries/insights.ts` for posts, news, research reports and perspectives. Verify that listing and detail queries agree on publish and translation state. |
| Capabilities and people | Home and About provide current export copy. Dedicated CMS routes need a scope decision. | `src/sanity/queries/capabilities.ts`, `src/sanity/queries/people.ts`, `src/lib/capabilities.ts` and `src/lib/employee-profiles.ts`. Review localized field and slug coverage before templates depend on them. |
| SEO and locale | [Export metadata script](../scripts/configure_site_metadata.cjs) emits page metadata and XML from files. | `src/lib/seo.ts` normalizes metadata, `src/i18n/route-manifest.ts` maps paths, and `src/app/sitemap.ts` generates localized entries. Company `main` has all four locale contracts. Reconcile their route and publication state with the candidate. |

For a case-study integration check, test one measured deployment such as ImmoWorld and one demonstration such as the healthcare concept. Compare their listing card, detail lead, metric labels, alt text, structured data and sitemap entry. Check that an untranslated draft leaves the expected fallback and stays outside sitemap and alternates. Reuse the existing Studio preview and revalidation flow as the reference when scoping a port.

## Publishing workflow

1. Draft against a real buyer question and use approved company facts. Record evidence, the calculation, attribution, and publication permission for each proof item. Mark sample data or concept work in the draft itself.
2. Review the author, role, headshot, optional reviewer, and sources. Use a real contributor or an accurate organization byline. Carry the byline through visible content and Article structured data. [Google Article markup](https://developers.google.com/search/docs/appearance/structured-data/article)
3. Review each intended locale with a native-language reviewer and verify legal, factual and sensitive copy with the appropriate reviewer. Preview the page and test route, visible copy, contact link, responsive layout, headings, media, and search fields.
4. Record founder approval and the publisher. Publish from the authorized Studio context. Confirm the production render, revalidation, proof links, sitemap entry, language switcher and metadata. Update or withdraw related translations and search surfaces when the publication state changes.
5. Record the content ID, reviewer, published URL, date, evidence reference, and rollback or withdrawal action. Keep the underlying client material in its approved system. The website should carry the cleared public version.

## Access and open handover work

Use the company-managed Google OAuth route specified in KV for Studio. Use named ownership, a backup owner, role-based permission, 2FA, recovery and offboarding from the company tool register. Keep preview and webhook secrets in managed configuration. Treat the production dataset and deploy/publish actions as production-affecting.

Finalize the approval chain, backup owner, access review, preview instructions, localized schema coverage, and the first insights publishing batch. The August Studio guide on `main` is existing implementation evidence. Reconcile it with the branch checklist and current Studio access before treating the workflow as complete. [Sanity documentation](https://www.sanity.io/docs) · [Sanity structured content guide](https://www.sanity.io/docs/developer-guides/how-to-use-structured-content-for-page-building)

## KV sources

- `Company/Presence/Online Presence and Insights.md` and `Company/Defaults/Online Presence and Proof Policy.md`
- `Knowledge/Engineering/Web Dev & SEO.md`
- `Company/Operations/Launch Checklist.md` and `tasks/global.md`

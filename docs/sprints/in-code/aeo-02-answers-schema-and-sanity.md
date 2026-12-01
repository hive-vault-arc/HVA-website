# AEO-02 · Publish answer-first pages from approved content

**Owner** Khalid for copy, Studio models and query contract. Oubaye renders the approved fields in the template. **Depends on** [AEO-01](../outside-code/aeo-01-buyer-questions.md), [GEO-01](geo-01-company-facts-and-crawlers.md), and the [SEO-02 locale contract](seo-02-four-language-content.md).

## Work

1. Compare `content/case-studies.json` and the current HTML generators with `origin/main` Studio and typed projections. Decide which page families need Sanity. Start with case studies and Insights, then evaluate approved scope for service and shared company fields. Reuse the existing document-level translation workflow for long-form content and field-level localization for shared facts.
2. Define a small query contract with stable ID, translation group, locale, slug, approval and publication state, title, description, visible direct answer, related questions, media and alt text, approved sources, author or reviewer, and review date. Include method and limits where research needs them. Use parameterized Sanity queries, derive URLs from the route registry and reuse existing models for page optimization, contributors and evidence before extending them.
3. Wire one measured case (ImmoWorld) and one demonstration (healthcare concept) end to end in a preview or read-only test. Check listing, detail, title, answer, images and claim labels against the source. Test published, approved draft, missing translation, withdrawn and unapproved evidence cases. Public queries must exclude drafts and unapproved records. Preserve the four-locale approval gate for strategic families and independent release for eligible editorial pages.
4. Expand the approved projection to the remaining case and editorial page types in scope. Reuse the existing Studio preview and webhook pattern if that candidate architecture supports it. For build-time generation, document and test how publishing triggers a rebuild or refresh. For server-rendered pages, verify invalidation of the changed document, route, collection and localized metadata while unrelated pages stay cached.
5. Render the answer and useful follow-up questions in the initial HTML, with headings, evidence links, author or reviewer and limitation text where applicable. Derive JSON-LD from the same data rendered on-page. Use Organization and WebSite for the entity, Article for appropriate editorial pages, and BreadcrumbList where breadcrumbs reflect the hierarchy. Keep visible FAQs useful independently of rich-result eligibility. Emit FAQ markup only where the same answers are visible and the markup serves a reviewed purpose.
6. Test Studio and the frontend independently and prepare any schema or query changes behind the agreed content contract. Provide dry-run tooling for an approved backfill with document IDs, proposed field diffs and rollback instructions. Coordinate the actual export, staging review, approvals and publishing with [editorial and Sanity operations](../outside-code/ops-01-editorial-and-sanity.md).

## Exit checks

- The approved cases and Insights scope use the same locale and content state across the page, listings, metadata, alternates and sitemap. Missing variants never expose cross-language body text as an equivalent.
- Raw GET contains approved answers and proof. Rendered DOM checks and structured-data validation show matching claims, canonical URLs and entity IDs.
- Record candidate preview and refresh evidence. Hand off outstanding approvals and live publishing checks to [editorial and Sanity operations](../outside-code/ops-01-editorial-and-sanity.md).

[Sanity publishing guide](../../sanity-publishing.md) · [Sanity localization](https://www.sanity.io/docs/studio/localization) · [Google structured-data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

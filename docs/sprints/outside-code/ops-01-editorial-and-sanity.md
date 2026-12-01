# OPS-01 · Editorial approval and Sanity publishing

**Owner** Khalid coordinates page scope, native review, and the Sanity workflow. The designated company, legal and native-language reviewers approve their parts. **Timing** Agree page roles before [SEO-02](../in-code/seo-02-four-language-content.md). Review and publish after the preview from [AEO-02](../in-code/aeo-02-answers-schema-and-sanity.md) is ready.

## Work

1. Confirm which pages the new site will offer and what buyers should find on each. Review Home, About, Contact, AI Agents, CRM & Operational Systems, Custom Software, Real Estate & Construction, Pricing Approach, Case Studies and Insights. Resolve overlaps with `/blog`, localized service pages and old capabilities pages. Send the approved page roles and priorities to SEO-02 and [AEO-01](aeo-01-buyer-questions.md).
2. Review page body, labels, contact copy, legal links, metadata and buyer answers in English, French, Spanish and Arabic. Obtain native review for French, Spanish and Arabic and the indicated approval for legal, factual or client-sensitive copy. Record page key, locale, reviewer, date, approval and blocker. Keep unfinished variants off the publishing list.
3. Confirm company Studio access, backup ownership and the approval process. Before an approved migration, export the production dataset, run the supplied dry run, and inspect counts, IDs and field diffs in a staging dataset where available. Preview the selected case and Insights content in each released language and log any mismatches with the template or metadata.
4. Use the authorized publishing workflow for approved cohorts. Confirm translation-family coverage for strategic content and the expected locale gate for editorial content. Record publisher, approved content IDs, affected URLs and rollback steps. Verify the published copy, metadata, alternates and refresh after release. Send mismatches to AEO-02 or SEO-02.

## Exit checks

- Each release variant has an identified reviewer and a recorded decision. Held content has an owner and next action.
- Studio preview approval and any intended production publication have dated evidence, document IDs and affected routes.

[Sanity publishing guide](../../sanity-publishing.md) · [Company page architecture](../../online-presence-strategy.md#website-architecture)

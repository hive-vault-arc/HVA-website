# SEO-02 · Four-language content and search intent

**Owner** Khalid for text, metadata and routing. Oubaye validates layout, switcher and Arabic direction. **Depends on** the [SEO-01 inventory](seo-01-routing-and-indexing.md).

## Work

1. Reuse the September intent map and prioritize Home, About, Contact, AI Agents, CRM & Operational Systems, Custom Software, Real Estate & Construction, Pricing Approach, Case Studies and Insights. Assign one page key to each approved intent. Resolve overlaps between `/blog` and `/insights`, service and local landing pages, and legacy capability routes before adding new URLs. Track page scope and the corresponding proof or contact link in each brief.
2. In source data shared by navigation and rendering, give each page separate English, French, Spanish and Arabic values for path, title, description, headings, body, labels, media alt, proof links and review status. Preserve the established English root and approved `/fr`, `/es` and `/ar` prefixes and slugs. Agree ownership before editing [launch page templates](../../scripts/render_launch_pages.cjs) and the [case renderer](../../scripts/render_case_studies.cjs).
3. Adapt and review full page copy in each language, including forms, policy links and status messages. Record native review for French, Spanish and Arabic and explicit approval for legal or factual changes. Keep Arabic right-to-left, test mixed Arabic/Latin text and phone numbers, and verify long translated labels on mobile. Verify that switching language stays on the equivalent page where a published counterpart exists.
4. Replace broad French placeholder rewrites after the relevant variants pass approval. Keep unavailable pages out of navigation, alternate clusters and sitemap. Add the actual published variants to the shared manifest, with one self-canonical per locale, reciprocal and self-inclusive `hreflang`, and an appropriate `x-default`. Align each variant's Open Graph data with its own canonical.
5. Link service pages to their case evidence, related Insights and Contact with descriptive same-language anchors. Check inbound links and clicks from Home and the relevant collection. Inspect output after client navigation as well as direct GET. Carry unresolved Sanity-backed text or query requirements to [AEO-02](aeo-02-answers-schema-and-sanity.md).

## Exit checks

- Each in-scope page has four explicit locale outcomes, including an owner and a blocker for any held variant. All variants that reach release have full localized copy and approvals.
- Titles and descriptions are unique within the locale. Published alternates, switcher links and sitemap all agree. No placeholder or untranslated body is advertised as a localized page.
- Home, Contact, service, case and editorial routes have direct links and verified mobile navigation in every released language.

[Page scope and positioning](../online-presence-strategy.md#website-architecture) · [Google localized URL guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)

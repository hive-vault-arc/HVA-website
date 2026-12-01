# SEO-02 · Four-language content and search intent

**Owner** Khalid for text, metadata and routing. Oubaye validates layout, switcher and Arabic direction. **Depends on** the [SEO-01 inventory](seo-01-routing-and-indexing.md).

## Work

1. Reuse the September intent map and the approved page briefs from [editorial and Sanity operations](../outside-code/ops-01-editorial-and-sanity.md). Give each approved intent a stable page key. Encode the decisions about `/blog` and `/insights`, service and local landing pages, and legacy capability routes before adding new paths.
2. In source data shared by navigation and rendering, give each page separate English, French, Spanish and Arabic values for path, title, description, headings, body, labels, media alt, proof links and review status. Preserve the established English root and approved `/fr`, `/es` and `/ar` prefixes and slugs. Agree ownership before editing [launch page templates](../../../scripts/render_launch_pages.cjs) and the [case renderer](../../../scripts/render_case_studies.cjs).
3. Wire the approved localized values into the actual pages, forms, policy links and status messages. Set Arabic direction, test mixed Arabic/Latin text and phone numbers, and check long labels on mobile. Verify that the switcher stays on the equivalent page where a published counterpart exists. Keep held variants out of public output and refer review gaps to [editorial operations](../outside-code/ops-01-editorial-and-sanity.md).
4. Replace broad French placeholder rewrites after the relevant variants pass approval. Keep unavailable pages out of navigation, alternate clusters and sitemap. Add the actual published variants to the shared manifest, with one self-canonical per locale, reciprocal and self-inclusive `hreflang`, and an appropriate `x-default`. Align each variant's Open Graph data with its own canonical.
5. Link service pages to their case evidence, related Insights and Contact with descriptive same-language anchors. Check inbound links and clicks from Home and the relevant collection. Inspect output after client navigation as well as direct GET. Carry unresolved Sanity-backed text or query requirements to [AEO-02](aeo-02-answers-schema-and-sanity.md).

## Page roles and locale QA

Use the [H.V.A page briefs](../../content-and-ai-discovery.md#hva-page-briefs) and the already-recorded distinctions in `304f39c:docs/seo/page-role-decisions.md`. Give each approved route one buyer intent and one next action. Keep Tangier and Morocco AI-agent pages distinct only while their local and national content has distinct utility. Keep the capabilities index useful as a chooser, the detail pages useful for evaluation, ARC focused on accountability through delivery, and Insights useful as the editorial hub. Record a merge and a destination when two pages serve the same purpose.

- **Commercial page data.** Give AI Agents, CRM & Operational Systems, Custom Software, and Real Estate & Construction a visible scope, buyer fit, geographic availability, ARC delivery process and relevant proof. Give Pricing Approach approved engagement logic and keep quoted prices or response commitments subject to review. Keep real-estate delivery and healthcare discovery distinct in every translated claim.
- **Navigation and layout.** On Home, a service page, a case and Contact, test the language switcher, menus, primary CTA and keyboard focus in mobile and desktop layouts. Use the existing H.V.A components and typography stack with supported Arabic glyphs. Set language and direction at the document level, localize labels and accessible names, and check wrapping, focus order and bidirectional display of phone numbers and URLs. Keep the planned contact action and its status text consistent with actual behavior.
- **Release matrix.** Cross-check approved `en`, `fr`, `es` and `ar` route states against the September strategic and editorial publication rules. For a held locale, record its blocker and check that the switcher and alternates expose only released equivalents. For a released priority commercial page, verify the September gate of three contextually useful incoming links using Home, the capabilities or industry collection, and relevant proof or Insights where those routes are available.

## Exit checks

- Each in-scope page has four explicit locale outcomes, including an owner and a blocker for any held variant. All variants that reach release have full localized copy and approvals.
- Titles and descriptions are unique within the locale. Published alternates, switcher links and sitemap all agree. No placeholder or untranslated body is advertised as a localized page.
- Home, Contact, service, case and editorial routes have direct links and verified mobile navigation in every released language.

[Page scope and positioning](../../online-presence-strategy.md#website-architecture) · [Google localized URL guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)

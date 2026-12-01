# GEO-01 · Verify company facts and crawler settings

**Owner** Khalid for implementing the approved facts and crawler controls. **Depends on** [SEO-01](seo-01-routing-and-indexing.md) for the canonical host and migration map. [Identity and proof operations](../outside-code/ops-03-identity-and-proof.md) supplies the approval record.

## Work

1. Compare Home, About, Contact, footer and legal pages with the approved company facts and `origin/main` at `304f39c`. Map public name, tagline, services, location, email, cleared phone numbers and their roles, languages, logo and official profile URLs to their consumers. Only wire facts with clear approval.
2. Reuse the approved organization registry from company `main` or the approved Sanity `organizationProfile` when available. Provide one entity ID on the canonical origin and feed visible company copy, Organization/WebSite JSON-LD, contact links and machine-readable data from the same approved facts. Keep founder credentials and `sameAs` limited to verified public records.
3. Preserve the public contracts of `/ai/company` and `/ai/company.json` from company `main`. Map their behavior in the new site, keeping the human page on a self-canonical HTML URL and the machine record on its own JSON URL. Review `/llms.txt` and `/llms-full.txt` only where maintained and useful for consumers. Link verified canonical pages and keep those files aligned with company facts.
4. Implement the approved search/retrieval and model-training directives in the candidate. Test `robots.txt`, private and Preview access, and representative public page and asset requests. Hand off checks requiring production logs to [identity and proof operations](../outside-code/ops-03-identity-and-proof.md).

## Public identity and crawler checks

Reuse the contract and tests at `304f39c:src/app/ai/company.json/route.ts`, `src/app/robots.test.ts`, and `docs/seo/crawler-policy.md`. The website's [identity reconciliation](../../off-site-visibility.md#hva-identity-reconciliation) records different phone values in the export and company baseline. Treat each site's phone, WhatsApp and booking destinations as candidates until OPS-03 approves their roles. Apply the cleared values once through shared data, then compare Home, About, Contact, legal, footer and both company resources.

| Surface | Candidate check |
| --- | --- |
| `/ai/company` | Indexable HTML `200`, self-canonical on the approved host, visible company facts and one matching Organization identity. Include the approved HTML URL in the sitemap and link it from a useful public page. |
| `/ai/company.json` | `200` JSON with the approved public projection and `X-Robots-Tag: noindex, follow`, matching the company baseline. Omit it from sitemap and alternate clusters. Assert that internal evidence and account fields are absent. |
| `/llms.txt` and `/llms-full.txt` | If retained, validate canonical links to the approved home, ARC, capabilities, service guides, cases, Insights, Contact and sitemap. Exclude held locale and alias paths. Use the files as optional resources for consumers that support them. |
| Robots and deployment protection | Verify public search and retrieval access separately from training directives. Test the default model-training behavior and any approved configuration override against the company policy. Confirm Preview, admin and private data are protected at the hosting or application layer and keep public page resources accessible. |

Use `sameAs` for verified profiles representing the same entity. Feed the same company identity to the [off-site handoff](../outside-code/geo-03-off-site-visibility.md). Treat Google Business Profile, directory and social changes as that sprint's work. Verify crawl controls and consistent facts in the candidate. For Google AI features, normal search indexing and snippet eligibility remain the baseline. Measure post-release search inclusion and assistant citations in the answer and off-site sprints. [Google AI features guidance](https://developers.google.com/search/docs/appearance/ai-features)

## Exit checks

- Fact parity passes across company pages, schema and company resources. Every exposed number and contact action matches its approved role.
- Machine and human resources return the intended content type, status and canonical behavior. The indexing inventory includes only approved indexable URLs.
- Crawler policy is documented with owner, change rationale and tests. Any unresolved approval is recorded.

[Off-site visibility guide](../../off-site-visibility.md#hva-identity-reconciliation) · [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

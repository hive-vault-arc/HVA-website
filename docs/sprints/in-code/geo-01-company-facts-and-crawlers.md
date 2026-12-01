# GEO-01 · Verify company facts and crawler settings

**Owner** Khalid for implementing the approved facts and crawler controls. **Depends on** [SEO-01](seo-01-routing-and-indexing.md) for the canonical host and migration map. [Identity and proof operations](../outside-code/ops-03-identity-and-proof.md) supplies the approval record.

## Work

1. Compare Home, About, Contact, footer and legal pages with the approved company facts and `origin/main` at `304f39c`. Map public name, tagline, services, location, email, both approved phone numbers, languages, logo and official profile URLs to their consumers. Only wire facts with clear approval.
2. Reuse the approved organization registry from company `main` or the approved Sanity `organizationProfile` when available. Provide one entity ID on the canonical origin and feed visible company copy, Organization/WebSite JSON-LD, contact links and machine-readable data from the same approved facts. Keep founder credentials and `sameAs` limited to verified public records.
3. Preserve the public contracts of `/ai/company` and `/ai/company.json` from company `main`. Map their behavior in the new site, keeping the human page on a self-canonical HTML URL and the machine record on its own JSON URL. Review `/llms.txt` and `/llms-full.txt` only where maintained and useful for consumers. Link verified canonical pages and keep those files aligned with company facts.
4. Implement the approved search/retrieval and model-training directives in the candidate. Test `robots.txt`, private and Preview access, and representative public page and asset requests. Hand off checks requiring production logs to [identity and proof operations](../outside-code/ops-03-identity-and-proof.md).

## Exit checks

- Fact parity passes across company pages, schema and company resources. Both contact numbers reconcile to the approved record before use.
- Machine and human resources return the intended content type, status and canonical behavior. The indexing inventory includes only approved indexable URLs.
- Crawler policy is documented with owner, change rationale and tests. Any unresolved approval is recorded.

[Off-site visibility guide](../../off-site-visibility.md#hva-identity-reconciliation) · [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

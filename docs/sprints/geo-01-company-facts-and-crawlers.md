# GEO-01 · Verify company facts and crawler settings

**Owner** Khalid for the fact register and verification. Company leadership approves public identity, proof and crawler policy. **Depends on** [SEO-01](seo-01-routing-and-indexing.md) for the canonical host and migration map.

## Work

1. Compare the candidate's Home, About, Contact, footer and legal pages with company `origin/main` at `304f39c` and the approved records. Capture public name, tagline, service scope, Tangier location, email, both approved phone numbers and their roles, languages, logo and official profile URLs. For each fact record source, reviewer, date and approval. Leave any conflicting or unconfirmed fact out of new publication pending resolution.
2. Reuse the approved organization registry from company `main` or the approved Sanity `organizationProfile` when available. Provide one entity ID on the canonical origin and feed visible company copy, Organization/WebSite JSON-LD, contact links and machine-readable data from the same approved facts. Keep founder credentials and `sameAs` limited to verified public records.
3. Preserve the public contracts of `/ai/company` and `/ai/company.json` from company `main`. Map their behavior in the new site, keeping the human page on a self-canonical HTML URL and the machine record on its own JSON URL. Review `/llms.txt` and `/llms-full.txt` only where maintained and useful for consumers. Link verified canonical pages and keep those files aligned with company facts.
4. Compare robots rules, Preview protection and the previous crawler policy. Ask the company owner to review search/retrieval access separately from model training policy. Test representative fetches and actual access logs when available. Check that crawler policy changes preserve access for approved search discovery, styles and scripts and keep private or preview paths protected.

## Exit checks

- Fact parity passes across company pages, schema and company resources. Both contact numbers reconcile to the approved record before use.
- Machine and human resources return the intended content type, status and canonical behavior. The indexing inventory includes only approved indexable URLs.
- Crawler policy is documented with owner, change rationale and tests. Any unresolved approval is recorded.

[Off-site visibility guide](../off-site-visibility.md#hva-identity-reconciliation) · [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

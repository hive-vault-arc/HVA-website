# GEO-01 · Verify company facts and crawler settings

**Owner** Khalid for the shared identity and crawler implementation. **Inputs** [SEO-01](seo-01-routing-and-indexing.md) supplies canonical URL decisions and [OPS-03](../outside-code/ops-03-identity-and-proof.md) supplies approved fact records and crawler policy. **Handoff** GEO-02, AEO-02, and [GEO-03](../outside-code/geo-03-off-site-visibility.md) receive matching public facts and verified destinations.

## Objective and baseline

Make the public company identity consistent across the website, structured data and the existing HTML and JSON company resources. Keep search and user-requested fetch access separate from model-training controls and from authenticated Preview access. Compare the candidate with company `304f39c` and the [identity reconciliation](../../off-site-visibility.md#hva-identity-reconciliation).

## Work

### GEO-01.1 · Reconcile and publish one approved fact set

- [ ] Create or reuse a registry with stable fact ID, actual approved value, applicable locale, public scope, provenance URL or reference, reviewer, date and expiry or next review. Cover Hive Vault Arc and approved aliases, ARC, Tangier base, services, delivered sectors, applicable markets/languages, public email, contact roles, website, logo, founder identifiers, verified public profiles and approved booking URL.
- [ ] Compare company `src/lib/organization-profile.ts`, `src/lib/seo.ts` and Studio `organizationProfile` with Home, About, Contact, legal and footer copy. Record the candidate phone and WhatsApp conflicts explicitly. Use a number only once its role is cleared by OPS-03. Use the CalBook.ai action after its destination is supplied and verified.
- [ ] Pass the approved record to navigation contact links, footer, legal/contact pages, metadata and rendered Organization/WebSite JSON-LD. Keep one company identity such as `https://hivevaultarc.com/#organization` and reference that ID from relevant pages. Use `sameAs` only for verified profiles of the same entity. Keep internal records, raw owner notes and unapproved contact data out of public projections.

### GEO-01.2 · Carry forward the public company resources

- [ ] Use company `src/lib/company-resource.ts` and the two route handlers as the contract reference. Make `/ai/company` an approved, canonical, indexable HTML company profile. Link to it from a useful page. Keep `/ai/company.json` as a `200` JSON endpoint with `X-Robots-Tag: noindex, follow` and keep it out of the sitemap and alternate sets.
- [ ] Review exact JSON keys, value types, cache behavior and absolute origins. Preserve fields and compatible consumers where the approval and candidate architecture support them. Ensure the listed company links resolve to approved equivalents. Add an artifact check that catches accidental internal fields, preview hosts, alias URLs and held locale links.
- [ ] If keeping `llms.txt` and `llms-full.txt`, validate their links and current facts. Include the approved company profile, Home, ARC, capabilities, services, cases, Insights, Contact and sitemap where available. Keep the files as optional resources for consumers. Google Search does not use them to determine visibility or ranking.

### GEO-01.3 · Implement and verify crawler purpose and preview separation

- [ ] Start from `304f39c:docs/seo/crawler-policy.md`, `src/app/robots.ts` and its tests. Match each approved search/retrieval, social preview and training user agent to its stated purpose. Reconfirm official vendor instructions before changing a group. Record the current approved owner and rationale for any policy change.
- [ ] Test the model-training default and the company's authorized override independently of ordinary public search. The company baseline allows normal search/retrieval and denies its training group unless `AI_TRAINING_CRAWL_POLICY=allow` is approved and set. Compare the Preview and Production build profiles without disclosing secrets.
- [ ] Verify Production robots link only to the approved sitemap and leave intended public pages and assets crawlable. Verify deployment protection, authentication and private resource controls separately. Test user-agent rule evaluation against generated robots. Ask OPS-03 to verify the production access/log evidence after an authorized deployment.

## Verification matrix

| Fixture | Expected evidence |
| --- | --- |
| Home, About, Contact, legal, footer and schema | Cleared company name, region, public roles, contact actions, logo and profile links agree where used. Geographic reach and experience reflect evidence. |
| `/ai/company` and `/ai/company.json` | Correct types and status. HTML self-canonical and in the approved XML inventory. JSON `noindex` header and absent from XML and `hreflang`. Same cleared facts and no draft values. |
| Any maintained LLM navigation files | All business facts match the registry and sampled links go directly to final approved canonicals. |
| Production-mode robots | Tested search/retrieval users and model-training agents produce the expected separately approved rule. Crawler resources and the sitemap are reachable on the approved public host. |
| Preview, admin and private resources | Hosting or app protection is enforced even when a client ignores robots. Unauthorized requests cannot see private bodies, cached facts or draft proof. |

Use `curl.exe -i http://127.0.0.1:3092/robots.txt` and candidate GETs for `/ai/company`, `/ai/company.json` and `/sitemap.xml`, substituting the actual port. Evaluate returned status, headers and content. Reuse company robots and JSON unit tests where compatibility permits. Record test output only for safe public fixture data.

## Exit checks

- [ ] An approved dated fact record exists for every published identity/contact value. Website, schema and company resources pass parity checks. Conflicts have an owner and are absent from affected public output.
- [ ] HTML/JSON contracts, canonical host, index decisions, cache expectations and optional navigation files match the verified candidate. Artifact tests reject internal fields and noncanonical destinations.
- [ ] Candidate tests cover default and authorized crawler settings, public rendering access and protected Preview. Any production verification dependent on live logs is handed to OPS-03 with an owner.
- [ ] AEO-02 receives the stable entity IDs, GEO-02 receives approved fact references, and GEO-03 receives approved profiles and destinations. Live citations and ranking are checked in the outside-code sprints.

## Web research and sources

Official guidance checked on December 1, 2026. Record a source date and the rule it supports before changing crawler settings or identity markup.

| Look up | What to record for H.V.A | Official source |
| --- | --- | --- |
| Which crawlers cover public search, retrieval and model training | Exact names and purpose, handling of user-requested fetches, and the tested rule for each approved group | [Google crawler reference](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) · [OpenAI crawlers](https://developers.openai.com/api/docs/bots) · [Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |
| What Google needs for AI features and how it treats optional LLM files | Ordinary crawl, search indexing and snippet eligibility. Record which other tools would justify maintenance of `llms.txt`. | [Google AI features](https://developers.google.com/search/docs/appearance/ai-features) · [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| Identity markup, verified profiles and local business eligibility | Where the company ID, approved facts and `sameAs` are sourced. Give OPS-03 or GEO-03 any profile eligibility question. | [Organization markup](https://developers.google.com/search/docs/appearance/structured-data/organization) · [Business Profile eligibility](https://support.google.com/business/answer/13763036) |
| How to keep a resource out of search while maintaining access control | HTML robots or JSON response directive, crawler visibility of that directive, and private/Preview protection tests | [Google noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · [Vercel deployment protection](https://vercel.com/docs/deployment-protection) |

The original September sprint's OpenAI publisher FAQ link now redirects to an unrelated Help Center article. Use the current OpenAI crawler documentation in the table for user-agent decisions. More recent vendor references take precedence over old links in the original sprint.

## Local sources and original sprint

- **KV** `Company/Presence/Online Presence and Insights.md` sections AI Search and Service Discovery, AI / Agent Readability, Brand and Content Consistency, and Search Result / Competitor Association. `Knowledge/Engineering/Web Dev & SEO.md` sections Structured Data Implication and AI Visibility. `Company/Presence/External Profiles and Product Listings.md` and `tasks/global.md` sections Search Result / Entity Cleanup and Website Audit.
- **This branch** [Identity reconciliation](../../off-site-visibility.md#hva-identity-reconciliation), [content and AI discovery](../../content-and-ai-discovery.md#answer-and-generative-search), [route inventory](../../website-route-inventory.md), and [OPS-03 fact and policy handoff](../outside-code/ops-03-identity-and-proof.md).
- **Company baseline at `304f39c`** [Original GEO-01](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/sprints/seo-aeo-geo-2026/geo-01-entity-truth-crawler-governance.md), [crawler policy](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/docs/seo/crawler-policy.md), [company resource](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/lib/company-resource.ts), [organization profile resolver](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/lib/organization-profile.ts), [JSON route](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/app/ai/company.json/route.ts), and [robots tests](https://github.com/hive-vault-arc/HVA-website/blob/304f39c/src/app/robots.test.ts). Read offline with `git show 304f39c:<repo-relative-path>`.

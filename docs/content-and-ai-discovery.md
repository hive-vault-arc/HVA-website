# Content and AI discovery

## Start with the buyer's question

Write for the person choosing a technology partner. An agency owner might ask who will integrate WhatsApp leads into a CRM and keep the workflow running. A founder might ask how an AI agent escalates uncertainty to a person. Give a short answer near the relevant heading in each published language, then explain what H.V.A can do, on what terms, and with what evidence. Use descriptive headings and link people onward to related services, projects, insights, and contact.

| Page element | Information to provide |
| --- | --- |
| Service and fit | What the service delivers, who benefits, the workflows it covers, and where scope ends |
| Engagement | Discovery, inputs, process, implementation, rollout, timeline assumptions, and ongoing support |
| Geography and language | Tangier base, confirmed service areas and remote delivery, language availability, and any practical limitations |
| Commercial approach | Approved project, retainer or maintenance model, what changes scope, and verified payment or currency information suitable for public use |
| Proof | Relevant case study, screenshot, demo, architecture, testimonial, or public repository with the correct evidence and permissions |
| Next action | Working contact route, approved booking link if available, and any approved expectation for response time |

Use genuinely distinct search intents. The vault tracks AI agents, IT consulting, custom software, CRM operations, and local digital-service queries around Tangier and Morocco. Reuse the language buyers use where it reads naturally in titles, headings, links and image descriptions. A localized page should address the actual market and question. Add real buyer FAQs, comparison criteria, examples and limitations where they help someone decide. The June working notes suggested five to ten FAQs, which is an editorial idea. [Google Search Essentials](https://developers.google.com/search/docs/essentials) · [Google helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## Make proof usable and accurate

Publish original insights, research, and case studies in crawlable HTML. A case study should explain the problem, workflow before and after, what H.V.A delivered, the status of the project, and the basis for any measured outcome. Link approved PDFs, sanitized screenshots, diagrams and demos as supporting material. Label reconstruction, synthetic data, prototype, and client-reported results at the point where readers encounter them. Follow the [public-proof approval rules](online-presence-strategy.md#public-proof) before writing new quantitative claims or publishing client material.

The content framework recommends building around proof, education, strategy, market timing, founder work, and product stories. Its suggested batch starts with one audience, one operational problem, and one substantive piece. Reuse it as a founder post, short video script, sales follow-up, or website insight where the format serves the audience. The reference content mix is 40% proof, 30% education, 20% company or product updates, and 10% market data or opinion. That mix comes from the framework. The active founder calendar has its own goals and workload. [Off-site visibility and distribution](off-site-visibility.md)

Use accurate contributor names, roles, photos, and credentials. Credit people who actually authored or reviewed the work, or use the organization as author when the work was genuinely produced by it. Explain substantive AI assistance where a reader would reasonably expect to know how the work was made. Use original, firsthand examples and cite the evidence beneath a claim. [Google helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) · [Google Article markup](https://developers.google.com/search/docs/appearance/structured-data/article)

## Structured data

Build JSON-LD from the approved fields used by the visible page. Give the organization a consistent entity identifier and verify name, aliases, public address where appropriate, contact, and official `sameAs` URLs. Consider `Organization` and `WebSite` for identity, `BreadcrumbList` where breadcrumbs exist, `Article` and author identity for editorial pages, and generic `Service`, `OfferCatalog`, `areaServed`, or `ContactPoint` where they represent real information. Use `ProfessionalService` only if the entity description fits.

- Check rendered JSON-LD after direct and client navigation. Validate generic schema and separately test any Google-supported rich-result types. Use sample pages across languages and include a case study and an article.
- Google ended FAQ rich results in May 2026. Keep useful FAQs visible and accessible. If an existing integration consumes `FAQPage` data, keep its entries aligned with the visible questions and answers. [Google Search documentation updates](https://developers.google.com/search/updates)
- Publish approved first-party testimonials visibly. Google excludes self-serving organization and local-business reviews from review stars. Apply `Review` or `AggregateRating` only where the entity, visible evidence, and rules for the target integration support it. [Google review snippet guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
- Recheck URLs, social images, logos, names, author pages, and entity links whenever public facts change. [Google organization markup](https://developers.google.com/search/docs/appearance/structured-data/organization) · [Google structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## Answer and generative search

For H.V.A, AEO is the practice of making useful answers easy to find and understand. GEO covers how the business and its public evidence appear in generative discovery. Start with indexable pages, plain-language answers, firsthand evidence, a coherent entity, and a real contact path. For Google AI Overviews and AI Mode, supporting pages need to be indexed and eligible to show a search snippet. Google uses its normal search foundations for these features. [Google AI features guidance](https://developers.google.com/search/docs/appearance/ai-features)

The May audit recorded an `llms.txt` file on the old live site. If this branch publishes one for systems that consume it, describe the company accurately and add a short Markdown list of canonicals for Home, ARC, capabilities, useful service and local pages, insights, case studies, Contact and the sitemap. Keep `llms-full.txt` or a Markdown mirror only where it has a maintained use. Google Search ignores `llms.txt` as a ranking or visibility input. Treat old traffic-lift anecdotes, fixed content lengths, and preferential-citation claims as hypotheses. [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

For repeatable checks, save a small set of branded and buyer questions by language and market. Record the date, system, prompt, answer, cited URL and observed referral or inquiry. Useful prompts include finding an IT consultancy in Tangier for AI agents and choosing a CRM partner for a Moroccan real-estate agency. Use the observation log in [audit and measurement](audit-and-measurement.md#measurement-and-ownership).

## KV sources

- `Knowledge/Engineering/Web Dev & SEO.md` and `Knowledge/Engineering/Off-Site Search Visibility.md`
- `Company/Presence/Online Presence and Insights.md`
- `Company/Meetings/2026-06-15-online-presence-proof-sanity-meeting.md`
- `Company/Strategy/Market Thesis Reference.md` and `Company/Frameworks/06 - Content Engine Framework.md`

const fs = require('node:fs');
const path = require('node:path');

const origin = 'https://hivevaultarc.com';
const locales = ['en', 'fr', 'es', 'ar'];
const casePrefixes = {en: '/cases', fr: '/fr/etudes-de-cas', es: '/es/casos-de-estudio', ar: '/ar/دراسات-الحالة'};
const articlePrefixes = {
  post: {en: '/blog', fr: '/fr/blog', es: '/es/blog', ar: '/ar/المدونة'},
  newsArticle: {en: '/insights/news-articles', fr: '/fr/publications/actualites', es: '/es/publicaciones/noticias', ar: '/ar/الرؤى/الأخبار'},
  perspective: {en: '/insights/perspectives', fr: '/fr/publications/perspectives', es: '/es/publicaciones/perspectivas', ar: '/ar/الرؤى/وجهات-نظر'},
  researchReport: {en: '/insights/research-reports', fr: '/fr/publications/rapports-de-recherche', es: '/es/publicaciones/informes-de-investigacion', ar: '/ar/الرؤى/تقارير-بحثية'},
};
const types = ['caseStudy', 'pageOptimization', ...Object.keys(articlePrefixes)];
const slugPattern = /^[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:-[\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*$/u;
const publicId = id => typeof id === 'string' && /^[a-z\d_-]+$/i.test(id);
const list = value => Array.isArray(value) ? value : [];
const text = value => typeof value === 'string' ? value.trim() : '';

const publishedQuery = `*[
  _id in $ids && _type in $types && language in $locales &&
  !(_id in path("drafts.**")) && !(_id in path("versions.**")) &&
  translationStatus == "approved" && (!defined(visibility) || visibility == "published")
]{
  _id, _type, language, translationStatus, visibility, "slug": slug.current, routeKey,
  title, "summary": coalesce(summary, excerpt), answerQuestion, directAnswer, evidenceType,
  methodology, limitations, lastReviewed, publishedAt, "modifiedAt": _updatedAt, keyTakeaways,
  deploymentStatus, problem, systemArchitecture,
  "image": coalesce(assets.coverImage.asset->url, coverImage.asset->url),
  "imageDimensions": coalesce(assets.coverImage.asset->metadata.dimensions, coverImage.asset->metadata.dimensions){width, height},
  "imageAlt": coalesce(assets.coverAlt, coverAlt),
  "authors": authors[]{
    "name": select(_type == "reference" => @->name, name),
    "identity": select(_type == "reference" => @->{kind, publicIdentityUrl, publicationPermission})
  },
  "reviewers": reviewers[]->{name, "identity": {kind, publicIdentityUrl, publicationPermission}},
  sources[]{label, url}, faqs[]{question, answer}, sections[]{_type, content, attribution, items},
  "relatedIds": relatedCases[]._ref, primaryCta{label, href},
  seo{title, description, noIndex},
  answerEvidence[
    @->.verificationStatus == "verified" && @->.publiclyCitable == true &&
    (!defined(@->.expiresAt) || dateTime(@->.expiresAt + "T23:59:59Z") >= dateTime(now()))
  ][]->{"label": sourceTitle, "url": sourceUrl, claimId, verificationStatus, publiclyCitable, expiresAt},
  "outcomes": publishedOutcomes[
    publicationStatus == "approved" && scope == "caseStudy" &&
    defined(permissionConfirmedOn) && length(permissionReference) > 0
  ]{value, label, context},
  "groups": *[_type == "translation.metadata" && references(^._id)]{
    _id, "variants": translations[].value->{_id, _type, language, translationStatus, visibility}
  }
}`;

function isPublished(doc) {
  return doc && publicId(doc._id) && locales.includes(doc.language) &&
    doc.translationStatus === 'approved' && (!doc.visibility || doc.visibility === 'published');
}

function canonicalPath(input) {
  if (typeof input !== 'string' || !input.startsWith('/') || input === '/' ||
      input.split('/').slice(1).some(segment => !slugPattern.test(segment))) {
    throw new Error('Expected an approved canonical path with Unicode letter/number segments.');
  }
  return input;
}

function publicUrl(value) {
  const input = text(value);
  try {
    if (input.startsWith('/') && !input.startsWith('//') && !input.includes('\\')) {
      const resolved = new URL(input, origin);
      return resolved.origin === origin ? resolved.href : '';
    }
    const url = new URL(input);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {
    return '';
  }
  return '';
}

function releaseEntries(release) {
  if (!Array.isArray(release?.routes)) throw new Error('The AEO release file must contain a routes array.');
  const paths = new Set();
  const ids = new Set();
  return release.routes.map(row => {
    const canonical = canonicalPath(row?.path);
    if (!publicId(row.id) || !locales.includes(row.locale) || !types.includes(row.type) ||
        !publicId(row.pageKey) || !publicId(row.questionId)) {
      throw new Error('AEO route entries need a public document ID, type, locale, page key and question ID.');
    }
    const localePrefix = row.locale === 'en' ? '' : '/' + row.locale;
    const collection = row.type === 'caseStudy' ? casePrefixes[row.locale] : articlePrefixes[row.type]?.[row.locale];
    if (collection ? !canonical.startsWith(collection + '/') || canonical.slice(collection.length + 1).includes('/') :
      !publicId(row.routeKey) || (localePrefix ? !canonical.startsWith(localePrefix + '/') : /^\/(?:fr|es|ar)(?:\/|$)/.test(canonical))) {
      throw new Error('AEO route has the wrong collection or locale: ' + canonical);
    }
    if (/^\/(?:hva-content|api|assets|ai)(?:\/|$)/.test(canonical) || paths.has(canonical) || ids.has(row.id)) {
      throw new Error('Duplicate or reserved AEO route: ' + canonical);
    }
    paths.add(canonical);
    ids.add(row.id);
    return {id: row.id, type: row.type, locale: row.locale, path: canonical, pageKey: row.pageKey,
      questionId: row.questionId, routeKey: row.routeKey, collection};
  });
}

function approvedFamily(doc) {
  const groups = list(doc.groups);
  if (groups.length !== 1 || !text(groups[0]._id)) return null;
  const group = groups[0];
  const variants = list(group.variants).filter(variant => isPublished(variant) && variant._type === doc._type);
  const unique = new Set(variants.map(variant => variant.language));
  if (variants.length !== unique.size || !variants.some(variant => variant._id === doc._id && variant.language === doc.language)) return null;
  return {id: group._id, locales: unique};
}

function publicLinks(values) {
  return list(values).flatMap(value => {
    const label = text(value?.label);
    const url = publicUrl(value?.url);
    return label && url ? [{label, url}] : [];
  });
}

function projectDoc(row, doc, now) {
  if (!isPublished(doc) || doc._id !== row.id || doc._type !== row.type || doc.language !== row.locale) return null;
  const group = approvedFamily(doc);
  const strategic = row.type === 'caseStudy' || row.type === 'pageOptimization';
  if (strategic && !locales.every(locale => group?.locales.has(locale))) return null;
  if (row.collection ? doc.slug !== row.path.slice(row.collection.length + 1) : doc.routeKey !== row.routeKey) return null;

  const evidence = publicLinks(list(doc.answerEvidence).filter(item =>
    item?.verificationStatus === 'verified' && item.publiclyCitable === true && text(item.claimId) &&
    (!item.expiresAt || Date.parse(item.expiresAt + 'T23:59:59Z') >= now)));
  const answer = text(doc.directAnswer);
  const question = text(doc.answerQuestion);
  const methodology = text(doc.methodology);
  const limitations = text(doc.limitations);
  const research = ['first-party-research', 'external-research'].includes(doc.evidenceType);
  const clearedAnswer = answer && question && (evidence.length || (!research && !/\p{N}/u.test(answer))) &&
    (doc.evidenceType !== 'first-party-research' || (methodology && limitations)) ? answer : '';
  const summary = text(doc.summary);
  const title = text(doc.title) || (row.type === 'pageOptimization' ? text(doc.seo?.title) : '');
  // Existing approved summaries provide a lead while the reviewed answer is pending.
  const lead = clearedAnswer || (row.type !== 'pageOptimization' && !/\p{N}/u.test(summary) ? summary : '');
  if (!title || !lead) return null;

  const bylines = values => list(values).flatMap(value => {
    const name = text(value?.name);
    const identity = value?.identity;
    if (!name || (identity?.kind === 'external' && identity.publicationPermission !== true)) return [];
    return [{name, url: publicUrl(identity?.publicIdentityUrl), kind: identity?.kind}];
  });
  const faqs = [
    ...list(doc.faqs),
    ...list(doc.sections).filter(value => value?._type === 'faqSection').flatMap(value => list(value.items)),
  ].flatMap(value => text(value?.question) && text(value?.answer) ?
    [{question: text(value.question), answer: text(value.answer)}] : []);
  const sections = list(doc.sections).flatMap(section => {
    const type = section?._type;
    const content = text(section?.content);
    if (type === 'listSection') return [{type, items: list(section.items).map(text).filter(Boolean)}];
    return content && ['paragraphSection', 'headingSection', 'subheadingSection', 'pullquoteSection'].includes(type)
      ? [{type, content, attribution: text(section.attribution)}] : [];
  });
  const status = text(doc.deploymentStatus);
  const isDemo = /demo|concept|illustrative|reconstruc|synthetic|démonstr|simulad|اصطناعي|تجريبي|محاكاة/iu.test(status);
  const outcomes = row.type === 'caseStudy' && status && !isDemo && evidence.length && methodology && limitations ?
    list(doc.outcomes).flatMap(outcome => {
      const value = text(outcome?.value);
      const label = text(outcome?.label);
      const context = text(outcome?.context);
      return value && label && context ? [{value, label, context}] : [];
    }) : [];
  const {width, height} = doc.imageDimensions ?? {};
  const dimensions = [width, height].every(value => Number.isInteger(value) && value > 0) ? {width, height} : null;
  return {
    ...row, group: group?.id || '', title, lead, answerKind: clearedAnswer ? 'reviewed' : 'published-summary',
    question: clearedAnswer ? question : '', description: text(doc.seo?.description) &&
      (!/\p{N}/u.test(doc.seo.description) || evidence.length) ? text(doc.seo.description) : lead,
    seoTitle: text(doc.seo?.title) || title, noIndex: doc.seo?.noIndex === true,
    image: text(doc.imageAlt) && publicUrl(doc.image) || '', imageAlt: text(doc.imageAlt), dimensions,
    status, problem: text(doc.problem), architecture: text(doc.systemArchitecture), outcomes,
    authors: bylines(doc.authors), reviewers: bylines(doc.reviewers), lastReviewed: text(doc.lastReviewed),
    publishedAt: text(doc.publishedAt), modifiedAt: text(doc.modifiedAt),
    evidence: [...evidence, ...publicLinks(doc.sources)], methodology, limitations, faqs, sections,
    takeaways: list(doc.keyTakeaways).map(text).filter(Boolean), relatedIds: list(doc.relatedIds),
    cta: publicLinks([{label: doc.primaryCta?.label, url: doc.primaryCta?.href}])[0],
  };
}

function compileRelease(release, documents, now = Date.now(), {requireAnswer = false} = {}) {
  const rows = releaseEntries(release);
  const byId = new Map(documents.map(doc => [doc._id, doc]));
  const active = rows.flatMap(row => {
    const page = projectDoc(row, byId.get(row.id), now);
    return page && (!requireAnswer || page.answerKind === 'reviewed') ? [page] : [];
  });
  const pages = active.map(page => {
    const variants = active.filter(other => !other.noIndex && other.type === page.type && page.group &&
      other.group === page.group && other.pageKey === page.pageKey);
    const alternates = !page.noIndex && new Set(variants.map(other => other.locale)).size === variants.length &&
      variants.length > 1 ? variants.map(other => ({locale: other.locale, path: other.path})) : [];
    const related = active.filter(other => other.locale === page.locale && !other.noIndex && page.relatedIds.includes(other.id))
      .map(other => ({title: other.title, path: other.path, status: other.status}));
    return {...page, alternates, related};
  });
  return {rows, pages};
}

async function readPublishedDocuments(ids, config, request = fetch) {
  if (!/^[a-z0-9]{8}$/.test(config.project || '') || !/^[a-z\d][a-z\d_-]{0,63}$/.test(config.dataset || '')) {
    throw new Error('Configure HVA_AEO_SANITY_PROJECT_ID and HVA_AEO_SANITY_DATASET for the reviewed AEO release.');
  }
  const url = new URL('https://' + config.project + '.api.sanity.io/v2026-07-01/data/query/' + config.dataset);
  url.searchParams.set('perspective', 'published');
  url.searchParams.set('returnQuery', 'false');
  url.searchParams.set('query', publishedQuery);
  for (const [name, value] of Object.entries({ids, types, locales})) {
    url.searchParams.set('$' + name, JSON.stringify(value));
  }
  const response = await request(url, {signal: AbortSignal.timeout(15000)});
  if (!response.ok) throw new Error('Sanity published query failed (HTTP ' + response.status + ').');
  const payload = await response.json();
  if (!Array.isArray(payload.result)) throw new Error('Sanity published query returned an invalid result.');
  return payload.result;
}

const emptySnapshot = {routes: [], redirects: [], responses: {}};
function readSnapshot() {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), '.hva-aeo', 'site.json'), 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return emptySnapshot;
    throw error;
  }
}

module.exports = {origin, locales, releaseEntries, compileRelease, readPublishedDocuments, readSnapshot};

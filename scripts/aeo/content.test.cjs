const {test} = require('node:test');
const assert = require('node:assert/strict');
const {compileRelease, releaseEntries, readPublishedDocuments} = require('./content.cjs');
const {snapshotFor} = require('./build.cjs');
const {planBackfill} = require('./plan-backfill.cjs');

const englishCase = {id: 'case-en', locale: 'en', type: 'caseStudy', path: '/cases/crm-project', pageKey: 'crm-case', questionId: 'what-changed'};
const frenchCase = {...englishCase, id: 'case-fr', locale: 'fr', path: '/fr/etudes-de-cas/projet-crm'};
const englishPost = {id: 'post-en', locale: 'en', type: 'post', path: '/blog/workflow', pageKey: 'workflow', questionId: 'what-to-map'};
const frenchPost = {...englishPost, id: 'post-fr', locale: 'fr', path: '/fr/blog/processus'};
const arabicPost = {...englishPost, id: 'post-ar', locale: 'ar', path: '/ar/المدونة/العمل'};

function approved(row, extra = {}) {
  return {
    _id: row.id, _type: row.type, language: row.locale, translationStatus: 'approved',
    slug: row.path?.split('/').at(-1), title: 'Project workflow',
    summary: 'One workspace connects leads and follow-up tasks.',
    deploymentStatus: row.type === 'caseStudy' ? 'Live delivery' : undefined,
    ...extra,
  };
}
function group(docs) {
  return [{_id: 'translation-group', variants: docs}];
}
function withAnswer(doc, answer = 'Start by routing incoming requests to the responsible team.') {
  return {...doc, answerQuestion: 'How does intake work?', directAnswer: answer};
}
function caseGroup(first, second) {
  return group([first, second,
    approved({id: 'case-es', locale: 'es', type: 'caseStudy'}),
    approved({id: 'case-ar', locale: 'ar', type: 'caseStudy'}),
  ]);
}
const sitemap = '<urlset><url><loc>https://hivevaultarc.com/</loc></url>' +
  '<url><loc>https://hivevaultarc.com/cases/crm-project</loc></url>' +
  '<url><loc>https://hivevaultarc.com/fr/blog</loc></url></urlset>';
const served = (snapshot, path) => {
  const destination = snapshot.routes.find(entry => entry.source === encodeURI(path))?.destination;
  return destination && snapshot.responses[destination.split('/').at(-1)];
};

test('published query uses a parameterized, published-only Sanity request', async () => {
  let captured;
  const docs = await readPublishedDocuments(['post-en'], {project: 'abcd1234', dataset: 'production'}, async url => {
    captured = url;
    return {ok: true, json: async () => ({result: [approved(englishPost)]})};
  });
  assert.equal(captured.origin, 'https://abcd1234.api.sanity.io');
  assert.equal(captured.searchParams.get('perspective'), 'published');
  assert.deepEqual(JSON.parse(captured.searchParams.get('$ids')), ['post-en']);
  assert.match(captured.searchParams.get('query'), /_id in \$ids/);
  assert.equal(docs.length, 1);
  await assert.rejects(readPublishedDocuments([], {project: 'abcd1234', dataset: 'production'}, async () =>
    ({ok: false, status: 503})), /503/);
});

test('strategic families require four distinct approved locales; drafts and withdrawn rows never substitute', () => {
  const en = approved(englishCase);
  const fr = approved(frenchCase);
  assert.equal(compileRelease({routes: [englishCase, frenchCase]}, [en, fr]).pages.length, 0);
  const groups = caseGroup(en, fr);
  const documents = [{...en, groups}, {...fr, groups}];
  const {pages} = compileRelease({routes: [englishCase, frenchCase]}, documents);
  assert.equal(pages.length, 2);
  assert.deepEqual(pages[1].alternates.map(entry => entry.locale), ['en', 'fr']);
  const heldGroups = group(groups[0].variants.map(variant => variant.language === 'ar' ? {...variant, visibility: 'withdrawn'} : variant));
  assert.equal(compileRelease({routes: [englishCase]}, [{...en, groups: heldGroups}]).pages.length, 0);
  assert.equal(compileRelease({routes: [englishCase]}, [{...en, _id: 'drafts.case-en', groups}]).pages.length, 0);
});

test('independent editorial release keeps its locale and emits alternates only for approved active siblings', () => {
  const fr = approved(frenchPost, {summary: 'Une description entièrement en français.'});
  const ar = approved(arabicPost, {summary: 'النص العربي للمقال.'});
  const en = approved(englishPost, {visibility: 'withdrawn'});
  const groups = group([en, fr, ar]);
  const rows = [englishPost, frenchPost, arabicPost];
  const pages = compileRelease({routes: rows}, [en, {...fr, groups}, {...ar, groups}]).pages;
  assert.deepEqual(pages.map(page => page.locale), ['fr', 'ar']);
  assert.deepEqual(pages[0].alternates.map(item => item.locale), ['fr', 'ar']);
  const rebuilt = snapshotFor({routes: rows}, [en, withAnswer({...ar, groups}, 'تبدأ العملية بتوجيه الطلب إلى الفريق المسؤول.')], sitemap, {preview: false});
  assert.equal(served(rebuilt, '/fr/blog/processus'), undefined);
  assert.equal(served(rebuilt, '/fr/blog'), undefined);
  assert.doesNotMatch(served(rebuilt, '/sitemap.xml').body, /\/fr\/blog/);
  assert.match(served(rebuilt, arabicPost.path).body, /lang="ar" dir="rtl"/);
});

test('numeric answer needs citable current evidence, no scheme or HTML injection', () => {
  const doc = approved(englishPost, {
    answerQuestion: 'What changed?', directAnswer: 'Response improved by 40%. </script><script>alert(1)</script>',
    answerEvidence: [{verificationStatus: 'verified', publiclyCitable: false, claimId: 'c1', label: 'Internal', url: 'https://example.org'}],
    authors: [{name: 'Hive Vault Arc'}], publishedAt: '2026-10-01',
    sources: [{label: 'Bad', url: 'javascript:alert(1)'}],
  });
  const compile = () => compileRelease({routes: [englishPost]}, [doc], Date.parse('2026-12-01'));
  assert.equal(compile().pages[0].answerKind, 'published-summary');
  assert.deepEqual(compile().pages[0].evidence, []);
  doc.answerEvidence[0].publiclyCitable = true;
  doc.answerEvidence[0].expiresAt = '2026-11-30';
  assert.equal(compile().pages[0].answerKind, 'published-summary');
  doc.answerEvidence[0].expiresAt = '2027-01-30';
  assert.equal(compile().pages[0].answerKind, 'reviewed');
  const snapshot = snapshotFor({routes: [englishPost]}, [doc], sitemap, {preview: false, now: Date.parse('2026-12-01')});
  const {body} = served(snapshot, englishPost.path);
  assert.doesNotMatch(body, /<script>alert|javascript:/);
  assert.match(body, /&lt;script&gt;alert/);
  const data = JSON.parse(body.match(/type="application\/ld\+json">([^]*?)<\/script>/)[1]);
  assert.ok(data['@graph'].some(node => node['@type'] === 'Article' &&
    node.mainEntityOfPage['@id'] === 'https://hivevaultarc.com/blog/workflow#webpage'));
});

test('preview emits visible demo disclosure and noindex, release excludes held pages and legacy duplicates', () => {
  const en = withAnswer(approved(englishCase, {
    deploymentStatus: 'Concept demonstration using synthetic data',
    outcomes: [{value: '40%', label: 'Bad metric', context: 'Synthetic values'}],
    faqs: [{question: 'Was real data used?', answer: 'The demonstration uses synthetic data.'}],
    seo: {noIndex: true},
  }));
  const fr = withAnswer(approved(frenchCase), 'Les demandes sont transmises à la bonne équipe.');
  const groups = caseGroup(en, fr);
  const docs = [{...en, groups}, {...fr, groups}, approved(englishPost)];
  const release = {routes: [englishCase, frenchCase, englishPost]};
  const preview = snapshotFor(release, docs, sitemap, {preview: true});
  const releaseSnapshot = snapshotFor(release, docs, sitemap, {preview: false});
  const casePage = served(preview, englishCase.path);
  assert.match(casePage.body, /<meta name="robots" content="noindex, follow">/);
  assert.match(casePage.body, /Concept demonstration using synthetic data/);
  assert.match(casePage.body, /<summary>Was real data used\?/);
  assert.doesNotMatch(casePage.body, /Bad metric|FAQPage/);
  assert.match(served(preview, '/cases').body, /synthetic data/);
  assert.equal(served(releaseSnapshot, '/cases'), undefined);
  assert.match(served(preview, englishPost.path).body, /data-hva-primary-answer="published-summary"/);
  assert.equal(served(releaseSnapshot, englishPost.path), undefined);
  assert.doesNotMatch(served(preview, '/sitemap.xml').body, /crm-project/);
  assert.match(served(releaseSnapshot, '/sitemap.xml').body, /\/etudes-de-cas\/projet-crm/);
  assert.doesNotMatch(served(releaseSnapshot, '/sitemap.xml').body, /crm-project|\/fr\/blog/);
  assert.ok(releaseSnapshot.redirects.some(entry => entry.source === '/case-studies/crm-project' && entry.destination === englishCase.path));
  assert.doesNotMatch(served(releaseSnapshot, englishCase.path).body, /hreflang="fr"/);
});

test('manifest prevents wrong locales, mismatched slugs, duplicate routes and private document IDs', () => {
  assert.throws(() => releaseEntries({routes: [{...frenchCase, path: englishCase.path}]}), /wrong collection/);
  assert.throws(() => releaseEntries({routes: [englishCase, {...englishCase, id: 'duplicate'}]}), /Duplicate/);
  assert.throws(() => releaseEntries({routes: [{...englishCase, id: 'drafts.case-en'}]}), /public document ID/);
  assert.equal(compileRelease({routes: [englishPost]}, [approved(englishPost, {slug: 'another-slug'})]).pages.length, 0);
});

test('approved service optimizations use the locked route key and same-locale released proof', () => {
  const service = {id: 'ai-en', type: 'pageOptimization', locale: 'en', path: '/ai-agents-morocco',
    pageKey: 'ai-agents', questionId: 'agent-outcome', routeKey: 'aiAgentsMorocco'};
  const baseCase = withAnswer(approved(englishCase, {deploymentStatus: 'Illustrative workflow reconstruction'}));
  const caseDoc = {...baseCase, groups: caseGroup(baseCase, approved(frenchCase))};
  const ai = approved(service, {
    routeKey: service.routeKey, answerQuestion: 'When is human review needed?',
    directAnswer: 'Route sensitive decisions to a person and use the agent for routine intake.',
    relatedIds: [caseDoc._id, 'undelivered-case'],
  });
  const groups = group([ai, ...['fr', 'es', 'ar'].map(locale =>
    approved({id: 'service-' + locale, type: 'pageOptimization', locale}))]);
  const snap = snapshotFor({routes: [service, englishCase]}, [{...ai, groups}, caseDoc], sitemap, {preview: false});
  const body = served(snap, service.path).body;
  assert.match(body, /data-hva-primary-answer="reviewed"/);
  assert.match(body, /sensitive decisions to a person/);
  assert.match(body, /href="\/cases\/crm-project"/);
  assert.match(body, /Illustrative workflow reconstruction/);
  assert.doesNotMatch(body, /undelivered-case/);
  assert.equal(compileRelease({routes: [service]}, [{...ai, groups, routeKey: 'wrong'}]).pages.length, 0);
});

test('backfill dry run returns proposed fields, rollback and the answer gate without modifying input', () => {
  const doc = approved(englishPost, {answerQuestion: 'Original question', directAnswer: null});
  const saved = structuredClone(doc);
  const [result] = planBackfill({routes: [englishPost]}, [doc], [
    {id: englishPost.id, answerQuestion: 'Revised question', directAnswer: 'Map the intake flow first.'},
  ]);
  assert.equal(result.passesPublicAnswerGate, true);
  assert.equal(result.route, englishPost.path);
  assert.deepEqual(result.rollback.answerQuestion, {action: 'set', value: 'Original question'});
  assert.deepEqual(result.rollback.directAnswer, {action: 'unset'});
  assert.deepEqual(doc, saved);
});

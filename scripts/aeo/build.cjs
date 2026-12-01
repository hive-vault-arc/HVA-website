const fs = require('node:fs');
const path = require('node:path');
const {releaseEntries, compileRelease, readPublishedDocuments, origin} = require('./content.cjs');
const {renderEditorial, renderCollection, escapeHtml, canonical} = require('./render.cjs');

function snapshotFor(release, documents, originalSitemap, {preview = true, now} = {}) {
  const {rows, pages} = compileRelease(release, documents, now, {requireAnswer: !preview});
  const routes = [];
  const redirects = [];
  const responses = {};
  if (!rows.length) return {routes, redirects, responses};

  const routeIds = new Map();
  const addRoute = route => {
    if (routeIds.has(route)) throw new Error('AEO output has a route collision: ' + route);
    const key = 'page-' + routes.length;
    routeIds.set(route, key);
    const source = encodeURI(route);
    routes.push({source, destination: '/hva-content/' + key});
    redirects.push({source: '/hva-content/' + key, destination: source, permanent: false});
    if (route !== '/sitemap.xml') redirects.push({source: source + '.html', destination: source, permanent: true});
    return key;
  };

  const collections = new Map();
  for (const row of rows) {
    addRoute(row.path);
    if (row.collection) collections.set(row.collection, {locale: row.locale, type: row.type});
    if (row.type === 'caseStudy' && row.locale === 'en') {
      const alias = '/case-studies/' + row.path.split('/').at(-1);
      for (const source of [alias, alias + '.html']) {
        redirects.push({source, destination: encodeURI(row.path), permanent: true});
      }
    }
  }
  for (const collection of collections.keys()) addRoute(collection);
  if (collections.has('/cases')) {
    redirects.push({source: '/case-studies', destination: '/cases', permanent: true});
    redirects.push({source: '/case-studies.html', destination: '/cases', permanent: true});
  }

  const collectionPages = page => preview || !page.noIndex;
  const servedCollections = new Set(pages.filter(collectionPages).map(page => page.collection).filter(Boolean));
  const html = (route, body, noIndex) => {
    responses[routeIds.get(route)] = {body, type: 'text/html; charset=utf-8', noIndex};
  };
  for (const page of pages) {
    html(page.path, renderEditorial(preview ? {...page, noIndex: true} : page, servedCollections), preview || page.noIndex);
  }
  for (const [route, collection] of collections) {
    const children = pages.filter(page => page.collection === route && collectionPages(page));
    if (children.length) html(route, renderCollection(route, collection.locale, collection.type, children, preview), preview);
  }

  const locations = new Set();
  for (const [, raw] of originalSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(raw);
    const route = decodeURI(url.pathname);
    // The existing French wildcard is a noindex placeholder unless an exact reviewed route supersedes it.
    if (url.origin === origin && !routeIds.has(route) && !/^\/fr(?:\/|$)/.test(route)) locations.add(url.href);
  }
  if (!preview) {
    for (const page of pages) if (!page.noIndex) locations.add(canonical(page.path));
    for (const route of servedCollections) locations.add(canonical(route));
  }
  const sitemapKey = addRoute('/sitemap.xml');
  responses[sitemapKey] = {
    type: 'application/xml; charset=utf-8',
    body: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      [...locations].sort().map(loc => '<url><loc>' + escapeHtml(loc) + '</loc></url>').join('\n') + '\n</urlset>\n',
    noIndex: preview,
  };
  return {routes, redirects, responses};
}

async function build(root = process.cwd(), env = process.env) {
  const output = path.join(root, '.hva-aeo');
  const releaseFile = env.HVA_AEO_RELEASE_FILE;
  let snapshot = {routes: [], redirects: [], responses: {}};
  if (releaseFile) {
    const mode = env.HVA_AEO_MODE || 'preview';
    if (!['preview', 'release'].includes(mode)) throw new Error('HVA_AEO_MODE must be preview or release.');
    if (mode === 'preview' && env.VERCEL_ENV === 'production') {
      throw new Error('AEO preview manifests cannot be used in a production deployment.');
    }
    const release = JSON.parse(fs.readFileSync(path.resolve(root, releaseFile), 'utf8'));
    if (release.previewOnly && mode !== 'preview') throw new Error('The selected AEO manifest is preview-only.');
    const ids = releaseEntries(release).map(row => row.id);
    const docs = ids.length ? await readPublishedDocuments(ids, {
      project: env.HVA_AEO_SANITY_PROJECT_ID, dataset: env.HVA_AEO_SANITY_DATASET,
    }) : [];
    const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8');
    snapshot = snapshotFor(release, docs, sitemap, {preview: mode === 'preview'});
    const ready = Object.values(snapshot.responses).filter(item => item.type.startsWith('text/html')).length;
    console.log('AEO manifest has ' + ids.length + ' selected documents; ' + ready + ' HTML routes rendered in ' + mode + ' mode.');
  }
  fs.mkdirSync(output, {recursive: true});
  const staging = path.join(output, 'site.' + process.pid + '.json');
  fs.writeFileSync(staging, JSON.stringify(snapshot));
  fs.renameSync(staging, path.join(output, 'site.json'));
}

if (require.main === module) {
  const env = process.argv.includes('--preview') ? {...process.env,
    HVA_AEO_RELEASE_FILE: 'content/aeo-preview.json', HVA_AEO_MODE: 'preview',
    HVA_AEO_SANITY_PROJECT_ID: '0zprc9fo', HVA_AEO_SANITY_DATASET: 'production',
  } : process.env;
  build(process.cwd(), env).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = {build, snapshotFor};

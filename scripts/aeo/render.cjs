const {origin} = require('./content.cjs');

const labels = {
  en: {home: 'Home', cases: 'Case studies', insights: 'Insights', skip: 'Skip to content', proof: 'Sources', scope: 'Scope', problem: 'Challenge', outcomes: 'Reported outcomes', method: 'Method', limits: 'Limitations', authors: 'By', reviewed: 'Reviewed', questions: 'Questions', related: 'Related cases', takeaways: 'Key points'},
  fr: {home: 'Accueil', cases: 'Études de cas', insights: 'Articles', skip: 'Aller au contenu', proof: 'Sources', scope: 'Périmètre', problem: 'Défi', outcomes: 'Résultats rapportés', method: 'Méthode', limits: 'Limites', authors: 'Par', reviewed: 'Relu', questions: 'Questions', related: 'Études de cas associées', takeaways: 'Points clés'},
  es: {home: 'Inicio', cases: 'Casos de estudio', insights: 'Publicaciones', skip: 'Ir al contenido', proof: 'Fuentes', scope: 'Alcance', problem: 'Reto', outcomes: 'Resultados comunicados', method: 'Método', limits: 'Limitaciones', authors: 'Por', reviewed: 'Revisado', questions: 'Preguntas', related: 'Casos relacionados', takeaways: 'Puntos clave'},
  ar: {home: 'الرئيسية', cases: 'دراسات الحالة', insights: 'الرؤى', skip: 'انتقل إلى المحتوى', proof: 'المصادر', scope: 'النطاق', problem: 'التحدي', outcomes: 'النتائج المبلّغ عنها', method: 'المنهجية', limits: 'القيود', authors: 'بقلم', reviewed: 'المراجعة', questions: 'الأسئلة', related: 'دراسات حالة ذات صلة', takeaways: 'النقاط الرئيسية'},
};
const languageLabels = {en: 'English', fr: 'Français', es: 'Español', ar: 'العربية'};
const escapeHtml = input => String(input).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));
const canonical = path => new URL(path, origin).href;
const organizationId = origin + '/#organization';
const websiteId = origin + '/#website';
const paragraph = value => '<p>' + escapeHtml(value) + '</p>';
const link = (url, label) => '<a href="' + escapeHtml(url) + '">' + escapeHtml(label) + '</a>';
const section = (title, inner) => inner ? '<section><h2>' + escapeHtml(title) + '</h2>' + inner + '</section>' : '';
const textSection = (title, value) => value ? section(title, paragraph(value)) : '';
const items = values => values.length ? '<ul>' + values.map(item => '<li>' + item + '</li>').join('') + '</ul>' : '';
const dateValue = value => /^\d{4}-\d{2}-\d{2}(?:T|$)/.test(value) && Number.isFinite(Date.parse(value)) ? value : '';
const time = value => '<time datetime="' + escapeHtml(value) + '">' + escapeHtml(value.slice(0, 10)) + '</time>';
const bylineNames = people => people.map(person => person.url ? link(person.url, person.name) : escapeHtml(person.name)).join(', ');

function imageMarkup(page, card = false) {
  if (!page.image) return '';
  const src = new URL(page.image);
  const maxWidth = card ? 640 : 1200;
  if (src.hostname === 'cdn.sanity.io' && src.pathname.startsWith('/images/')) {
    src.searchParams.set('auto', 'format');
    src.searchParams.set('w', String(Math.min(page.dimensions?.width || maxWidth, maxWidth)));
  }
  const dimensions = page.dimensions
    ? ' width="' + page.dimensions.width + '" height="' + page.dimensions.height + '"' : '';
  return '<figure><img src="' + escapeHtml(src.href) + '" alt="' + escapeHtml(page.imageAlt) + '"' +
    dimensions + (card ? ' loading="lazy"' : '') + ' decoding="async"></figure>';
}

function breadcrumbs(page, collections) {
  const copy = labels[page.locale];
  const links = page.locale === 'en' ? [{path: '/', label: copy.home}] : [];
  if (page.collection && collections.has(page.collection)) {
    links.push({path: page.collection, label: page.type === 'caseStudy' ? copy.cases : copy.insights});
  }
  return links.length ? [...links, {path: page.path, label: page.title}] : [];
}

function structuredData(page, trail) {
  const url = canonical(page.path);
  const description = [page.status, page.lead].filter(Boolean).join(' ');
  const webpage = {
    '@type': 'WebPage', '@id': url + '#webpage', url, name: page.title,
    ...(description ? {description} : {}),
    inLanguage: page.locale, isPartOf: {'@id': websiteId},
    ...(trail.length ? {breadcrumb: {'@id': url + '#breadcrumb'}} : {}),
  };
  const graph = [
    {'@type': 'Organization', '@id': organizationId, name: 'Hive Vault Arc', url: origin + '/'},
    {'@type': 'WebSite', '@id': websiteId, url: origin + '/', name: 'Hive Vault Arc', publisher: {'@id': organizationId}},
    webpage,
  ];
  if (trail.length) graph.push({
    '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.label, item: canonical(item.path),
    })),
  });
  if (page.collection && page.type !== 'caseStudy' && page.authors?.length && dateValue(page.publishedAt)) graph.push({
    '@type': 'Article', '@id': url + '#article', mainEntityOfPage: {'@id': webpage['@id']},
    headline: page.title, description, inLanguage: page.locale, datePublished: page.publishedAt,
    ...(dateValue(page.modifiedAt) ? {dateModified: page.modifiedAt} : {}),
    ...(page.image ? {image: page.image} : {}),
    author: page.authors.map(person => person.name === 'Hive Vault Arc' ? {'@id': organizationId} : {
      '@type': person.kind === 'team' ? 'Organization' : 'Person',
      name: person.name, ...(person.url ? {url: person.url} : {}),
    }),
    publisher: {'@id': organizationId},
  });
  return {'@context': 'https://schema.org', '@graph': graph};
}

function renderShell(page, body, trail) {
  const url = canonical(page.path);
  const copy = labels[page.locale];
  const schema = JSON.stringify(structuredData(page, trail)).replace(/</g, '\\u003c');
  const alternateTags = (page.noIndex ? [] : page.alternates).map(variant =>
    '<link rel="alternate" hreflang="' + variant.locale + '" href="' + escapeHtml(canonical(variant.path)) + '">').join('');
  const languageLinks = page.alternates.filter(variant => variant.locale !== page.locale).map(variant =>
    '<a lang="' + variant.locale + '" href="' + escapeHtml(encodeURI(variant.path)) + '">' +
    languageLabels[variant.locale] + '</a>').join(' ');
  const visibleTrail = trail.length
    ? '<nav class="hva-editorial-breadcrumb"><ol>' + trail.map((item, index) =>
        '<li>' + (index === trail.length - 1 ? escapeHtml(item.label) : link(encodeURI(item.path), item.label)) + '</li>').join('') + '</ol></nav>'
    : '';
  const brand = page.locale === 'en' ? link('/', 'Hive Vault Arc') : '<span>Hive Vault Arc</span>';
  const title = escapeHtml(page.seoTitle + ' | Hive Vault Arc');
  const description = escapeHtml(page.description || page.lead || page.title);
  return '<!doctype html><html lang="' + page.locale + '"' + (page.locale === 'ar' ? ' dir="rtl"' : '') + '><head>' +
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + title + '</title><meta name="description" content="' + description + '">' +
    '<link rel="canonical" href="' + escapeHtml(url) + '"><meta property="og:url" content="' + escapeHtml(url) + '">' +
    '<meta property="og:title" content="' + title + '"><meta property="og:description" content="' + description + '">' +
    (page.image ? '<meta property="og:image" content="' + escapeHtml(page.image) + '">' : '') +
    (page.noIndex ? '<meta name="robots" content="noindex, follow">' : '') + alternateTags +
    '<link rel="icon" href="/assets/images/hive-vault-arc-logo.png"><link rel="stylesheet" href="/assets/css/hva-launch-pages.css">' +
    '<script type="application/ld+json">' + schema + '</script></head>' +
    '<body class="hva-case-page hva-editorial-page"><a class="hva-case-skip" href="#main">' + copy.skip + '</a>' +
    '<header class="hva-case-header"><div class="hva-case-container">' + brand +
    (languageLinks ? '<nav>' + languageLinks + '</nav>' : '') + '</div></header>' +
    '<main id="main" tabindex="-1" class="hva-case-container">' + visibleTrail + body + '</main>' +
    '<footer class="hva-case-footer"><div class="hva-case-container">' + link('mailto:contact@hivevaultarc.com', 'contact@hivevaultarc.com') +
    '</div></footer></body></html>';
}

function renderEditorial(page, collections) {
  const copy = labels[page.locale];
  const details = page.sections.map(item => {
    switch (item.type) {
      case 'listSection': return items(item.items.map(escapeHtml));
      case 'headingSection': return '<h2>' + escapeHtml(item.content) + '</h2>';
      case 'subheadingSection': return '<h3>' + escapeHtml(item.content) + '</h3>';
      case 'pullquoteSection': return '<blockquote>' + paragraph(item.content) +
        (item.attribution ? '<cite>' + escapeHtml(item.attribution) + '</cite>' : '') + '</blockquote>';
      default: return paragraph(item.content);
    }
  }).join('');
  const reviewedDate = dateValue(page.lastReviewed);
  const byline = page.authors.length ? '<p>' + copy.authors + ' ' + bylineNames(page.authors) + '</p>' : '';
  const reviewed = page.reviewers.length && reviewedDate ? '<p>' + copy.reviewed + ': ' +
    bylineNames(page.reviewers) + ' · ' + time(reviewedDate) + '</p>' : '';
  const articleDates = [dateValue(page.publishedAt), dateValue(page.modifiedAt)].filter(Boolean);
  const primary = '<article><h1>' + escapeHtml(page.title) + '</h1>' + (page.status ? paragraph(page.status) : '') +
    '<div data-hva-primary-answer="' + page.answerKind + '">' +
    (page.question ? '<h2>' + escapeHtml(page.question) + '</h2>' : '') + paragraph(page.lead) + '</div>' +
    byline + (articleDates.length ? '<p>' + articleDates.map(time).join(' · ') + '</p>' : '') + reviewed +
    imageMarkup(page) +
    textSection(copy.problem, page.problem) + textSection(copy.scope, page.architecture) +
    section(copy.outcomes, items(page.outcomes.map(item => '<strong>' + escapeHtml(item.value + ' ' + item.label) +
      '</strong> ' + escapeHtml(item.context)))) + details +
    section(copy.takeaways, items(page.takeaways.map(escapeHtml))) +
    textSection(copy.method, page.methodology) + textSection(copy.limits, page.limitations) +
    section(copy.proof, items(page.evidence.map(source => link(source.url, source.label)))) +
    section(copy.questions, page.faqs.map(item => '<details><summary>' + escapeHtml(item.question) + '</summary>' + paragraph(item.answer) + '</details>').join('')) +
    section(copy.related, items(page.related.map(item => link(encodeURI(item.path), item.title) +
      (item.status ? ' · ' + escapeHtml(item.status) : '')))) +
    (page.cta ? '<p>' + link(page.cta.url, page.cta.label) + '</p>' : '') + '</article>';
  return renderShell(page, primary, breadcrumbs(page, collections));
}

function renderCollection(route, locale, type, pages, noIndex = false) {
  const copy = labels[locale];
  const title = type === 'caseStudy' ? copy.cases : copy.insights;
  const body = '<h1>' + escapeHtml(title) + '</h1>' + pages.map(page =>
    '<article><h2>' + link(encodeURI(page.path), page.title) + '</h2>' +
    (page.status ? paragraph(page.status) : '') + paragraph(page.lead) + imageMarkup(page, true) + '</article>').join('');
  return renderShell({path: route, locale, title, seoTitle: title, alternates: [], noIndex}, body, []);
}

module.exports = {renderEditorial, renderCollection, escapeHtml, canonical};

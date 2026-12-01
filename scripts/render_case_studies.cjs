const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const studies = require('../content/case-studies.json');
const root = path.join(__dirname, '..', 'public');
const origin = 'https://hivevaultarc.com';
assert(studies.length > 0, 'Publish at least one case study');
const stylesheet = '<link rel="stylesheet" href="/assets/css/hva-launch-pages.css">';
const en = { cases: 'Case studies', home: 'Home', about: 'About', insight: 'Insights', contact: 'Contact', careers: 'Careers', language: 'Français', prefix: '', privacy: 'Privacy', legal: 'Legal' };
const fr = { cases: 'Études de cas', home: 'Accueil', about: 'À propos', insight: 'Articles', contact: 'Contact', careers: 'Carrières', language: 'English', prefix: '/fr', privacy: 'Confidentialité', legal: 'Mentions légales' };
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char]);
const write = (file, content) => fs.writeFileSync(path.join(root, file), content);
const detailPath = project => '/cases/' + project.slug;
const slugs = new Set();

for (const project of studies) {
  const {slug, title, status, source, summary, challenge, solution, hero, logo, images, metrics, galleryImage} = project;
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && !slugs.has(slug), 'Invalid or duplicate case slug: ' + slug);
  slugs.add(slug);
  for (const value of [title, status, summary, challenge, solution]) assert(typeof value === 'string' && value.trim(), 'Missing copy for ' + slug);
  assert.equal(source, origin + '/case-studies/' + slug);
  if (project.testimonial) assert(new URL(project.testimonial).origin === 'https://cdn.sanity.io' && project.quote && project.attribution, 'Invalid testimonial for ' + slug);
  for (const asset of [hero, ...images, ...(logo ? [logo] : []), {...hero, path: galleryImage}]) {
    assert(/^\/assets\/images\/case-studies\/[\w-]+\.webp$/.test(asset.path) && fs.existsSync(path.join(root, asset.path.slice(1))), 'Missing case asset: ' + asset.path);
    assert(Number.isInteger(asset.width) && asset.width > 0 && Number.isInteger(asset.height) && asset.height > 0 && asset.alt.trim(), 'Invalid image metadata: ' + asset.path);
  }
  for (const metric of metrics) {
    assert(['System scope', 'HVA-reported result'].includes(metric.label), 'Unapproved metric classification for ' + slug);
    assert(metric.title && metric.value && metric.description, 'Incomplete metric for ' + slug);
    if (/demonstration|illustrative workflow/i.test(status)) assert.equal(metric.label, 'System scope');
  }
}

function shell(language, route, title, description, body, preview, alternate) {
  const {prefix} = language;
  const other = alternate || (prefix ? '/cases.html' : '/fr/cases.html');
  const languageLabel = route.startsWith('/cases/') ? 'Études de cas en français' : language.language;
  const navigation = [[prefix || '/', language.home], [prefix + '/about-us.html', language.about], [prefix + '/cases.html', language.cases], [prefix + '/blog.html', language.insight], [prefix + '/career.html', language.careers], [prefix + '/contacts.html', language.contact], [other, languageLabel]];
  const links = navigation.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');
  const pageTitle = escape(title + ' | Hive Vault Arc');
  return `<!doctype html>
<html lang="${prefix ? 'fr' : 'en'}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${pageTitle}</title><meta name="description" content="${escape(description)}">
<link rel="canonical" href="${origin + route}"><meta property="og:title" content="${pageTitle}">
<meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${origin + (preview || '/assets/images/hive-vault-arc-logo.png')}">
<link rel="icon" href="/assets/images/hive-vault-arc-logo.png">
${stylesheet}
</head>
<body class="hva-case-page">
<a class="hva-case-skip" href="#main">${prefix ? 'Aller au contenu' : 'Skip to content'}</a>
<header class="hva-case-header"><div class="hva-case-container"><a href="${prefix || '/'}"><img src="/assets/images/HVAlogo.svg" width="108" height="55" alt="Hive Vault Arc"></a><nav class="hva-case-desktop" aria-label="${prefix ? 'Navigation principale' : 'Main navigation'}">${links}</nav><details class="hva-case-menu"><summary>Menu</summary><nav aria-label="${prefix ? 'Navigation principale' : 'Main navigation'}">${links}</nav></details></div></header>
<main id="main" tabindex="-1" class="hva-case-container">${body}</main>
<footer class="hva-case-footer"><div class="hva-case-container"><a href="mailto:contact@hivevaultarc.com">contact@hivevaultarc.com</a><a href="${prefix}/policy.html">${language.privacy}</a><a href="${prefix}/legal.html">${language.legal}</a></div></footer>
</body>
</html>
`;
}

const gallery = studies.map(project => ({
  image: project.galleryImage,
  alt: project.hero.alt,
  title: project.client || project.title,
  description: /demonstration|illustrative workflow/i.test(project.status) ? project.status + '. ' + project.summary : project.summary,
  status: project.status,
  link: detailPath(project) + '.html',
  ...(project.logo && {
    logo: project.logo.path,
    logoSurface: project.logoSurface || 'light',
    logoShape: project.logo.width / project.logo.height < 1.5 ? 'square' : 'wide',
  }),
}));
write('assets/js/hva-case-gallery-data.mjs', `export default ${JSON.stringify(gallery)};
`);

function packNumber(value, bytes) {
  const data = Buffer.alloc(bytes);
  data.writeUIntBE(value, 0, bytes);
  return data;
}

function packString(value) {
  const bytes = Buffer.from(value);
  return Buffer.concat([packNumber(bytes.length, 4), bytes]);
}

function cmsRecord(project, index) {
  const { hero } = project;
  const fields = {
    id: project.slug,
    RZZRO2HiO: project.slug,
    lDnnZwYtc: project.client || project.title,
    jTEw_8Fhj: project.summary,
    QcwNKNQdS: project.status,
    H7Fdg56_d: project.industry,
    FVkR_G1E4: project.challenge,
    lY5nsFlww: project.solution,
    ni9bPned2: project.modules.join(', '),
    VenL8OWL5: { src: hero.path, pixelWidth: hero.width, pixelHeight: hero.height, alt: hero.alt },
    nextItemId: studies[(index + 1) % studies.length].slug,
    previousItemId: studies[(index + studies.length - 1) % studies.length].slug,
  };
  const entries = Object.entries(fields);
  return Buffer.concat([packNumber(entries.length, 2), ...entries.flatMap(([key, value]) => [
    packString(key),
    // Framer's field encoding: tag 12 is a string, 10 is a JSON responsive image.
    typeof value === 'string' ? Buffer.concat([Buffer.of(12), packString(value)]) : Buffer.concat([Buffer.of(10), packString(JSON.stringify(value))]),
  ])]);
}

write('assets/animate/published-cases.framercms', Buffer.concat([packNumber(studies.length, 4), ...studies.map(cmsRecord)]));
const adapter = fs.readFileSync(path.join(__dirname, 'published_case_content.js'), 'utf8');
const brandFile = 'assets/js/brand-theme.js';
const brand = fs.readFileSync(path.join(root, brandFile), 'utf8');
const start = '/* Published case content start */';
const end = '/* Published case content end */';
const block = start + 'const PUBLISHED_CASES=' + JSON.stringify(studies) + ';\n' + adapter + end;
const startIndex = brand.indexOf(start);
const endIndex = brand.indexOf(end);
assert(startIndex !== -1 && endIndex > startIndex, 'Published case content insertion point missing');
write(brandFile, brand.slice(0, startIndex) + block + brand.slice(endIndex + end.length));

function renderDetailCopy(html, project) {
  const replaceText = (source, container, tag, value, tooltip) => {
    const pattern = new RegExp(`(<div class="${container}"[^>]*>(?:<!--\\$-->)?(?:<h5[^>]*>[^<]*</h5>)?)(<${tag}\\b[^>]*>)[^<]*(</${tag}>)`, 'g');
    return source.replace(pattern, (_, wrapper, open, close) =>
      wrapper + (tooltip ? open.replace(/\s+title="[^"]*"/, '').replace(/>$/, ` title="${escape(tooltip)}">`) : open) + escape(value) + close);
  };
  html = replaceText(html, 'framer-n6bf18', 'p', project.summary);
  html = replaceText(html, 'framer-76q1s6', 'p', project.challenge);
  html = replaceText(html, 'framer-2arhoz', 'p', project.solution);
  const cards = [
    ['framer-nux4u3-container', 'framer-1h6prw9'],
    ['framer-uf9deo-container', 'framer-1ep5b2f'],
    ['framer-1oq2i9-container', 'framer-9jhrcd'],
  ];
  for (const [index, [value, title]] of cards.entries()) {
    const metric = project.metrics[index];
    html = replaceText(html, value, 'span', metric?.value || '');
    html = replaceText(html, title, 'p', metric?.title || '', metric && metric.label + ': ' + metric.description);
  }
  return html;
}

const navigationCard = /(<div class="framer-(1rwb3zg|1uuejab)-container"[^>]*><!--\$-->)(<a\b[^>]*>)([\s\S]*?)<\/a>/g;

function renderNavigation(html, index) {
  const template = [...html.matchAll(navigationCard)].find(([, , slot]) => slot === '1uuejab')?.[4];
  assert(template?.includes('framer-q53743'), 'Missing case navigation template');
  return html.replace(navigationCard, (_, wrapper, slot, anchor, content) => {
    const previous = slot === '1rwb3zg';
    const project = studies[(index + studies.length + (previous ? -1 : 1)) % studies.length];
    const direction = previous ? 'Previous case' : 'Next case';
    const name = escape(project.client || project.title);
    const card = anchor.replace(/\s+(?:href|aria-label)="[^"]*"/g, '')
      .replace(/>$/, ` href="${detailPath(project)}.html" aria-label="${direction}: ${name}">`);
    const body = (content.includes('framer-q53743') ? content : template)
      .replace(/(<div class="framer-1kh04rz"[^>]*><p[^>]*>)[^<]*(<\/p>)/g, (_, open, close) => open + direction + close)
      .replace(/(<div class="framer-18n9l68"[^>]*><p[^>]*>)[^<]*(<\/p>)/g, (_, open, close) => open + name + close)
      .replace(/<img\b[^>]*>/g, image => image
        .replace(/\s+(?:srcset|sizes)="[^"]*"/g, '')
        .replace(/\bsrc="[^"]*"/, `src="${project.hero.path}"`)
        .replace(/\balt="[^"]*"/, `alt="${escape(project.hero.alt)}"`)
        .replace(/\bwidth="[^"]*"/, `width="${project.hero.width}"`)
        .replace(/\bheight="[^"]*"/, `height="${project.hero.height}"`));
    return wrapper + card + body + '</a>';
  });
}

for (const [index, project] of studies.entries()) {
  const file = detailPath(project).slice(1) + '.html';
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const style = '<style data-hva-case-initial data-case-source="' + escape(project.source) + '">body{--hva-case-image:url("' + project.hero.path + '")}</style>';
  const updated = html.replace(/<style data-hva-case-initial(?:\s[^>]*)?>[\s\S]*?<\/style>/g, '').replace('</head>', style + '</head>');
  const title = escape(project.title + ' | Hive Vault Arc');
  const rendered = updated.replace(/<title>[\s\S]*?<\/title>/i, () => '<title>' + title + '</title>')
    .replace(/<meta\b[^>]*>/g, tag => {
      const field = /(?:name|property)="(description|og:title|og:description|og:image|twitter:title|twitter:description|twitter:image)"/i.exec(tag)?.[1];
      if (!field) return tag;
      const value = field.endsWith('title') ? title : field.endsWith('image') ? origin + project.hero.path : escape(project.summary);
      return tag.replace(/content="[^"]*"/i, () => 'content="' + value + '"');
    });
  write(file, renderDetailCopy(renderNavigation(rendered, index), project).replace(/brand-theme\.js\?v=\d+/g, 'brand-theme.js?v=27').replace(/brand-theme\.css\?v=\d+/g, 'brand-theme.css?v=42'));
}

module.exports = { shell, en, fr };

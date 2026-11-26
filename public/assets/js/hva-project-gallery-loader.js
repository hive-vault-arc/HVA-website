import projects from "./hva-case-gallery-data.mjs";
// Load the React/WebGL island only as the existing gallery approaches the viewport.
const selector = '.framer-b0D5J > [data-hva-project-gallery]';
for (const href of ['/assets/css/hva-project-gallery-layout.css', '/assets/js/hva-project-gallery.css']) {
  const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; document.head.append(link);
}
const hosts = new Set();
const mounted = new Map();
let modulePromise;
function fallback(host) {
  const grid = document.createElement('div');
  grid.className = 'hva-project-fallback';
  grid.setAttribute('aria-label', 'Published project interfaces');
  projects.forEach(project => {
    const link = document.createElement('a');
    link.href = project.link;
    link.setAttribute('aria-label', project.title + ' — ' + project.status);
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.alt;
    img.width = 800; img.height = 600;
    img.loading = 'lazy'; img.decoding = 'async';
    link.append(img);
    grid.append(link);
  });
  host.append(grid);
}
const visibility = new IntersectionObserver(entries => entries.forEach(async entry => {
  const host = entry.target;
  if (!entry.isIntersecting || !host.getBoundingClientRect().width || mounted.has(host)) return;
  // Reduced motion and data-saving preferences use the static preview instead of a GPU scene.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
  const pending = Symbol();
  mounted.set(host, pending);
  try {
    const module = await (modulePromise ||= import('./hva-project-gallery.js'));
    if (mounted.get(host) !== pending) return;
    if (!host.isConnected || !host.getBoundingClientRect().width) { mounted.delete(host); return; }
    const island = document.createElement('div');
    island.className = 'hva-project-island';
    host.append(island);
    try {
      mounted.set(host, module.mount(island));
    } catch (error) {
      island.remove();
      throw error;
    }
  } catch {
    if (mounted.get(host) === pending) mounted.delete(host);
    console.warn('Project gallery unavailable; showing interface previews.');
  }
}), {rootMargin: '120px 0px', threshold: 0});
function addClientLogos(host) {
  const target = host.parentElement.querySelector('.framer-1nzmsjc');
  if (!target || target.querySelector('.hva-case-logo-strip')) return;
  const strip = document.createElement('div');
  strip.className = 'hva-case-logo-strip';
  const track = document.createElement('div');
  track.className = 'hva-case-logo-track';
  const group = document.createElement('div');
  group.className = 'hva-case-logo-group';
  for (const project of projects.filter(project => project.logo)) {
    const image = document.createElement('img');
    image.className = 'hva-case-logo-mark';
    image.dataset.surface = project.logoSurface;
    image.src = project.logo;
    image.alt = project.title;
    image.loading = 'lazy';
    image.decoding = 'async';
    group.append(image);
  }
  const duplicate = group.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  track.append(group, duplicate, duplicate.cloneNode(true));
  strip.append(track);
  target.append(strip);
}

function initialize(host) {
  if (hosts.has(host)) return;
  hosts.add(host);
  host.dataset.hvaProjectGallery = 'true';
  host.replaceChildren();
  fallback(host);
  addClientLogos(host);
  visibility.observe(host);
}

function unmount(host) {
  const dispose = mounted.get(host);
  if (typeof dispose === 'function') dispose();
  mounted.delete(host);
  host.querySelector('.hva-project-island')?.remove();
}

document.querySelectorAll(selector).forEach(initialize);
new MutationObserver(records => {
  let removedElements = false;
  for (const {addedNodes, removedNodes} of records) {
    for (const node of addedNodes) {
      if (node.nodeType !== 1 || node.closest('.hva-project-island,.hva-project-fallback')) continue;
      if (node.matches(selector)) initialize(node);
      else node.querySelectorAll(selector).forEach(initialize);
    }
    removedElements ||= [...removedNodes].some(node => node.nodeType === 1);
  }
  if (!removedElements) return;
  for (const host of hosts) {
    if (host.isConnected) continue;
    visibility.unobserve(host);
    hosts.delete(host);
    unmount(host);
  }
}).observe(document.body, {childList:true, subtree:true});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    for (const host of mounted.keys()) {
      if (host.getBoundingClientRect().width) continue;
      unmount(host);
      visibility.unobserve(host);
      visibility.observe(host);
    }
  }, 200);
}, {passive:true});

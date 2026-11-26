// Load the React/WebGL island only as the existing gallery approaches the viewport.
const selector = '.framer-b0D5J > .framer-cbw253';
for (const href of ['/assets/css/hva-project-gallery-layout.css', '/assets/js/hva-project-gallery.css']) {
  const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; document.head.append(link);
}
const hosts = new Set();
const mounted = new Map();
let modulePromise;
const projects = [["/assets/images/case-studies/top-tier-crm-transformation-program-real-estate-operations-gallery.webp", "ImmoWorld performance dashboard showing lead, deal and activity reporting."], ["/assets/images/case-studies/premium-advice-training-keepzen-digital-academy-gallery.webp", "Premium Advice & Training learner workspace showing course access and progress."], ["/assets/images/case-studies/tarik-rami-immobilier-gallery.webp", "Tarik Rami Immobilier opportunities workspace showing pipeline stages, owners and next actions."], ["/assets/images/case-studies/healthcare-ai-receptionist-crm-gallery.webp", "AI receptionist appointments workspace showing administrative scheduling and staff handoff controls."], ["/assets/images/case-studies/multilingual-whatsapp-ai-agent-gallery.webp", "Two ImmoWorld WhatsApp phone screens showing French and Dutch lead workflows in Tangier"]];
function fallback(host) {
  const grid = document.createElement('div');
  grid.className = 'hva-project-fallback';
  grid.setAttribute('aria-label', 'Published project interfaces');
  projects.forEach(([file, title]) => {
    const img = document.createElement('img');
    img.src = file;
    img.alt = `${title} — interface concept`;
    img.width = 800; img.height = 600;
    img.loading = 'lazy'; img.decoding = 'async';
    grid.append(img);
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
function initialize(host) {
  if (hosts.has(host)) return;
  hosts.add(host);
  host.dataset.hvaProjectGallery = 'true';
  host.replaceChildren();
  fallback(host);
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

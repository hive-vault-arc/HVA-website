function hvaStaticPage(pathname) {
  return /^\/(?:fr\/)?(?:cases|career|blog|legal|policy|terms)(?:\/|\.html$|$)/.test(pathname);
}

// These pages are rendered by the HVA build and should use document navigation.
window.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest?.('a[href]');
  if (!link || link.origin !== location.origin || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
  if (!hvaStaticPage(link.pathname)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  location.assign(link.href);
}, true);

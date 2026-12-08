/** Returns target/rel attributes for external links; in-page anchors and tel/mailto stay as they are. */
export function linkProps(href = '') {
  if (/^https?:\/\//i.test(href)) {
    return { target: '_blank', rel: 'noopener noreferrer' };
  }
  return {};
}

/** Smoothly scrolls to an in-page anchor and updates the URL hash (accordions listen to it). */
export function goToAnchor(hash) {
  if (!hash || !hash.startsWith('#')) return;
  if (window.location.hash === hash) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = hash;
  }
}

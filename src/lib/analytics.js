/**
 * GA4 helpers. The gtag.js snippet lives in index.html; these are no-ops when
 * it hasn't loaded (blocked, SSR/prerender, dev without network).
 */
export const track = (name, params) => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
};

const areaOf = (el) => (el.closest('header') ? 'header' : el.closest('footer') ? 'footer' : 'body');

/**
 * One delegated listener covers every contact / tel: / kakao link site-wide,
 * so individual buttons don't need wiring. Returns a cleanup function.
 */
export const installClickTracking = () => {
  const onClick = (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const location = `${window.location.pathname} · ${areaOf(a)}`;
    if (href.startsWith('tel:')) track('phone_click', { location });
    else if (/kakao/i.test(href)) track('kakao_click', { location });
    else if (/^\/contact(\?|#|$)/.test(href)) {
      track('contact_click', { location, label: a.textContent.trim().slice(0, 40) });
    }
  };
  document.addEventListener('click', onClick, { capture: true });
  return () => document.removeEventListener('click', onClick, { capture: true });
};

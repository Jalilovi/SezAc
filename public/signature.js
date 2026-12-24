// Cosmetic Sezar Labs opening signature. Never gates app or auth readiness.
const sessionKey = 'sezac-signature-seen';

export function shouldShowSignature({ href, seen, hidden, reduced }) {
  const url = new URL(href);
  return !seen && !hidden && !reduced && !url.search &&
    (url.hash === '' || url.hash === '#/');
}

export function startSignature(href) {
  const mark = document.getElementById('sezar-signature');
  if (!mark) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let seen;
  try { seen = sessionStorage.getItem(sessionKey); } catch { return; }
  if (!shouldShowSignature({ href, seen, hidden: document.hidden, reduced: motion.matches })) return;
  try { sessionStorage.setItem(sessionKey, '1'); } catch { return; }

  const controller = new AbortController();
  const { signal } = controller;
  let deadline;
  const dismiss = () => {
    clearTimeout(deadline);
    controller.abort();
    mark.hidden = true;
    document.documentElement.classList.remove('sezar-signature-active');
  };
  mark.addEventListener('animationend', event => {
    if (event.target === mark && event.animationName === 'sezar-signature-out') dismiss();
  }, { signal });
  // Input and navigation always take precedence over the decorative overlay.
  window.addEventListener('pointerdown', dismiss, { capture: true, signal });
  window.addEventListener('keydown', dismiss, { capture: true, signal });
  window.addEventListener('hashchange', dismiss, { signal });
  window.addEventListener('pagehide', dismiss, { signal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) dismiss();
  }, { signal });
  motion.addEventListener('change', event => {
    if (event.matches) dismiss();
  }, { signal });

  document.documentElement.classList.add('sezar-signature-active');
  mark.hidden = false;
  // CSS is authoritative; a missing/cancelled animation can never keep the veil open.
  deadline = setTimeout(dismiss, 1800);
}

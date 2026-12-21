// Application installable : service worker + bouton « Installer » (page Réglages).
(() => {
  if ('serviceWorker' in navigator) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  const box = document.getElementById('installBox');
  if (!box) return;
  const show = (id) => { for (const el of box.querySelectorAll('[data-pwa]')) el.hidden = el.dataset.pwa !== id; };
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (standalone) { show('done'); return; }
  show(ios ? 'ios' : 'other');

  let deferred = null;
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e;
    show('button');
  });
  box.querySelector('#installBtn').addEventListener('click', async () => {
    if (!deferred) return;
    deferred.prompt();
    const { outcome } = await deferred.userChoice;
    deferred = null;
    if (outcome === 'accepted') show('done');
  });
  addEventListener('appinstalled', () => show('done'));
})();

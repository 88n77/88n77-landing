// Meta Pixel for 88n77.com: page views, plus "Contact" when someone opens a Telegram or mail link.
// Runs only on the live domain, so local previews do not pollute the stats.
(() => {
  if (!/(^|\.)88n77\.com$/.test(location.hostname)) return;
  const PIXEL = '1185250497241419';

  // Meta's own bootstrap, unrolled: calls made before fbevents.js arrives wait in the queue
  const fbq = window.fbq = function () { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
  if (!window._fbq) window._fbq = fbq;
  fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = [];
  const s = document.createElement('script');
  s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.append(s);
  fbq('init', PIXEL);
  fbq('track', 'PageView');

  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const h = a.getAttribute('href') || '';
    const channel = /\/\/t\.me\//.test(h) ? 'telegram' : h.startsWith('mailto:') ? 'mail' : '';
    if (channel) fbq('track', 'Contact', { content_name: channel, content_category: location.pathname });
  }, true);
})();

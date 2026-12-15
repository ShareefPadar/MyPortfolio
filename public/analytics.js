/**
 * Analytics for every era: Google Analytics 4 and Microsoft Clarity. The 1995 Next.js app (app/layout.tsx) and the
 * static era pages (era-system/scripts/build-site.mjs) both load this one file, so every year is measured the same way.
 *
 * What it records, beyond GA's own page views, scrolls, outbound clicks and downloads:
 * - era: the year on screen (<html data-era>, the Next.js app is 1995). GA gets it on every event (event parameter
 *   `era`) and as the user property `era` (the latest year they were in). Clarity gets the tag `era`.
 * - era_switch: a page load in a different year from the last one in this tab. Parameters `era_from`, `era_to` and
 *   `era_via` (menu, rail or shake, written by the switchers in sessionStorage "era-via"; anything else is "other").
 * - contact: a click on the email, LinkedIn or résumé link. Parameter `method` (email, linkedin, resume).
 *
 * Only www.shareefpadar.com sends anything. Anywhere else (localhost, Vercel previews) it logs to the console instead.
 * Visit any page with ?notrack to stop counting this browser, and ?notrack=0 to count it again.
 */
(function () {
  var GA = 'G-FH9B5ZDHV0', CLARITY = 'vxyc83cupo';
  var live = /^(www\.)?shareefpadar\.com$/.test(location.hostname);

  try {
    var q = new URLSearchParams(location.search);
    if (q.has('notrack')) q.get('notrack') === '0' ? localStorage.removeItem('notrack') : localStorage.setItem('notrack', '1');
    if (localStorage.getItem('notrack')) return;
  } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
  var ga = live ? window.gtag : function () { console.info.apply(console, ['[analytics] gtag'].concat([].slice.call(arguments))); };
  var cl = live ? window.clarity : function () { console.info.apply(console, ['[analytics] clarity'].concat([].slice.call(arguments))); };

  var era = document.documentElement.getAttribute('data-era') || '1995';

  // config parameters go out with every event sent to this ID, page views included
  ga('js', new Date());
  ga('set', 'user_properties', { era: era });
  ga('config', GA, { era: era });
  cl('set', 'era', era);

  // A switch is a full page load in another year (every year link, and a shake, is a real navigation)
  var sw = null;
  try {
    var last = sessionStorage.getItem('era-last'), via = sessionStorage.getItem('era-via');
    sessionStorage.removeItem('era-via');
    if (last && last !== era) sw = { era_from: last, era_to: era, era_via: via || 'other' };
    sessionStorage.setItem('era-last', era);
  } catch (e) {}
  if (sw) {
    ga('event', 'era_switch', sw);
    cl('event', 'era_switch');
    cl('set', 'era_switched', 'yes');
    cl('set', 'era_via', sw.era_via);
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var method = /^mailto:/i.test(href) ? 'email'
      : /linkedin\.com\/in\//i.test(href) ? 'linkedin'
      : /resume\.pdf$/i.test(href) ? 'resume'
      : null;
    if (!method) return;
    ga('event', 'contact', { method: method });
    cl('event', 'contact_' + method);
  }, true);

  if (!live) return;
  // Load the tags once the page is idle, so they never hold up the first paint
  function load() {
    [
      'https://www.googletagmanager.com/gtag/js?id=' + GA,
      'https://www.clarity.ms/tag/' + CLARITY,
    ].forEach(function (src) {
      var s = document.createElement('script');
      s.async = true;
      s.src = src;
      document.head.appendChild(s);
    });
  }
  var idle = window.requestIdleCallback || function (f) { setTimeout(f, 1); };
  if (document.readyState === 'complete') idle(load);
  else addEventListener('load', function () { idle(load); });
})();

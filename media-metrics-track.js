/* Media Metrics tracking for the Support Central Quick Guides hub and standalone guide pages.
   Counts one video open per page load when the walkthrough starts playing, and each PDF link click.
   Fire-and-forget: never blocks playback or navigation. */
(function () {
  'use strict';
  var HIT = 'https://mediametrics.escosuave.com/api/hit';
  var path = location.pathname.replace(/\/index\.html$/, '/');
  var m = /\/liberty-supportcentral\/(?:([^\/]+)\/)?$/.exec(path);
  var seg = m ? (m[1] || '') : '';
  var source = seg ? 'standalone' : 'hub';
  var SLUGS = {
    'end-user': 'end-user',
    'equipment': 'equipment',
    'advisories': 'advisories',
    'drake-install': 'drake-install',
    'tech-audit': 'tech-audit',
    'esign-pads': 'esign-pads',
    'remote-access': 'remote-access',
    'fusion-check-printer': 'fusion-check-printer',
    'agent': 'agent'
  };
  var PDFS = {
    'Support_Central_End_User_Quick_Guide': 'end-user',
    'Equipment_Requirements_Quick_Guide': 'equipment',
    'Advisories_and_Updates_Quick_Guide': 'advisories',
    'Drake_Desktop_Install_Quick_Guide': 'drake-install',
    'Tech_Audit_Quick_Guide': 'tech-audit',
    'Electronic_Signature_Pads_Quick_Guide': 'esign-pads',
    'Remote_Access_Quick_Guide': 'remote-access',
    'Fusion_Check_Printer_Quick_Guide': 'fusion-check-printer',
    'Support_Central_Agent_Quick_Guide': 'agent'
  };

  function trackMediaOpen(slug, kind, src) {
    try {
      if (!slug || (kind !== 'video' && kind !== 'pdf')) return;
      var body = JSON.stringify({ slug: slug, kind: kind, source: src || source });
      if (navigator.sendBeacon) {
        if (navigator.sendBeacon(HIT, new Blob([body], { type: 'text/plain' }))) return;
      }
      if (window.fetch) fetch(HIT, { method: 'POST', body: body, keepalive: true, mode: 'cors', headers: { 'Content-Type': 'text/plain' } }).catch(function () {});
    } catch (_) {}
  }

  function pdfSlug(href) {
    var f = String(href || '').split(/[?#]/)[0].split('/').pop() || '';
    for (var k in PDFS) { if (f.indexOf(k) === 0) return PDFS[k]; }
    return '';
  }

  function init() {
    var slug = SLUGS[seg] || '';
    if (slug) {
      var v = document.querySelector('video');
      if (v) v.addEventListener('play', function () { trackMediaOpen(slug, 'video', 'standalone'); }, { once: true });
    }
    document.addEventListener('click', function (e) {
      try {
        var t = e.target;
        if (t && t.nodeType !== 1) t = t.parentNode;
        var a = t && t.closest ? t.closest('a[href]') : null;
        if (!a) return;
        var href = a.getAttribute('href') || '';
        if (!/\.pdf(\?|#|$)/i.test(href)) return;
        var s = pdfSlug(href) || slug;
        if (s) trackMediaOpen(s, 'pdf', source);
      } catch (_) {}
    }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

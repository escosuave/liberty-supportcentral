/*!
 * Support Central Quick Guides loader (GitHub Pages edition, v2)
 * Adds the glowing Quick Guides pill to the left of Submit a Ticket in the Support Central header,
 * and a compact Quick Guides button in the mobile header bar, left of the hamburger.
 * Opens Video Guides and PDF Guides trays (End User first, Agent Experience second) and the
 * in-window Video and PDF viewer. Pairs with quick-guide.css from the same folder.
 */
(function () {
  'use strict';
  if (window.__scQuickGuidesV2) return;
  window.__scQuickGuidesV2 = true;

  var HUB = 'https://escosuave.github.io/liberty-supportcentral';
  var GUIDES = {
    'end-user': {
      id: 'end-user', title: 'How Do I Submit Support Tickets &amp; Access <em>KB Articles?</em>', plain: 'How Do I Submit Support Tickets & Access KB Articles?', name: 'How Do I Submit Support Tickets &amp; Access KB Articles?',
      videoDesc: '6:27 walkthrough', pdfDesc: '14-page illustrated guide',
      cardDesc: 'Sign in, search the Knowledge Base, submit Tech Support and Tax Support tickets, and track them to resolution.',
      video: 'https://media.escosuave.com/support-central-end-user-tour-v5.mp4',
      captions: HUB + '/captions/support-central-end-user-tour-v6.vtt',
      pdf: HUB + '/guides/Support_Central_End_User_Quick_Guide_v4.pdf', page: HUB + '/end-user/'
    },
    'equipment': {
      id: 'equipment', title: 'Equipment Requirements', plain: 'Equipment Requirements', name: 'Equipment Requirements',
      videoDesc: '4:21 overview', pdfDesc: '7-page US &amp; Canada checklist',
      cardDesc: 'The standard tax office hardware stack for U.S. and Canada offices, and what not to buy.',
      video: 'https://media.escosuave.com/equipment-requirements-tour-v2.mp4',
      captions: HUB + '/captions/equipment-requirements-tour-v2.vtt',
      pdf: HUB + '/guides/Equipment_Requirements_Quick_Guide_v2.pdf', page: HUB + '/equipment/'
    },
    'advisories': {
      id: 'advisories', title: 'How Do I Use <em>Advisories &amp; Updates?</em>', plain: 'How Do I Use Advisories & Updates?', name: 'How Do I Use Advisories &amp; Updates?',
      videoDesc: '3:08 walkthrough', pdfDesc: '6-page illustrated guide',
      cardDesc: 'Find the Advisories and Updates panel, read the color-coded badges, and check alerts before you open a ticket.',
      video: 'https://media.escosuave.com/advisories-and-updates-tour-v3.mp4',
      captions: HUB + '/captions/advisories-and-updates-tour-v4.vtt',
      pdf: HUB + '/guides/Advisories_and_Updates_Quick_Guide_v2.pdf', page: HUB + '/advisories/'
    },
    'drake-install': {
      id: 'drake-install', title: 'How Do I Install <em>Drake Desktop?</em>', plain: 'How Do I Install Drake Desktop?', name: 'How Do I Install Drake Desktop?',
      videoDesc: '9:11 walkthrough', pdfDesc: '14-page illustrated guide',
      cardDesc: 'Find your Drake account numbers, download the official Liberty installer, and set up Drake for a standalone or networked office.',
      video: 'https://media.escosuave.com/drake-desktop-install-tour-v3.mp4',
      captions: HUB + '/captions/drake-desktop-install-tour-v4.vtt',
      pdf: HUB + '/guides/Drake_Desktop_Install_Quick_Guide_v1.pdf', page: HUB + '/drake-install/'
    },
    'tech-audit': {
      id: 'tech-audit', title: 'How Do I Request a <em>Tech Audit?</em>', plain: 'How Do I Request a Tech Audit?', name: 'How Do I Request a Tech Audit?',
      videoDesc: '3:57 walkthrough', pdfDesc: '8-page illustrated guide',
      cardDesc: 'See why an annual Tech Audit matters, compare a Self-Audit with a Guided Tech Audit, and know what to expect.',
      video: 'https://media.escosuave.com/tech-audit-tour-v2.mp4',
      captions: HUB + '/captions/tech-audit-tour-v2.vtt',
      pdf: HUB + '/guides/Tech_Audit_Quick_Guide_v1.pdf', page: HUB + '/tech-audit/'
    },
    'esign-pads': {
      id: 'esign-pads', title: 'How Do I Install <em>Electronic Signature Pads?</em>', plain: 'How Do I Install Electronic Signature Pads?', name: 'How Do I Install Electronic Signature Pads?',
      videoDesc: '7:34 walkthrough', pdfDesc: '11-page illustrated guide',
      cardDesc: 'Install Standard HSB and BSB Topaz signature pads, add the Chrome extension, and test the pad before you use it.',
      video: 'https://media.escosuave.com/electronic-signature-pads-tour-v3.mp4',
      captions: HUB + '/captions/electronic-signature-pads-tour-v3.vtt',
      pdf: HUB + '/guides/Electronic_Signature_Pads_Quick_Guide_v1.pdf', page: HUB + '/esign-pads/'
    },
    'remote-access': {
      id: 'remote-access', title: 'How Do I Grant <em>Remote Access</em> to Support Agents?', plain: 'How Do I Grant Remote Access to Support Agents?', name: 'How Do I Grant Remote Access to Support Agents?',
      videoDesc: '4:45 walkthrough', pdfDesc: '8-page illustrated guide',
      cardDesc: 'Download Support Central Remote, share your 9-digit session code, and close the window when the agent is done.',
      video: 'https://media.escosuave.com/remote-access-tour-v1.mp4',
      captions: HUB + '/captions/remote-access-tour-v2.vtt',
      pdf: HUB + '/guides/Remote_Access_Quick_Guide_v1.pdf', page: HUB + '/remote-access/'
    },
    'agent': {
      id: 'agent', title: 'Support Central Agent Experience', plain: 'Support Central Agent Experience', name: 'Support Central Agent Experience',
      videoDesc: '5:48 Agent Workspace tour', pdfDesc: '10-page Agent Workspace guide',
      cardDesc: 'Find your work in the Agent Workspace, request a Support Central license, and handle tickets the Liberty way.',
      video: 'https://media.escosuave.com/support-central-agent-tour-v3.mp4',
      captions: HUB + '/captions/support-central-agent-tour-v3.vtt',
      pdf: HUB + '/guides/Support_Central_Agent_Quick_Guide_v1.pdf', page: HUB + '/agent/'
    },
    'fusion-check-printer': {
      id: 'fusion-check-printer', title: 'How do I install, configure, and print from the new <em>Fusion Check Printer App</em> (Formerly OCP)', plain: 'How do I install, configure, and print from the new Fusion Check Printer App (Formerly OCP)', name: 'How do I install, configure, and print from the new Fusion Check Printer App (Formerly OCP)',
      videoDesc: '6:01 walkthrough', pdfDesc: '8-page illustrated guide',
      cardDesc: 'Install and register Fusion Check Print, configure your local MICR printer, align a test check, print checks and PDF reports, and move computers yourself.',
      video: 'https://media.escosuave.com/fusion-check-printer-tour-v3.mp4',
      captions: HUB + '/captions/fusion-check-printer-tour-v2.vtt',
      pdf: HUB + '/guides/Fusion_Check_Printer_Quick_Guide_v2.pdf', page: HUB + '/fusion-check-printer/'
    }
  };
  var SECTIONS = [
    { label: 'End User', ids: ['end-user', 'equipment', 'advisories', 'drake-install', 'tech-audit', 'esign-pads', 'remote-access', 'fusion-check-printer'] },
    { label: 'Agent Experience', ids: ['agent'] }
  ];
  var ARTICLE_GUIDES = {
    '360059750513': 'end-user',
    '360058345973': 'equipment',
    '36789130948887': 'drake-install',
    '360058193954': 'tech-audit',
    '360057493593': 'esign-pads',
    '1500000073102': 'remote-access',
    '27768525967511': 'fusion-check-printer',
    '44899694201239': 'fusion-check-printer'
  };

  var IQ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>';
  var ICH = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>';
  var GO = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4"/></svg>';
  var IEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3h7v7"/><path d="M10 14L21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>';
  var IX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  var IPDFI = '<span class="es-ic pdf" aria-hidden="true"></span>';
  var IVIDI = '<span class="es-ic vid" aria-hidden="true"></span>';

  /* Media Metrics (mediametrics.escosuave.com): fire-and-forget count of each Quick Guide
     video or PDF open. Never blocks or changes the viewer if the beacon is unavailable. */
  var MM_HIT = 'https://mediametrics.escosuave.com/api/hit';
  function trackMediaOpen(slug, kind, source) {
    try {
      if (!slug || (kind !== 'video' && kind !== 'pdf')) return;
      var body = JSON.stringify({ slug: slug, kind: kind, source: source || 'sc-loader' });
      if (navigator.sendBeacon) {
        if (navigator.sendBeacon(MM_HIT, new Blob([body], { type: 'text/plain' }))) return;
      }
      if (window.fetch) fetch(MM_HIT, { method: 'POST', body: body, keepalive: true, mode: 'cors', headers: { 'Content-Type': 'text/plain' } }).catch(function () {});
    } catch (_) {}
  }

  var hoverOK = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };
  var viewer = null;
  var activeMenu = null;
  var menus = [];
  var captionCache = {};

  function ensureFonts() {
    /* No-op since Dec 19, 2026 (Wave C2): the loader no longer injects a
       Google Fonts stylesheet on Support Central pages. The CSS font stacks
       fall back to system-ui, Segoe UI, sans-serif and Georgia, serif. */
  }

  /* Captions: the MP4 host does not send CORS headers, so a cross-origin <track> cannot load.
     Fetch the VTT (GitHub Pages allows it) and attach it as a same-origin blob instead. */
  function captionBlob(url) {
    if (!url || !window.fetch || !window.Blob || !(window.URL && URL.createObjectURL)) return Promise.resolve(null);
    if (!captionCache[url]) {
      captionCache[url] = fetch(url, { mode: 'cors', credentials: 'omit' })
        .then(function (r) { return r.ok ? r.text() : null; })
        .then(function (t) { return t ? URL.createObjectURL(new Blob([t], { type: 'text/vtt' })) : null; })
        .catch(function () { return null; });
    }
    return captionCache[url];
  }

  function makeViewer() {
    var root = document.createElement('div');
    root.className = 'es-md sc-qg-md';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Quick Guides');
    root.innerHTML =
      '<div class="es-md-bg"></div><div class="es-md-win" data-k="video">' +
      '<div class="es-md-bar"><div class="es-md-ttl"><span class="es-eye">Quick Guides</span><span class="es-md-site"></span></div>' +
      '<div class="es-md-tabs" role="tablist" aria-label="Guide format">' +
      '<button type="button" role="tab" data-k="video">' + IVIDI + '<span>Video Guide</span></button>' +
      '<button type="button" role="tab" data-k="pdf">' + IPDFI + '<span>PDF Guide</span></button>' +
      '</div>' +
      '<a class="es-md-ext" target="_blank" rel="noopener noreferrer">' + IEXT + '<span>Open in new tab</span></a>' +
      '<button class="es-md-x" type="button" aria-label="Close the guide">' + IX + '</button></div>' +
      '<div class="es-md-body"></div>' +
      '<div class="es-md-foot"><span></span></div></div>';
    document.body.appendChild(root);
    var win = root.querySelector('.es-md-win');
    var body = root.querySelector('.es-md-body');
    var ext = root.querySelector('.es-md-ext');
    var site = root.querySelector('.es-md-site');
    var foot = root.querySelector('.es-md-foot span');
    var tabs = root.querySelectorAll('.es-md-tabs button');
    var xb = root.querySelector('.es-md-x');
    var v = { root: root, on: false, cfg: null, kind: 'video', opener: null, t: 0, seq: 0 };

    function clear() {
      var m = body.querySelector('video');
      if (m) { try { m.pause(); } catch (e) {} m.removeAttribute('src'); try { m.load(); } catch (e) {} }
      var f = body.querySelector('iframe');
      if (f) f.src = 'about:blank';
      body.innerHTML = '';
      body.classList.remove('ready');
    }
    function render(kind) {
      var c = v.cfg;
      var seq = ++v.seq;
      v.kind = kind;
      win.setAttribute('data-k', kind);
      Array.prototype.forEach.call(tabs, function (t) {
        var on = t.getAttribute('data-k') === kind;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.classList.toggle('on', on);
        t.tabIndex = on ? 0 : -1;
      });
      clear();
      if (kind === 'video') {
        var vid = document.createElement('video');
        vid.controls = true;
        vid.setAttribute('playsinline', '');
        vid.preload = 'metadata';
        vid.setAttribute('aria-label', c.plain + ' video');
        vid.src = c.video;
        body.appendChild(vid);
        if (c.captions) {
          captionBlob(c.captions).then(function (blob) {
            if (!blob || seq !== v.seq || !vid.parentNode) return;
            var tk = document.createElement('track');
            tk.kind = 'captions';
            tk.label = 'English';
            tk.srclang = 'en';
            tk.src = blob;
            tk.setAttribute('default', '');
            vid.appendChild(tk);
            try { if (vid.textTracks && vid.textTracks[0]) vid.textTracks[0].mode = 'showing'; } catch (e) {}
          });
        }
        var pr = vid.play && vid.play();
        if (pr && pr.catch) pr.catch(function () {});
        ext.href = c.video;
        foot.textContent = 'Trouble playing it? Use Open in new tab.';
      } else {
        var ld = document.createElement('div');
        ld.className = 'es-md-ld';
        ld.innerHTML = '<i></i>';
        body.appendChild(ld);
        var fr = document.createElement('iframe');
        fr.className = 'es-md-pdf';
        fr.title = c.plain + ' PDF';
        fr.addEventListener('load', function () { if (seq === v.seq) body.classList.add('ready'); });
        setTimeout(function () { if (seq === v.seq) body.classList.add('ready'); }, 2500);
        fr.src = c.pdf + '#toolbar=1&navpanes=0&view=FitH';
        body.appendChild(fr);
        ext.href = c.pdf;
        foot.textContent = 'Not seeing every page? Use Open in new tab.';
      }
    }
    v.show = function (cfg, kind, opener, source) {
      clearTimeout(v.t);
      v.source = source || 'sc-loader';
      trackMediaOpen(cfg.id, kind === 'pdf' ? 'pdf' : 'video', v.source);
      closeMenus();
      v.cfg = cfg;
      v.opener = opener || null;
      site.innerHTML = cfg.title;
      root.setAttribute('aria-label', cfg.plain);
      v.on = true;
      render(kind === 'pdf' ? 'pdf' : 'video');
      root.classList.add('on');
      document.documentElement.classList.add('es-lock');
      setTimeout(function () { try { xb.focus(); } catch (e) {} }, 60);
    };
    v.hide = function () {
      if (!v.on) return;
      v.on = false;
      root.classList.remove('on');
      document.documentElement.classList.remove('es-lock');
      v.t = setTimeout(clear, 380);
      if (v.opener && v.opener.focus) try { v.opener.focus(); } catch (e) {}
    };
    root.querySelector('.es-md-bg').addEventListener('click', v.hide);
    xb.addEventListener('click', v.hide);
    Array.prototype.forEach.call(tabs, function (t) {
      t.addEventListener('click', function () {
        var k = t.getAttribute('data-k') === 'pdf' ? 'pdf' : 'video';
        if (v.on && v.cfg && v.kind !== k) trackMediaOpen(v.cfg.id, k, v.source);
        render(k);
      });
    });
    root.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !v.on) return;
      var f = Array.prototype.filter.call(root.querySelectorAll('button, a[href], video[controls]'), function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.addEventListener('keydown', function (e) {
      if (v.on && (e.key === 'Escape' || e.key === 'Esc')) { e.stopPropagation(); e.preventDefault(); v.hide(); }
    }, true);
    return v;
  }

  /* Media Metrics: count each Support Central Knowledge Base article open, once per page load,
     with the article id, title, and canonical Support Central URL. */
  var kbTracked = false;
  function cleanKbTitle(articleId) {
    var h = document.querySelector('h1.article-title') || document.querySelector('article h1') || document.querySelector('h1');
    var t = h && h.textContent ? h.textContent : (document.title || '');
    t = String(t).replace(/\s+/g, ' ').trim();
    t = t.replace(/\s+[\-|\u2013\u2014]\s+(Support Central|Liberty Tax.*)$/i, '').trim();
    if (!t) t = 'Article ' + articleId;
    return t.slice(0, 200);
  }
  function trackKbArticleView() {
    try {
      if (kbTracked) return;
      if (!/(^|\.)supportcentral\.libertytax\.net$/i.test(location.hostname)) return;
      var m = /\/hc\/[^\/]+\/articles\/(\d+)/.exec(location.pathname || '');
      if (!m) return;
      kbTracked = true;
      var id = m[1];
      var send = function () {
        try {
          var body = JSON.stringify({ kind: 'kb', article_id: id, title: cleanKbTitle(id), url: 'https://supportcentral.libertytax.net' + location.pathname });
          if (navigator.sendBeacon && navigator.sendBeacon(MM_HIT, new Blob([body], { type: 'text/plain' }))) return;
          if (window.fetch) fetch(MM_HIT, { method: 'POST', body: body, keepalive: true, mode: 'cors', headers: { 'Content-Type': 'text/plain' } }).catch(function () {});
        } catch (_) {}
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', send, { once: true });
      else send();
    } catch (_) {}
  }

  function openViewer(guideId, kind, opener, source) {
    var cfg = GUIDES[guideId] || GUIDES['end-user'];
    if (!viewer) viewer = makeViewer();
    viewer.show(cfg, kind, opener, source);
  }

  function itemHTML(kind, id) {
    var g = GUIDES[id];
    return '<li><button type="button" class="sc-qg-item" data-g="' + id + '" data-k="' + kind + '">' +
      '<span class="sc-qg-item-ic" aria-hidden="true">' + (kind === 'pdf' ? IPDFI : IVIDI) + '</span>' +
      '<span class="es-txt"><span class="sc-qg-item-name">' + g.name + '</span><span class="sc-qg-item-desc">' + (kind === 'pdf' ? g.pdfDesc : g.videoDesc) + '</span></span>' +
      '<span class="sc-qg-item-go" aria-hidden="true">' + GO + '</span>' +
      '</button></li>';
  }
  function trayHTML(kind, i, suffix) {
    var label = kind === 'pdf' ? 'PDF Guides' : 'Video Guides';
    var desc = kind === 'pdf' ? 'Read illustrated step-by-step guides' : 'Watch short walkthroughs';
    var trayId = 'sc-qg-tray-' + kind + (suffix || '');
    var inner = '';
    SECTIONS.forEach(function (s) {
      inner += '<div class="sc-qg-sec"><span>' + s.label + '</span><i aria-hidden="true"></i></div><ul class="sc-qg-items">';
      s.ids.forEach(function (id) { inner += itemHTML(kind, id); });
      inner += '</ul>';
    });
    return '<div class="sc-qg-tray" data-tray="' + kind + '">' +
      '<button type="button" class="es-gi sc-qg-tray-btn" aria-expanded="false" aria-controls="' + trayId + '" style="--i:' + i + '">' +
      '<span class="es-gi-tile" aria-hidden="true">' + (kind === 'pdf' ? IPDFI : IVIDI) + '</span>' +
      '<span class="es-txt"><span class="es-name">' + label + '</span><span class="es-desc">' + desc + '</span></span>' +
      '<span class="es-go sc-qg-tray-go" aria-hidden="true">' + GO + '</span>' +
      '</button>' +
      '<div class="sc-qg-tray-body" id="' + trayId + '"><div class="sc-qg-tray-in">' + inner + '</div></div>' +
      '</div>';
  }

  function closeMenus(except) {
    for (var i = 0; i < menus.length; i++) {
      if (menus[i] !== except) menus[i].close();
    }
    if (!except) activeMenu = null;
  }

  function findMount() {
    var mount = document.getElementById('sc-qg-mount');
    if (mount) return mount;
    var lists = document.querySelectorAll('ul.user-nav-list');
    for (var i = 0; i < lists.length; i++) {
      var list = lists[i];
      if (list.closest && list.closest('.nav-wrapper-mobile, .user-nav-mobile')) continue;
      var links = list.querySelectorAll('a');
      for (var j = 0; j < links.length; j++) {
        if ((links[j].textContent || '').replace(/\s+/g, ' ').trim() === 'Submit a Ticket') {
          var li = links[j].closest('li') || links[j];
          var m = document.createElement('li');
          m.className = 'sc-qg-nav-item';
          m.id = 'sc-qg-mount';
          li.parentNode.insertBefore(m, li);
          return m;
        }
      }
    }
    return null;
  }

  function mobileHeaderWrap() {
    var wrap = document.querySelector('.header .nav-wrapper-mobile') || document.querySelector('.nav-wrapper-mobile');
    if (wrap) return wrap;
    var header = document.querySelector('.header, header.header, header');
    if (!header) return null;
    var ham = header.querySelector('.menu-button-mobile, button[aria-controls="user-nav-mobile"], button.menu-button');
    return ham ? ham.parentNode : null;
  }

  function mobileAnchor(wrap) {
    if (!wrap) return null;
    var hamburger = wrap.querySelector(
      '.menu-button-mobile, button.menu-button, button[aria-controls="user-nav-mobile"], button[aria-controls="user-nav"], button[aria-label*="navigation"], button[aria-label*="Navigation"], button[aria-label*="menu"], button[aria-label*="Menu"]'
    );
    var profile = wrap.querySelector('.user-info, button.dropdown-toggle, .user-avatar');
    if (profile && hamburger && hamburger.contains(profile)) profile = null;
    if (profile && profile.closest && profile.closest('.menu-list-mobile, .user-nav-mobile, #user-nav-mobile, nav')) {
      if (!hamburger || !hamburger.contains(profile)) profile = null;
    }
    var nodes = [];
    if (profile) nodes.push(profile.closest('.user-info, .dropdown') || profile);
    if (hamburger) nodes.push(hamburger);
    if (!nodes.length) return hamburger || null;
    nodes.sort(function (a, b) {
      if (a === b) return 0;
      var pos = a.compareDocumentPosition(b);
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
      if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
      return 0;
    });
    return nodes[0];
  }

  function findMobileMount() {
    var mount = document.getElementById('sc-qg-mount-mobile');
    if (mount) return mount;
    var wrap = mobileHeaderWrap();
    if (!wrap) return null;
    if (wrap.closest && wrap.closest('.menu-list-mobile, #user-nav-mobile')) return null;
    var anchor = mobileAnchor(wrap);
    if (!anchor || !anchor.parentNode) return null;
    if (anchor.closest && anchor.closest('.menu-list-mobile, #user-nav-mobile, .user-nav-mobile')) return null;
    var m = document.createElement('span');
    m.className = 'sc-qg-mobile-mount';
    m.id = 'sc-qg-mount-mobile';
    anchor.parentNode.insertBefore(m, anchor);
    return m;
  }

  function closeMobileNav() {
    var wrap = mobileHeaderWrap();
    if (!wrap) return;
    var btn = wrap.querySelector('.menu-button-mobile[aria-expanded="true"], button.menu-button[aria-expanded="true"], button[aria-controls="user-nav-mobile"][aria-expanded="true"]');
    if (btn) try { btn.click(); } catch (e) {}
  }

  function buildMenu(mount, opts) {
    opts = opts || {};
    var mobile = !!opts.mobile;
    var suffix = mobile ? '-mobile' : '';
    var menuId = 'sc-qg-menu' + suffix;
    var host = document.createElement('div');
    host.className = 'es-gd sc-qg' + (mobile ? ' sc-qg-mobile' : '');
    host.innerHTML =
      '<button class="es-gd-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="' + menuId + '" aria-label="Quick Guides">' +
      '<span class="es-q" aria-hidden="true">' + IQ + '<i></i><i></i><i></i></span>' +
      '<span class="es-gd-t">Quick Guides</span>' +
      '<span class="es-gd-ch" aria-hidden="true">' + ICH + '</span>' +
      '</button>' +
      '<div class="es-gd-menu" id="' + menuId + '" role="region" aria-label="Quick Guides"><div class="es-gd-in">' +
      '<div class="es-gd-head"><span class="es-eye">Quick Guides</span><span class="es-gd-sub">Choose how you want to learn</span></div>' +
      '<div class="sc-qg-trays">' + trayHTML('video', 0, suffix) + trayHTML('pdf', 1, suffix) + '</div>' +
      '<div class="es-gd-foot"><span>All guides on one page</span><a href="' + HUB + '/" target="_blank" rel="noopener noreferrer">Open Hub &#8599;</a></div>' +
      '</div></div>';
    mount.appendChild(host);

    var btn = host.querySelector('.es-gd-btn');
    var trays = host.querySelectorAll('.sc-qg-tray');
    var st = { open: false, pinned: false, t: 0 };

    function setTray(kind) {
      Array.prototype.forEach.call(trays, function (tr) {
        var on = kind !== null && tr.getAttribute('data-tray') === kind;
        tr.classList.toggle('expanded', on);
        tr.querySelector('.sc-qg-tray-btn').setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    }
    function place() {
      var r = btn.getBoundingClientRect();
      var vw = document.documentElement.clientWidth || window.innerWidth;
      var w = Math.min(380, vw - 24);
      var left = r.left + r.width / 2 - w / 2;
      left = Math.max(12, Math.min(left, vw - w - 12));
      host.style.setProperty('--gd-left', Math.round(left - r.left) + 'px');
      host.style.setProperty('--gd-top', Math.round(r.bottom + 14) + 'px');
      host.style.setProperty('--gd-arrow', Math.round(Math.max(18, Math.min(w - 34, r.left + r.width / 2 - left - 6))) + 'px');
      host.style.setProperty('--gd-maxh', Math.max(240, (window.innerHeight || 800) - r.bottom - 30) + 'px');
    }
    function set(open, pin) {
      clearTimeout(st.t);
      if (open) {
        closeMenus(st);
        if (mobile) closeMobileNav();
        place();
      }
      st.open = open;
      st.pinned = open && !!pin;
      host.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) setTray(null);
      if (open) activeMenu = st;
      else if (activeMenu === st) activeMenu = null;
    }
    st.close = function () { set(false); };
    menus.push(st);
    activeMenu = st;

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (st.open && st.pinned) set(false);
      else set(true, true);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        set(true, true);
        var first = host.querySelector('.sc-qg-tray-btn');
        if (first) setTimeout(function () { first.focus(); }, 30);
      }
    });
    host.addEventListener('mouseenter', function () {
      if (!hoverOK.matches) return;
      clearTimeout(st.t);
      if (!st.open) st.t = setTimeout(function () { set(true, false); }, 90);
    });
    host.addEventListener('mouseleave', function () {
      if (!hoverOK.matches) return;
      clearTimeout(st.t);
      if (st.open && !st.pinned) st.t = setTimeout(function () { set(false); }, 260);
    });
    Array.prototype.forEach.call(trays, function (tr) {
      var tb = tr.querySelector('.sc-qg-tray-btn');
      tb.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        st.pinned = true;
        setTray(tr.classList.contains('expanded') ? null : tr.getAttribute('data-tray'));
      });
    });
    Array.prototype.forEach.call(host.querySelectorAll('.sc-qg-item'), function (it) {
      it.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openViewer(it.getAttribute('data-g'), it.getAttribute('data-k'), btn, 'sc-header');
      });
    });
    host.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && st.open) { e.stopPropagation(); set(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (st.open && !host.contains(e.target)) set(false);
    });
    document.addEventListener('keydown', function (e) {
      if (st.open && (e.key === 'Escape' || e.key === 'Esc') && !(viewer && viewer.on)) { set(false); btn.focus(); }
    });
    window.addEventListener('resize', function () { if (st.open) place(); });
  }

  function wireMobileLinks() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-sc-qg-open]'), function (a) {
      if (a.getAttribute('data-sc-qg-ready')) return;
      a.setAttribute('data-sc-qg-ready', 'true');
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
        e.preventDefault();
        var id = a.getAttribute('data-sc-qg-open') || 'end-user';
        var kind = a.getAttribute('data-sc-qg-kind') || (id === 'pdf' ? 'pdf' : 'video');
        if (id === 'video' || id === 'pdf') id = 'end-user';
        openViewer(id, kind, a, 'sc-loader');
      });
    });
  }

  function ensureCardButtonStyles() {
    if (document.getElementById('sc-qg-card-styles')) return;
    var s = document.createElement('style');
    s.id = 'sc-qg-card-styles';
    s.textContent =
      '[data-sc-qg-card="1"] .sc-qg-card-acts,.article-body [data-sc-qg-card="1"] .sc-qg-card-acts{display:flex !important;align-items:center;gap:10px;flex-wrap:wrap}' +
      '.article-body [data-sc-qg-card="1"] a.sc-qg-card-watch:link,.article-body [data-sc-qg-card="1"] a.sc-qg-card-watch:visited,.article-body [data-sc-qg-card="1"] a.sc-qg-card-watch:hover,.article-body [data-sc-qg-card="1"] a.sc-qg-card-watch:focus,.article-body [data-sc-qg-card="1"] a.sc-qg-card-watch:active,[data-sc-qg-card="1"] a.sc-qg-card-watch:link,[data-sc-qg-card="1"] a.sc-qg-card-watch:visited,[data-sc-qg-card="1"] a.sc-qg-card-watch:hover,[data-sc-qg-card="1"] a.sc-qg-card-watch:focus,[data-sc-qg-card="1"] a.sc-qg-card-watch:active{color:#FFFFFF !important;background-color:#0D1B35 !important;text-decoration:none !important}' +
      '.article-body [data-sc-qg-card="1"] a.sc-qg-card-watch:hover,[data-sc-qg-card="1"] a.sc-qg-card-watch:hover{background-color:#162B52 !important}' +
      '.article-body [data-sc-qg-card="1"] a.sc-qg-card-watch span,[data-sc-qg-card="1"] a.sc-qg-card-watch span{color:#FFFFFF !important}' +
      '.article-body [data-sc-qg-card="1"] a.sc-qg-card-pdf:link,.article-body [data-sc-qg-card="1"] a.sc-qg-card-pdf:visited,.article-body [data-sc-qg-card="1"] a.sc-qg-card-pdf:hover,.article-body [data-sc-qg-card="1"] a.sc-qg-card-pdf:focus,.article-body [data-sc-qg-card="1"] a.sc-qg-card-pdf:active,.article-body [data-sc-qg-card="1"] a.sc-qg-card-hub:link,.article-body [data-sc-qg-card="1"] a.sc-qg-card-hub:visited,.article-body [data-sc-qg-card="1"] a.sc-qg-card-hub:hover,.article-body [data-sc-qg-card="1"] a.sc-qg-card-hub:focus,.article-body [data-sc-qg-card="1"] a.sc-qg-card-hub:active,[data-sc-qg-card="1"] a.sc-qg-card-pdf:link,[data-sc-qg-card="1"] a.sc-qg-card-pdf:visited,[data-sc-qg-card="1"] a.sc-qg-card-pdf:hover,[data-sc-qg-card="1"] a.sc-qg-card-pdf:focus,[data-sc-qg-card="1"] a.sc-qg-card-pdf:active,[data-sc-qg-card="1"] a.sc-qg-card-hub:link,[data-sc-qg-card="1"] a.sc-qg-card-hub:visited,[data-sc-qg-card="1"] a.sc-qg-card-hub:hover,[data-sc-qg-card="1"] a.sc-qg-card-hub:focus,[data-sc-qg-card="1"] a.sc-qg-card-hub:active{color:#0D1B35 !important;text-decoration:none !important}';
    document.head.appendChild(s);
  }

/* Animated Quick Guides header stage (pure HTML + CSS, replaces the old animated WebP callout image). */
var STAGE_CSS = [
  '[data-sc-qg-card] .sc-qg-card-callout{display:block;text-decoration:none !important;border-radius:10px}',
  '[data-sc-qg-card] .sc-qg-card-callout:focus-visible{outline:3px solid #C8993A;outline-offset:3px}',
  '[data-sc-qg-card] .sc-qg-stage,[data-sc-qg-card] .sc-qg-stage *,[data-sc-qg-card] .sc-qg-stage *::before,[data-sc-qg-card] .sc-qg-stage *::after{box-sizing:border-box}',
  '[data-sc-qg-card] .sc-qg-stage{container-type:inline-size;position:relative;display:block;overflow:hidden;border-radius:10px;border:1px solid rgba(200,153,58,0.45);background:radial-gradient(ellipse 46% 70% at 31% 8%,rgba(243,211,122,0.30) 0%,rgba(243,211,122,0.10) 38%,rgba(243,211,122,0) 70%),linear-gradient(180deg,#0D1B35 0%,#08142B 100%);color:#FFFFFF;font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:14px;line-height:1.3;text-align:left;box-shadow:0 14px 34px rgba(8,20,43,0.28),inset 0 1px 0 rgba(255,255,255,0.06)}',
  '[data-sc-qg-card] .sc-qg-stage::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(200,153,58,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(200,153,58,0.08) 1px,transparent 1px);background-size:28px 28px;background-position:center top}',
  '[data-sc-qg-card] .sc-qg-nav{position:relative;z-index:3;display:flex;align-items:center;gap:14px;height:62px;padding:0 18px;background:linear-gradient(180deg,rgba(13,27,53,0.92),rgba(8,20,43,0.86));border-bottom:1px solid rgba(200,153,58,0.55);box-shadow:0 6px 18px rgba(0,0,0,0.25)}',
  '[data-sc-qg-card] .sc-qg-brand{display:flex;align-items:center;gap:9px;flex:0 0 auto;min-width:0}',
  '[data-sc-qg-card] .sc-qg-card-callout img.sc-qg-logo{display:block !important;height:44px !important;width:auto !important;max-width:none !important;max-height:none !important;flex:0 0 auto;object-fit:contain;object-position:left center;background:transparent !important;border:0 !important;border-radius:0 !important;box-shadow:none !important;margin:0 !important;padding:0 !important}',
  '[data-sc-qg-card] .sc-qg-pillwrap{position:relative;display:inline-flex;flex:0 0 auto;margin-left:10px;z-index:4}',
  '[data-sc-qg-card] .sc-qg-beacon{position:absolute;inset:-3px;border-radius:999px;border:2px solid rgba(243,211,122,0.85);box-shadow:0 0 14px rgba(243,211,122,0.45);pointer-events:none;animation:scqgBeacon 2.2s cubic-bezier(0.2,0.6,0.3,1) infinite}',
  '[data-sc-qg-card] .sc-qg-beacon-b{animation-delay:1.1s}',
  '[data-sc-qg-card] .sc-qg-pill{position:relative;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px 0 12px;border-radius:999px;background:linear-gradient(180deg,#F6DC88 0%,#D9A73E 100%);color:#0D1B35;font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;border:1px solid #FBE7A8;box-shadow:0 0 0 3px rgba(13,27,53,0.9),0 0 0 4px rgba(243,211,122,0.55),0 6px 18px rgba(0,0,0,0.35),inset 0 1px 0 rgba(255,255,255,0.6);animation:scqgPress 5.5s ease-in-out infinite;transform-origin:50% 50%}',
  '[data-sc-qg-card] .sc-qg-pill svg{display:block;width:15px;height:15px;flex:0 0 auto;position:relative;z-index:1}',
  '[data-sc-qg-card] .sc-qg-pill .sc-qg-ch{display:inline-flex;position:relative;z-index:1;width:11px;height:11px;margin-left:1px}',
  '[data-sc-qg-card] .sc-qg-pill-t{position:relative;z-index:1}',
  '[data-sc-qg-card] .sc-qg-shine{position:absolute;top:-20%;bottom:-20%;left:0;width:38%;pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,0.85) 50%,rgba(255,255,255,0) 100%);transform:translateX(-160%) skewX(-20deg);animation:scqgShine 2.75s ease-in-out infinite;z-index:2;mix-blend-mode:screen}',
  '[data-sc-qg-card] .sc-qg-navlinks{display:flex;align-items:center;gap:18px;margin-left:auto;font-size:12.5px;font-weight:500;color:rgba(226,232,240,0.72);white-space:nowrap}',
  '[data-sc-qg-card] .sc-qg-body{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px;align-items:center;padding:14px 18px 20px 18px;min-height:236px}',
  '[data-sc-qg-card] .sc-qg-left{position:relative;display:block;min-height:200px;padding-top:4px;margin-left:0}',
  '[data-sc-qg-card] .sc-qg-drop{position:relative;display:block;width:100%;max-width:290px;border-radius:12px;background:linear-gradient(180deg,#10213F 0%,#0B1830 100%);border:1px solid rgba(200,153,58,0.6);box-shadow:0 18px 40px rgba(0,0,0,0.45),0 0 0 1px rgba(255,255,255,0.04) inset;padding:12px;transform-origin:30% 0;animation:scqgDrop 5.5s cubic-bezier(0.22,1,0.36,1) infinite;opacity:0}',
  '[data-sc-qg-card] .sc-qg-drop::before{content:"";position:absolute;top:-6px;left:34px;width:11px;height:11px;background:#10213F;border-left:1px solid rgba(200,153,58,0.6);border-top:1px solid rgba(200,153,58,0.6);transform:rotate(45deg)}',
  '[data-sc-qg-card] .sc-qg-drop-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 2px 9px;border-bottom:1px solid rgba(200,153,58,0.25);margin-bottom:9px}',
  '[data-sc-qg-card] .sc-qg-drop-eye{font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#F3D37A}',
  '[data-sc-qg-card] .sc-qg-drop-sub{font-size:10.5px;color:rgba(226,232,240,0.65);white-space:nowrap}',
  '[data-sc-qg-card] .sc-qg-tray{position:relative;display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:9px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);overflow:hidden}',
  '[data-sc-qg-card] .sc-qg-tray + .sc-qg-tray{margin-top:8px}',
  '[data-sc-qg-card] .sc-qg-tray-hot{background:linear-gradient(90deg,rgba(243,211,122,0.20),rgba(243,211,122,0.06));border-color:rgba(243,211,122,0.55)}',
  '[data-sc-qg-card] .sc-qg-tray-hot::after{content:"";position:absolute;top:0;bottom:0;left:0;width:45%;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,243,200,0.22) 50%,rgba(255,255,255,0) 100%);transform:translateX(-120%);animation:scqgRow 5.5s ease-in-out infinite;pointer-events:none}',
  '[data-sc-qg-card] .sc-qg-tile{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;flex:0 0 auto}',
  '[data-sc-qg-card] .sc-qg-tile svg{display:block;width:16px;height:16px}',
  '[data-sc-qg-card] .sc-qg-tile-v{background:linear-gradient(180deg,#F6DC88,#D9A73E);color:#0D1B35}',
  '[data-sc-qg-card] .sc-qg-tile-p{background:#0D1B35;color:#F3D37A;border:1px solid rgba(243,211,122,0.6)}',
  '[data-sc-qg-card] .sc-qg-tray-txt{position:relative;z-index:1;display:flex;flex-direction:column;min-width:0;flex:1 1 auto}',
  '[data-sc-qg-card] .sc-qg-tray-name{display:block;font-size:13px;font-weight:700;color:#FFFFFF;white-space:normal}',
  '[data-sc-qg-card] .sc-qg-tray-desc{display:block;font-size:11px;color:rgba(226,232,240,0.7);margin-top:2px;white-space:normal}',
  '[data-sc-qg-card] .sc-qg-tray-go{position:relative;z-index:1;display:block;width:14px;height:14px;color:#F3D37A;flex:0 0 auto}',
  '[data-sc-qg-card] .sc-qg-drop-foot{display:flex;justify-content:space-between;align-items:center;padding:9px 2px 0;margin-top:9px;border-top:1px solid rgba(200,153,58,0.25);font-size:10.5px;color:rgba(226,232,240,0.65)}',
  '[data-sc-qg-card] .sc-qg-drop-foot b{font-weight:700;color:#F3D37A}',
  '[data-sc-qg-card] .sc-qg-cursor{position:absolute;z-index:6;left:58%;top:52%;width:24px;height:24px;pointer-events:none;filter:drop-shadow(0 3px 5px rgba(0,0,0,0.55));animation:scqgCursor 5.5s cubic-bezier(0.45,0,0.2,1) infinite;opacity:0}',
  '[data-sc-qg-card] .sc-qg-cursor svg{display:block;width:100%;height:100%}',
  '[data-sc-qg-card] .sc-qg-ripple{position:absolute;z-index:5;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #F3D37A;box-shadow:0 0 16px rgba(243,211,122,0.8);pointer-events:none;opacity:0;animation:scqgRipple 5.5s ease-out infinite}',
  '[data-sc-qg-card] .sc-qg-note{position:relative;display:block;background:linear-gradient(180deg,#FFFDF7 0%,#FBF5E6 100%);border:1px solid #C8993A;border-radius:12px;padding:18px 18px 16px;color:#0D1B35;box-shadow:0 16px 36px rgba(0,0,0,0.38),0 0 0 4px rgba(200,153,58,0.10);animation:scqgNote 5.5s ease-in-out infinite}',
  '[data-sc-qg-card] .sc-qg-note-pin{position:absolute;top:-15px;right:22px;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:linear-gradient(180deg,#F6DC88,#D9A73E);color:#0D1B35;border:2px solid #0D1B35;box-shadow:0 4px 12px rgba(0,0,0,0.35);animation:scqgPin 1.8s ease-in-out infinite}',
  '[data-sc-qg-card] .sc-qg-note-pin svg{display:block;width:15px;height:15px}',
  '[data-sc-qg-card] .sc-qg-note-eye{display:inline-block;padding:4px 9px;border-radius:999px;background:#0D1B35;color:#F3D37A;font-size:10px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;margin:0 0 9px}',
  '[data-sc-qg-card] .sc-qg-note-title{display:block;font-family:"DM Serif Display",Georgia,serif;font-size:22px;line-height:1.18;color:#0D1B35;margin:0 0 7px}',
  '[data-sc-qg-card] .sc-qg-note-desc{display:block;font-size:13px;line-height:1.45;color:#334155;margin:0}',
  '@keyframes scqgBeacon{0%{transform:scale(1);opacity:0.9}70%{transform:scale(1.38,1.75);opacity:0}100%{transform:scale(1.38,1.75);opacity:0}}',
  '@keyframes scqgShine{0%{transform:translateX(-160%) skewX(-20deg)}55%{transform:translateX(330%) skewX(-20deg)}100%{transform:translateX(330%) skewX(-20deg)}}',
  '@keyframes scqgPress{0%,23%,32%,100%{transform:scale(1)}26%{transform:scale(0.93)}29.5%{transform:scale(1.04)}}',
  '@keyframes scqgCursor{0%{transform:translate(120px,210px);opacity:0}5%{opacity:1}24%{transform:translate(0,0);opacity:1}27%{transform:translate(0,3px) scale(0.9);opacity:1}31%{transform:translate(0,0) scale(1);opacity:1}82%{transform:translate(0,0);opacity:1}86%{transform:translate(30px,50px);opacity:1}96%{transform:translate(120px,210px);opacity:1}100%{transform:translate(120px,210px);opacity:0}}',
  '@keyframes scqgRipple{0%,24%{transform:scale(0.3);opacity:0}25.5%{transform:scale(0.5);opacity:0.95}34%{transform:scale(2.3);opacity:0}100%{transform:scale(2.3);opacity:0}}',
  '@keyframes scqgDrop{0%,29%{opacity:0;transform:translateY(-10px) scale(0.92)}33%{opacity:1;transform:translateY(3px) scale(1.025)}37%,81%{opacity:1;transform:translateY(0) scale(1)}90%,100%{opacity:0;transform:translateY(-8px) scale(0.95)}}',
  '@keyframes scqgRow{0%,38%{transform:translateX(-120%)}62%{transform:translateX(260%)}100%{transform:translateX(260%)}}',
  '@keyframes scqgNote{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
  '@keyframes scqgPin{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}',
  '@container (min-width: 721px){[data-sc-qg-card] .sc-qg-body{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)}[data-sc-qg-card] .sc-qg-drop{position:absolute;left:186px;top:4px;width:262px;max-width:262px}[data-sc-qg-card] .sc-qg-left{min-height:252px}}',
  '@container (max-width: 1040px){[data-sc-qg-card] .sc-qg-navlinks{gap:13px;font-size:12px}}',
  '@container (max-width: 800px){[data-sc-qg-card] .sc-qg-navlinks{display:none}}',
  '@container (max-width: 720px){[data-sc-qg-card] .sc-qg-body{grid-template-columns:minmax(0,1fr);gap:26px;padding:14px 14px 16px;align-items:stretch}[data-sc-qg-card] .sc-qg-left{margin-left:0;display:flex;justify-content:center;min-height:196px}[data-sc-qg-card] .sc-qg-drop{max-width:300px}[data-sc-qg-card] .sc-qg-nav{padding:0 14px;gap:10px}[data-sc-qg-card] .sc-qg-pillwrap{margin-left:auto;margin-right:auto}}',
  '@container (max-width: 460px){[data-sc-qg-card] .sc-qg-card-callout img.sc-qg-logo{height:26px !important;max-width:none !important}[data-sc-qg-card] .sc-qg-nav{padding:0 10px;gap:8px}[data-sc-qg-card] .sc-qg-pill{padding:0 10px 0 9px;font-size:12px;gap:4px}}',
  '@container (max-width: 380px){[data-sc-qg-card] .sc-qg-tray-go{display:none}[data-sc-qg-card] .sc-qg-tray{padding:8px}[data-sc-qg-card] .sc-qg-card-callout img.sc-qg-logo{height:22px !important;max-width:none !important}[data-sc-qg-card] .sc-qg-pill{padding:0 9px 0 8px;font-size:11.5px}[data-sc-qg-card] .sc-qg-pill{height:30px;padding:0 8px 0 7px;font-size:11px;gap:3px}[data-sc-qg-card] .sc-qg-nav{height:56px;padding:0 10px}[data-sc-qg-card] .sc-qg-note{padding:16px 14px 14px}[data-sc-qg-card] .sc-qg-note-title{font-size:20px}[data-sc-qg-card] .sc-qg-drop-sub{display:none}}',
  '@container (max-width: 262px){[data-sc-qg-card] .sc-qg-card-callout img.sc-qg-logo{height:18px !important;max-width:none !important}[data-sc-qg-card] .sc-qg-pillwrap{margin-left:auto;margin-right:0}[data-sc-qg-card] .sc-qg-drop{padding:10px}[data-sc-qg-card] .sc-qg-tray-desc{font-size:10.5px}[data-sc-qg-card] .sc-qg-pill{padding:0 7px 0 6px;font-size:10.5px;gap:3px}[data-sc-qg-card] .sc-qg-nav{padding:0 8px}}',
  '@media (max-width: 680px){[data-sc-qg-card] .sc-qg-navlinks{display:none}}',
  '@media (prefers-reduced-motion: reduce){[data-sc-qg-card] .sc-qg-stage *,[data-sc-qg-card] .sc-qg-stage *::after{animation:none !important}[data-sc-qg-card] .sc-qg-drop{opacity:1}[data-sc-qg-card] .sc-qg-cursor{opacity:1;transform:none}[data-sc-qg-card] .sc-qg-beacon{opacity:0.6}}'
].join('');
  var CURSOR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 2.8l13.4 9.2-6.1 1.1 3.4 6.3-2.7 1.4-3.3-6.3-4.7 4.1z" fill="#FFFFFF" stroke="#0D1B35" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  var PLAY_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5 3.2v9.6L12.6 8z" fill="currentColor"/></svg>';
  var DOC_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 1.8h5.2L12.4 5v9.2H4z"/><path d="M9 1.8V5h3.4"/><path d="M6 8.4h4.4M6 10.8h4.4"/></svg>';
  var GO_SVG = '<svg class="sc-qg-tray-go" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 8h9.5M8.5 4l4 4-4 4"/></svg>';
  var UP_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 13V3.5M3.8 7.6L8 3.4l4.2 4.2"/></svg>';

  function stageHTML() {
    return '<span class="sc-qg-stage" aria-hidden="true">' +
      '<span class="sc-qg-nav">' +
        '<span class="sc-qg-brand"><img class="sc-qg-logo" src="' + HUB + '/assets/support-central-logo-option-1.png" alt="Liberty Tax Support Central" width="1272" height="232" decoding="async">' +
        '</span>' +
        '<span class="sc-qg-pillwrap">' +
          '<span class="sc-qg-beacon"></span><span class="sc-qg-beacon sc-qg-beacon-b"></span>' +
          '<span class="sc-qg-pill"><span class="sc-qg-shine"></span>' + IQ + '<span class="sc-qg-pill-t">Quick Guides</span><span class="sc-qg-ch">' + ICH + '</span></span>' +
          '<span class="sc-qg-ripple"></span>' +
          '<span class="sc-qg-cursor">' + CURSOR_SVG + '</span>' +
        '</span>' +
        '<span class="sc-qg-navlinks"><span>Submit a Ticket</span><span>My Tickets</span><span>Connect &amp; Resources</span><span>Tools &amp; Apps</span></span>' +
      '</span>' +
      '<span class="sc-qg-body">' +
        '<span class="sc-qg-left">' +
          '<span class="sc-qg-drop">' +
            '<span class="sc-qg-drop-head"><span class="sc-qg-drop-eye">Quick Guides</span><span class="sc-qg-drop-sub">Choose how you want to learn</span></span>' +
            '<span class="sc-qg-tray sc-qg-tray-hot"><span class="sc-qg-tile sc-qg-tile-v">' + PLAY_SVG + '</span><span class="sc-qg-tray-txt"><span class="sc-qg-tray-name">Video Guides</span><span class="sc-qg-tray-desc">Watch short walkthroughs</span></span>' + GO_SVG + '</span>' +
            '<span class="sc-qg-tray"><span class="sc-qg-tile sc-qg-tile-p">' + DOC_SVG + '</span><span class="sc-qg-tray-txt"><span class="sc-qg-tray-name">PDF Guides</span><span class="sc-qg-tray-desc">Read illustrated step-by-step guides</span></span>' + GO_SVG + '</span>' +
            '<span class="sc-qg-drop-foot"><span>All guides on one page</span><b>Open Hub &#8599;</b></span>' +
          '</span>' +
        '</span>' +
        '<span class="sc-qg-note">' +
          '<span class="sc-qg-note-pin">' + UP_SVG + '</span>' +
          '<span class="sc-qg-note-eye">Always in the top header</span>' +
          '<span class="sc-qg-note-title">Click Quick Guides from any page</span>' +
          '<span class="sc-qg-note-desc">Watch short walkthrough videos or open printable PDF guides anytime.</span>' +
        '</span>' +
      '</span>' +
    '</span>';
  }

  function ensureCardStyles() {
    ensureCardButtonStyles();
    if (document.getElementById('sc-qg-card-css')) return;
    var s = document.createElement('style');
    s.id = 'sc-qg-card-css';
    s.textContent =
      '[data-sc-qg-card]{box-sizing:border-box;background:#F8FAFC;border:1px solid #C8993A;border-left:5px solid #0D1B35;border-radius:10px;padding:18px 20px;margin:18px 0;color:#0D1B35;font-family:"DM Sans",system-ui,sans-serif}' +
      '[data-sc-qg-card="stage"]{display:block;background:transparent;border:0;border-left:0;border-radius:0;padding:0;margin:14px 0}' +
      '[data-sc-qg-card] .sc-qg-card-eye{display:block;margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#C8993A}' +
      '[data-sc-qg-card] .sc-qg-card-title{display:block;margin:0 0 8px;font-family:"DM Serif Display",Georgia,serif;font-size:22px;line-height:1.2;color:#0D1B35}' +
      '[data-sc-qg-card] .sc-qg-card-desc{margin:0 0 14px;font-size:15px;line-height:1.45;color:#334155}' +
      '[data-sc-qg-card] .sc-qg-card-acts{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px}' +
      '[data-sc-qg-card] .sc-qg-card-acts a{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:8px 14px;border-radius:8px;font-size:14px;font-weight:700;text-decoration:none}' +
      '[data-sc-qg-card] .sc-qg-card-watch{background:#0D1B35;color:#FFFFFF;border:1.5px solid #0D1B35}' +
      '[data-sc-qg-card] .sc-qg-card-pdf{background:#fff;color:#0D1B35;border:1.5px solid #0D1B35}' +
      '[data-sc-qg-card] .sc-qg-card-hub{background:#fff;color:#0D1B35;border:1.5px solid #C8993A}' +
      '[data-sc-qg-card] .sc-qg-card-div{border:0;border-top:1px solid #C8993A;margin:0 0 12px}' +
      '[data-sc-qg-card] .sc-qg-card-tip{margin:0 0 12px;font-size:13.5px;line-height:1.45;color:#334155}' +
      '[data-sc-qg-card] .sc-qg-card-callout{display:block}' +
      '[data-sc-qg-card] .sc-qg-card-callout picture{display:block}' +
      '[data-sc-qg-card] .sc-qg-card-callout img{display:block;width:100%;height:auto;border-radius:8px}' + STAGE_CSS;
    document.head.appendChild(s);
  }

  function cardHTML(g) {
    return '<span class="sc-qg-card-eye">Support Central Quick Guide &amp; Video Walkthrough</span>' +
      '<strong class="sc-qg-card-title">' + g.plain + '</strong>' +
      '<p class="sc-qg-card-desc">' + (g.cardDesc || '') + '</p>' +
      '<div class="sc-qg-card-acts">' +
      '<a class="sc-qg-card-watch" href="' + g.page + '"><span style="color:#FFFFFF !important">Watch Interactive Walkthrough</span></a>' +
      '<a class="sc-qg-card-pdf" href="' + g.pdf + '" download>Download Quick Guide PDF</a>' +
      '<a class="sc-qg-card-hub" href="' + HUB + '/">Browse All Quick Guides</a>' +
      '</div>' +
      '<hr class="sc-qg-card-div">' +
      '<p class="sc-qg-card-tip">Tip: Watch the walkthrough, then download the Quick Guide PDF for the illustrated steps.</p>' +
      '<a class="sc-qg-card-callout" href="' + g.page + '" aria-label="Open Quick Guides from the Support Central header">' + stageHTML() + '</a>';
  }

  function fillCard(el, g) {
    if (!el || !g) return;
    ensureCardStyles();
    el.setAttribute('data-sc-qg-card', '1');
    el.innerHTML = cardHTML(g);
    if (!el.getAttribute('data-mm-tracked')) {
      el.setAttribute('data-mm-tracked', '1');
      el.addEventListener('click', function (e) {
        var t = e.target;
        if (t && t.nodeType !== 1) t = t.parentNode;
        var a = t && t.closest ? t.closest('a') : null;
        if (!a || !el.contains(a)) return;
        if (a.classList.contains('sc-qg-card-pdf')) trackMediaOpen(g.id, 'pdf', 'sc-article');
        else if (a.classList.contains('sc-qg-card-watch') || a.classList.contains('sc-qg-card-callout')) trackMediaOpen(g.id, 'video', 'sc-article');
      }, true);
    }
  }

  function hasCalloutImage(el) {
    return !!(el.querySelector(
      'img[src*="quick-guides-header-callout.png"],' +
      'img[src*="quick-guides-header-callout-v2.webp"],' +
      'img[src*="quick-guides-header-callout-v2.png"],' +
      'img[srcset*="quick-guides-header-callout.png"],' +
      'img[srcset*="quick-guides-header-callout-v2.webp"],' +
      'img[srcset*="quick-guides-header-callout-v2.png"],' +
      'source[srcset*="quick-guides-header-callout.png"],' +
      'source[srcset*="quick-guides-header-callout-v2.webp"],' +
      'source[srcset*="quick-guides-header-callout-v2.png"]'
    ));
  }

  function isStaticCalloutNode(el) {
    if (!el) return false;
    if (el.querySelector('a[href*="escosuave.github.io/liberty-supportcentral/"]')) return true;
    return hasCalloutImage(el);
  }

  function hasArticleContent(el) {
    return !!(el.querySelector('h1, h2, h3, h4, ul, ol, table, .zd-summary-block, zd-summary-block'));
  }

  function findStaticCallout(body) {
    var nodes = body.querySelectorAll('div, zd-html-block');
    var first = null;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.getAttribute('data-sc-qg-card') === '1') continue;
      if (!isStaticCalloutNode(n)) continue;
      if (hasArticleContent(n)) continue;
      first = n;
      break;
    }
    if (!first) return null;
    var cur = first;
    while (cur.parentNode && cur.parentNode !== body && cur.parentNode.nodeType === 1) {
      var p = cur.parentNode;
      var tag = (p.tagName || '').toLowerCase();
      if ((tag === 'div' || tag === 'zd-html-block') && !hasArticleContent(p)) {
        cur = p;
      } else {
        break;
      }
    }
    return cur;
  }

  function hydrateHooks() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-sc-quick-guide]'), function (hook) {
      if (hook.getAttribute('data-sc-qg-card') === '1') return;
      var id = (hook.getAttribute('data-sc-quick-guide') || '').trim();
      var g = GUIDES[id];
      if (!g) {
        var m = (window.location.pathname || '').match(/\/hc\/[^/]+\/articles\/(\d+)/);
        if (m) g = GUIDES[ARTICLE_GUIDES[m[1]]];
      }
      if (g) fillCard(hook, g);
    });
  }

  function injectArticleCard() {
    var path = window.location.pathname || '';
    var m = path.match(/\/hc\/[^/]+\/articles\/(\d+)/);
    if (!m) return;
    var slug = ARTICLE_GUIDES[m[1]];
    var g = slug ? GUIDES[slug] : null;
    if (!g) return;
    var body = document.querySelector('.article-body');
    if (!body) return;
    if (body.querySelector('[data-sc-qg-card="1"]')) return;
    var card = document.createElement('div');
    fillCard(card, g);
    var existing = findStaticCallout(body);
    if (existing && existing.parentNode) {
      existing.parentNode.replaceChild(card, existing);
      return;
    }
    var summary = body.querySelector('.zd-summary-block, zd-summary-block');
    if (summary && summary.parentNode === body) {
      if (summary.nextSibling) body.insertBefore(card, summary.nextSibling);
      else body.appendChild(card);
    } else if (summary) {
      summary.parentNode.insertBefore(card, summary.nextSibling);
    } else if (body.firstChild) {
      body.insertBefore(card, body.firstChild);
    } else {
      body.appendChild(card);
    }
  }

  function upgradeStandaloneCalloutImages() {
    var imgs = document.querySelectorAll(
      'img[src*="quick-guides-header-callout"],img[srcset*="quick-guides-header-callout"],img[data-src*="quick-guides-header-callout"]'
    );
    if (!imgs.length) return;
    ensureCardStyles();
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (!img.parentNode || (img.closest && img.closest('[data-sc-qg-card]'))) continue;
      var host = document.createElement('span');
      host.setAttribute('data-sc-qg-card', 'stage');
      var link = document.createElement('a');
      link.className = 'sc-qg-card-callout';
      link.href = HUB + '/';
      link.setAttribute('aria-label', 'Open Quick Guides from the Support Central header');
      link.innerHTML = stageHTML();
      host.appendChild(link);
      var parent = img.parentNode;
      if (parent && parent.tagName === 'A' && parent.parentNode && parent.querySelectorAll('img').length === 1 && !(parent.textContent || '').trim()) {
        if (parent.getAttribute('href')) link.href = parent.getAttribute('href');
        parent.parentNode.replaceChild(host, parent);
      } else {
        parent.replaceChild(host, img);
      }
    }
  }

  function initArticleCards() {
    hydrateHooks();
    injectArticleCard();
    upgradeStandaloneCalloutImages();
  }

  /* Footer Torch popup (#sc-sf-qg) in the Support Central footer is static theme HTML.
     Rebuild its Video and PDF trays from the same SECTIONS and GUIDES data as the header menu,
     so the footer can never fall out of sync when a guide is added or updated. */
  function footerItemHTML(kind, id) {
    var g = GUIDES[id];
    if (!g) return '';
    return '<li><a class="sc-qg-item" href="' + g.page + '" target="_blank" rel="noopener noreferrer" data-g="' + id + '" data-k="' + kind + '">' +
      '<span class="sc-qg-item-ic" aria-hidden="true">' + (kind === 'pdf' ? IPDFI : IVIDI) + '</span>' +
      '<span class="es-txt"><span class="sc-qg-item-name">' + g.name + '</span><span class="sc-qg-item-desc">' + (kind === 'pdf' ? g.pdfDesc : g.videoDesc) + '</span></span>' +
      '<span class="sc-qg-item-go" aria-hidden="true">' + GO + '</span>' +
      '</a></li>';
  }
  function footerTrayHTML(kind) {
    var inner = '';
    SECTIONS.forEach(function (s) {
      inner += '<div class="sc-qg-sec"><span>' + s.label + '</span><i aria-hidden="true"></i></div><ul class="sc-qg-items">';
      s.ids.forEach(function (id) { inner += footerItemHTML(kind, id); });
      inner += '</ul>';
    });
    return inner;
  }
  function syncFooterMenu() {
    var host = document.getElementById('sc-sf-qg');
    if (!host || host.getAttribute('data-sc-sf-synced') === '1') return;
    var vIn = host.querySelector('#sc-sf-tray-video .sc-qg-tray-in');
    var pIn = host.querySelector('#sc-sf-tray-pdf .sc-qg-tray-in');
    if (!vIn && !pIn) return;
    if (vIn) vIn.innerHTML = footerTrayHTML('video');
    if (pIn) pIn.innerHTML = footerTrayHTML('pdf');
    host.setAttribute('data-sc-sf-synced', '1');
    var btn = host.querySelector('.sc-sf-torch');
    /* Capture phase, so this runs before any per-item handler the footer script bound
       (whether that script ran before or after this loader) and before the link default. */
    host.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      var t = e.target;
      if (t && t.nodeType !== 1) t = t.parentNode;
      var it = t && t.closest ? t.closest('.sc-qg-item') : null;
      if (!it || !host.contains(it)) return;
      e.preventDefault();
      e.stopPropagation();
      openViewer(it.getAttribute('data-g'), it.getAttribute('data-k'), btn || it, 'sc-footer');
      host.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      Array.prototype.forEach.call(host.querySelectorAll('.sc-qg-tray-btn'), function (b) { b.setAttribute('aria-expanded', 'false'); });
      Array.prototype.forEach.call(host.querySelectorAll('.sc-qg-tray'), function (tr) { tr.classList.remove('expanded'); });
    }, true);
  }

  function init() {
    trackKbArticleView();
    ensureFonts();
    ensureCardButtonStyles();
    var mount = findMount();
    if (mount && !mount.getAttribute('data-sc-qg-built')) {
      mount.setAttribute('data-sc-qg-built', 'true');
      if (!mount.classList.contains('sc-qg-nav-item')) mount.classList.add('sc-qg-nav-item');
      buildMenu(mount);
    }
    var mobileMount = findMobileMount();
    if (mobileMount && !mobileMount.getAttribute('data-sc-qg-built')) {
      mobileMount.setAttribute('data-sc-qg-built', 'true');
      buildMenu(mobileMount, { mobile: true });
    }
    wireMobileLinks();
    initArticleCards();
    syncFooterMenu();
  }
  window.SCQuickGuides = { open: openViewer };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

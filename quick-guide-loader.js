/*!
 * Support Central Quick Guides loader (GitHub Pages edition, v2)
 * Adds the glowing Quick Guides pill to the left of Submit a Ticket in the Support Central header,
 * with Video Guides and PDF Guides trays (End User first, Agent Experience second) and the
 * in-window Video and PDF viewer. Pairs with quick-guide.css from the same folder.
 */
(function () {
  'use strict';
  if (window.__scQuickGuidesV2) return;
  window.__scQuickGuidesV2 = true;

  var HUB = 'https://escosuave.github.io/liberty-supportcentral';
  var GUIDES = {
    'end-user': {
      id: 'end-user', title: 'How Do I Use <em>Support Central?</em>', plain: 'How Do I Use Support Central?', name: 'How Do I Use Support Central?',
      videoDesc: '6:33 walkthrough', pdfDesc: '14-page illustrated guide',
      video: 'https://media.escosuave.com/support-central-end-user-tour-v3.mp4',
      captions: HUB + '/captions/support-central-end-user-tour-v3.vtt',
      pdf: HUB + '/guides/Support_Central_End_User_Quick_Guide_v3.pdf', page: HUB + '/end-user/'
    },
    'equipment': {
      id: 'equipment', title: 'What Are the <em>Equipment Requirements</em> for My Office?', plain: 'What Are the Equipment Requirements for My Office?', name: 'What Are the Equipment Requirements for My Office?',
      videoDesc: '4:26 overview', pdfDesc: '7-page US &amp; Canada checklist',
      video: 'https://media.escosuave.com/equipment-requirements-tour-v1.mp4',
      captions: HUB + '/captions/equipment-requirements-tour-v1.vtt',
      pdf: HUB + '/guides/Equipment_Requirements_Quick_Guide_v2.pdf', page: HUB + '/equipment/'
    },
    'advisories': {
      id: 'advisories', title: 'How Do I Use <em>Advisories &amp; Updates?</em>', plain: 'How Do I Use Advisories & Updates?', name: 'How Do I Use Advisories &amp; Updates?',
      videoDesc: '3:17 walkthrough', pdfDesc: '6-page illustrated guide',
      video: 'https://media.escosuave.com/advisories-and-updates-tour-v1.mp4',
      pdf: HUB + '/guides/Advisories_and_Updates_Quick_Guide_v1.pdf', page: HUB + '/advisories/'
    },
    'drake-install': {
      id: 'drake-install', title: 'How Do I Install <em>Drake Desktop?</em>', plain: 'How Do I Install Drake Desktop?', name: 'How Do I Install Drake Desktop?',
      videoDesc: '9:20 walkthrough', pdfDesc: '14-page illustrated guide',
      video: 'https://media.escosuave.com/drake-desktop-install-tour-v1.mp4',
      captions: HUB + '/captions/drake-desktop-install-tour-v1.vtt',
      pdf: HUB + '/guides/Drake_Desktop_Install_Quick_Guide_v1.pdf', page: HUB + '/drake-install/'
    },
    'tech-audit': {
      id: 'tech-audit', title: 'How Do I Request a <em>Tech Audit?</em>', plain: 'How Do I Request a Tech Audit?', name: 'How Do I Request a Tech Audit?',
      videoDesc: '4:06 walkthrough', pdfDesc: '8-page illustrated guide',
      video: 'https://media.escosuave.com/tech-audit-tour-v1.mp4',
      captions: HUB + '/captions/tech-audit-tour-v1.vtt',
      pdf: HUB + '/guides/Tech_Audit_Quick_Guide_v1.pdf', page: HUB + '/tech-audit/'
    },
    'esign-pads': {
      id: 'esign-pads', title: 'How Do I Install <em>Electronic Signature Pads?</em>', plain: 'How Do I Install Electronic Signature Pads?', name: 'How Do I Install Electronic Signature Pads?',
      videoDesc: '7:43 walkthrough', pdfDesc: '11-page illustrated guide',
      video: 'https://media.escosuave.com/electronic-signature-pads-tour-v1.mp4',
      captions: HUB + '/captions/electronic-signature-pads-tour-v1.vtt',
      pdf: HUB + '/guides/Electronic_Signature_Pads_Quick_Guide_v1.pdf', page: HUB + '/esign-pads/'
    },
    'agent': {
      id: 'agent', title: 'Agent <em>Experience</em>', plain: 'Agent Experience', name: 'Support Central Agent Experience',
      videoDesc: '5:51 Agent Workspace tour', pdfDesc: '10-page Agent Workspace guide',
      video: 'https://media.escosuave.com/support-central-agent-tour-v1.mp4',
      captions: HUB + '/captions/support-central-agent-tour-v1.vtt',
      pdf: HUB + '/guides/Support_Central_Agent_Quick_Guide_v1.pdf', page: HUB + '/agent/'
    }
  };
  var SECTIONS = [
    { label: 'End User', ids: ['end-user', 'equipment', 'advisories', 'drake-install', 'tech-audit', 'esign-pads'] },
    { label: 'Agent Experience', ids: ['agent'] }
  ];

  var IQ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>';
  var ICH = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>';
  var GO = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4"/></svg>';
  var IEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3h7v7"/><path d="M10 14L21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>';
  var IX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  var IPDFI = '<span class="es-ic pdf" aria-hidden="true"></span>';
  var IVIDI = '<span class="es-ic vid" aria-hidden="true"></span>';
  var hoverOK = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };
  var viewer = null;
  var activeMenu = null;
  var captionCache = {};

  function ensureFonts() {
    var links = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
    for (var i = 0; i < links.length; i++) {
      var h = links[i].getAttribute('href') || '';
      if (h.indexOf('DM+Serif+Display') > -1 && h.indexOf('DM+Sans') > -1) return;
    }
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap';
    l.setAttribute('data-sc-qg-fonts', '');
    document.head.appendChild(l);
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
    v.show = function (cfg, kind, opener) {
      clearTimeout(v.t);
      if (activeMenu) activeMenu.close();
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
      t.addEventListener('click', function () { render(t.getAttribute('data-k')); });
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

  function openViewer(guideId, kind, opener) {
    var cfg = GUIDES[guideId] || GUIDES['end-user'];
    if (!viewer) viewer = makeViewer();
    viewer.show(cfg, kind, opener);
  }

  function itemHTML(kind, id) {
    var g = GUIDES[id];
    return '<li><button type="button" class="sc-qg-item" data-g="' + id + '" data-k="' + kind + '">' +
      '<span class="sc-qg-item-ic" aria-hidden="true">' + (kind === 'pdf' ? IPDFI : IVIDI) + '</span>' +
      '<span class="es-txt"><span class="sc-qg-item-name">' + g.name + '</span><span class="sc-qg-item-desc">' + (kind === 'pdf' ? g.pdfDesc : g.videoDesc) + '</span></span>' +
      '<span class="sc-qg-item-go" aria-hidden="true">' + GO + '</span>' +
      '</button></li>';
  }
  function trayHTML(kind, i) {
    var label = kind === 'pdf' ? 'PDF Guides' : 'Video Guides';
    var desc = kind === 'pdf' ? 'Read illustrated step-by-step guides' : 'Watch short walkthroughs';
    var inner = '';
    SECTIONS.forEach(function (s) {
      inner += '<div class="sc-qg-sec"><span>' + s.label + '</span><i aria-hidden="true"></i></div><ul class="sc-qg-items">';
      s.ids.forEach(function (id) { inner += itemHTML(kind, id); });
      inner += '</ul>';
    });
    return '<div class="sc-qg-tray" data-tray="' + kind + '">' +
      '<button type="button" class="es-gi sc-qg-tray-btn" aria-expanded="false" aria-controls="sc-qg-tray-' + kind + '" style="--i:' + i + '">' +
      '<span class="es-gi-tile" aria-hidden="true">' + (kind === 'pdf' ? IPDFI : IVIDI) + '</span>' +
      '<span class="es-txt"><span class="es-name">' + label + '</span><span class="es-desc">' + desc + '</span></span>' +
      '<span class="es-go sc-qg-tray-go" aria-hidden="true">' + GO + '</span>' +
      '</button>' +
      '<div class="sc-qg-tray-body" id="sc-qg-tray-' + kind + '"><div class="sc-qg-tray-in">' + inner + '</div></div>' +
      '</div>';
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

  function buildMenu(mount) {
    var host = document.createElement('div');
    host.className = 'es-gd sc-qg';
    host.innerHTML =
      '<button class="es-gd-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="sc-qg-menu">' +
      '<span class="es-q" aria-hidden="true">' + IQ + '<i></i><i></i><i></i></span>' +
      '<span class="es-gd-t">Quick Guides</span>' +
      '<span class="es-gd-ch" aria-hidden="true">' + ICH + '</span>' +
      '</button>' +
      '<div class="es-gd-menu" id="sc-qg-menu" role="region" aria-label="Quick Guides"><div class="es-gd-in">' +
      '<div class="es-gd-head"><span class="es-eye">Quick Guides</span><span class="es-gd-sub">Choose how you want to learn</span></div>' +
      '<div class="sc-qg-trays">' + trayHTML('video', 0) + trayHTML('pdf', 1) + '</div>' +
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
      if (open) place();
      st.open = open;
      st.pinned = open && !!pin;
      host.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) setTray(null);
    }
    st.close = function () { set(false); };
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
        openViewer(it.getAttribute('data-g'), it.getAttribute('data-k'), btn);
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
        openViewer(id, kind, a);
      });
    });
  }

  function init() {
    ensureFonts();
    var mount = findMount();
    if (mount && !mount.getAttribute('data-sc-qg-built')) {
      mount.setAttribute('data-sc-qg-built', 'true');
      if (!mount.classList.contains('sc-qg-nav-item')) mount.classList.add('sc-qg-nav-item');
      buildMenu(mount);
    }
    wireMobileLinks();
  }
  window.SCQuickGuides = { open: openViewer };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

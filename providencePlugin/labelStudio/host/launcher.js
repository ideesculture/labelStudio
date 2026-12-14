// Launcher of labelStudio in the Providence pages (CONTRAT.md § g.3, g.5): opens the application in a full-screen
// iframe or in a tab, and speaks the postMessage v1 protocol on the Providence page side. Inserted once per page by
// lib/Launcher.php, after its settings (JSON element #labelstudio-launcher-conf); served by LsAssetsController, so
// that the Providence pages carry no inline script of the plugin. ES5, without jQuery.
(function () {
  if (window.LabelStudioLauncher) { return; }
  var NS = 'labelstudio', V = 1, FRAME = 'labelstudio-frame';
  var overlay = null, frame = null, savedOverflow = null, savedTitle = null;

  function qs(o) {
    var out = [];
    for (var k in o) { if (o.hasOwnProperty(k) && o[k] !== null && o[k] !== undefined && o[k] !== '') { out.push(encodeURIComponent(k) + '=' + encodeURIComponent(o[k])); } }
    return out.join('&');
  }
  function here() { return location.pathname + location.search; }
  function safePath(u) { return typeof u === 'string' && u.charAt(0) === '/' && u.charAt(1) !== '/' && u.charAt(1) !== '\\'; }
  // Address of this site: a local path (safePath, no control character or backslash) that resolves, over http(s),
  // to the origin of the page. The CSRF token is only ever sent to such an address.
  function sameOrigin(u) {
    if (!safePath(u) || /[\x00-\x1F\x7F\\]/.test(u)) { return false; }
    var a;
    try { a = new URL(u, location.href); } catch (e) { return false; }
    return (a.protocol === 'http:' || a.protocol === 'https:') && a.origin === location.origin;
  }
  // Settings of the page: a single JSON data element, looked for through the methods of Document.prototype (a
  // named element cannot replace them); null when missing, repeated, of another kind or not a JSON object
  function readConf(id) {
    var found = Document.prototype.querySelectorAll.call(document, '[id="' + id + '"]');
    if (found.length !== 1) { return null; }
    var el = found[0];
    if (el.tagName !== 'SCRIPT' || el.getAttribute('type') !== 'application/json') { return null; }
    var data;
    try { data = JSON.parse(el.textContent || ''); } catch (e) { return null; }
    return Object.prototype.toString.call(data) === '[object Object]' ? data : null;
  }

  // settings missing or with an address of another site: the launcher does nothing
  var C = readConf('labelstudio-launcher-conf');
  if (!C || !sameOrigin(C.hostUrl) || !sameOrigin(C.openUrl) || !sameOrigin(C.statusUrl)) { return; }

  function hostUrl(o, embed) {
    var p = { ctx: o.ctx || 'none', table: o.table, route: o.route || 'imprimer', embed: embed ? 1 : 0, 'return': o.returnUrl || here() };
    if (o.ctx === 'record') { p.id = o.id; }
    if (o.ctx === 'set') { p.set_id = o.setId; }
    if (o.ctx === 'find' && o.findType) { p.find_type = o.findType; }
    return C.hostUrl + '?' + qs(p);
  }

  function closeOverlay(refresh) {
    if (!overlay) { return; }
    overlay.parentNode.removeChild(overlay);
    overlay = null; frame = null;
    document.documentElement.style.overflow = savedOverflow || '';
    if (savedTitle !== null) { document.title = savedTitle; savedTitle = null; }
    if (refresh) { location.reload(); }
  }

  function requestClose() {
    if (!frame) { return; }
    var loading = overlay && overlay.getAttribute('data-ready') !== '1';
    if (loading) { closeOverlay(false); return; }
    try { frame.contentWindow.postMessage({ ns: NS, v: V, type: 'close-request' }, location.origin); } catch (e) { closeOverlay(false); }
  }

  function openOverlay(src) {
    closeOverlay(false);
    savedOverflow = document.documentElement.style.overflow;
    savedTitle = document.title;
    document.documentElement.style.overflow = 'hidden';
    overlay = document.createElement('div');
    overlay.id = 'labelstudio-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    var loading = document.createElement('div');
    loading.className = 'labelstudio-loading';
    loading.textContent = (C.texts && C.texts.loading) || '…';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'labelstudio-close';
    btn.textContent = (C.texts && C.texts.close) || 'Close';
    btn.onclick = function () { closeOverlay(false); }; // fallback, removed on "ready"
    frame = document.createElement('iframe');
    frame.name = FRAME;
    frame.title = 'labelstudio';
    overlay.appendChild(loading);
    overlay.appendChild(btn);
    overlay.appendChild(frame);
    document.body.appendChild(overlay);
    if (src) { frame.src = src; }
    return frame;
  }

  function onReady() {
    if (!overlay) { return; }
    overlay.setAttribute('data-ready', '1');
    var l = overlay.querySelector('.labelstudio-loading'); if (l) { l.parentNode.removeChild(l); }
    var b = overlay.querySelector('.labelstudio-close'); if (b) { b.parentNode.removeChild(b); }
  }

  window.addEventListener('message', function (ev) {
    if (ev.origin !== location.origin || !frame || ev.source !== frame.contentWindow) { return; }
    var m = ev.data;
    if (!m || m.ns !== NS || m.v !== V) { return; }
    switch (m.type) {
      case 'ready': onReady(); break;
      case 'close': closeOverlay(!!m.refresh); break;
      case 'navigate':
        if (safePath(m.url)) { closeOverlay(false); location.href = m.url; }
        break;
      case 'session-expired': closeOverlay(false); location.reload(); break;
      case 'title': if (typeof m.title === 'string') { document.title = m.title; } break;
    }
  });
  document.addEventListener('keydown', function (ev) {
    if (overlay && (ev.key === 'Escape' || ev.keyCode === 27)) { requestClose(); }
  });

  function postIds(table, ids, mode, token) {
    var target = '_blank';
    if (mode === 'iframe') { openOverlay(null); target = FRAME; }
    var f = document.createElement('form');
    f.method = 'post';
    f.action = C.openUrl;
    f.target = target;
    f.style.display = 'none';
    var fields = { csrfToken: token || '', table: table, ids: ids.join(','), embed: mode === 'iframe' ? '1' : '0', 'return': here(), route: 'imprimer' };
    for (var k in fields) {
      if (fields.hasOwnProperty(k)) { var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = fields[k]; f.appendChild(i); }
    }
    document.body.appendChild(f);
    f.submit();
    f.parentNode.removeChild(f);
  }

  function open(o) {
    o = o || {};
    var mode = o.mode || C.openMode || 'iframe';
    if (o.ctx === 'ids') { postIds(o.table, o.ids || [], mode, o.csrfToken); return; }
    if (mode === 'tab') { window.open(hostUrl(o, false), '_blank'); return; }
    openOverlay(hostUrl(o, true));
  }

  function checkedIds() {
    // same selector as Providence ("Add to set"); the page may contain several #caFindResultsForm
    var boxes = document.querySelectorAll('#caFindResultsForm input.addItemToSetControl:checked'), ids = [];
    for (var i = 0; i < boxes.length; i++) {
      var v = parseInt(boxes[i].value, 10);
      if (!(v > 0)) { var mm = /(\d+)$/.exec(boxes[i].name || boxes[i].id || ''); v = mm ? parseInt(mm[1], 10) : 0; }
      if (v > 0 && ids.indexOf(v) < 0) { ids.push(v); }
    }
    return ids;
  }

  function refreshChecked() {
    var blocks = document.querySelectorAll('.labelstudio-results');
    var n = checkedIds().length;
    for (var i = 0; i < blocks.length; i++) {
      var box = blocks[i].querySelector('.labelstudio-checked');
      var a = blocks[i].querySelector('.labelstudio-launch-ids');
      if (!box || !a) { continue; }
      box.hidden = n === 0;
      a.textContent = (a.getAttribute('data-label') || '').replace('{count}', String(n));
    }
  }

  // The token of the results block is spent by LsHost/Open (recent Providence versions accept a token only
  // once): a new one is read from Status for the next submission.
  function renewToken(link) {
    if (!C.statusUrl) { return; }
    var x = new XMLHttpRequest();
    x.open('GET', C.statusUrl);
    x.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    x.setRequestHeader('Accept', 'application/json');
    x.onload = function () {
      var data = null;
      try { data = JSON.parse(x.responseText); } catch (e) { data = null; }
      var token = data && data.ok === true && data.data ? data.data.csrfToken : null;
      if (typeof token === 'string' && token !== '') { link.setAttribute('data-csrf', token); }
    };
    x.send(null);
  }

  document.addEventListener('change', function (ev) {
    var t = ev.target;
    if (t && t.className && String(t.className).indexOf('addItemToSetControl') >= 0) { refreshChecked(); }
  }, true);
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    while (t && t !== document && !(t.className && (/\blabelstudio-launch(-ids)?\b/).test(String(t.className)))) { t = t.parentNode; }
    if (!t || t === document) {
      // Providence "check all": read the checkboxes again once it has run
      setTimeout(refreshChecked, 0);
      return;
    }
    var newTab = ev.ctrlKey || ev.metaKey || ev.shiftKey || (ev.button && ev.button !== 0);
    if (/\blabelstudio-launch-ids\b/.test(String(t.className))) {
      ev.preventDefault();
      var ids = checkedIds();
      if (ids.length) {
        postIds(t.getAttribute('data-table'), ids, newTab ? 'tab' : (C.openMode || 'iframe'), t.getAttribute('data-csrf'));
        renewToken(t);
      }
      return;
    }
    if (newTab || C.openMode === 'tab') { return; }
    var o = null;
    try { o = JSON.parse(t.getAttribute('data-labelstudio') || 'null'); } catch (e) { o = null; }
    if (!o) { return; }
    ev.preventDefault();
    o.mode = 'iframe';
    o.returnUrl = here();
    open(o);
  });

  window.LabelStudioLauncher = { open: open, close: requestClose, refreshChecked: refreshChecked };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', refreshChecked); } else { refreshChecked(); }
}());

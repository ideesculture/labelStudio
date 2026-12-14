// Installation screen of the plugin (views/installation_html.php) and fallback page of the host page
// (LsHostController::fallbackPage): buttons that call the plugin API (Migrate, SettingsSave, EngineCheck). Served by
// LsAssetsController; its settings come from the JSON element #labelstudio-install-conf, so that no inline script is
// needed. ES5, without jQuery.
(function () {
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

  // settings missing or an API of another site: the buttons do nothing (the token never leaves this site)
  var B = readConf('labelstudio-install-conf');
  if (!B || !sameOrigin(B.apiBase)) { return; }
  var token = typeof B.csrfToken === 'string' ? B.csrfToken : '';
  var busy = false;

  function show(text) {
    var r = document.getElementById('labelstudio-result');
    if (!r) { return; }
    r.textContent = text;
    r.hidden = false;
  }

  function parse(x) {
    try { return JSON.parse(x.responseText); } catch (e) { return null; }
  }

  // Recent Providence versions accept a CSRF token only once: every answer to a POST carries a new one
  function takeToken(x, data) {
    var t = x.getResponseHeader('X-CSRF-Token') || (data && data.meta && data.meta.csrfToken) || '';
    if (typeof t === 'string' && t !== '') { token = t; }
  }

  function request(method, action, body, done) {
    var x = new XMLHttpRequest();
    x.open(method, B.apiBase + '/' + action);
    x.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
    x.setRequestHeader('Accept', 'application/json');
    if (method === 'POST') {
      x.setRequestHeader('Content-Type', 'application/json');
      x.setRequestHeader('X-CSRF-Token', token);
    }
    x.onload = function () {
      var data = parse(x);
      takeToken(x, data);
      done(x, data);
    };
    x.onerror = function () { done(x, null); };
    x.send(body === null ? null : JSON.stringify(body));
  }

  function fail(x, data) {
    busy = false;
    show((data && data.error && data.error.message) ? data.error.message : ('HTTP ' + x.status));
  }

  // POST to the plugin API; calls done() on success, shows the server message otherwise. A token refused
  // (CSRF_INVALID: nothing was done) is replaced once by the one of GET Status, and the request sent again.
  function post(action, body, done, retried) {
    request('POST', action, body, function (x, data) {
      if (x.status >= 200 && x.status < 300 && data && data.ok !== false) { done(); return; }
      if (!retried && data && data.error && data.error.code === 'CSRF_INVALID') {
        request('GET', 'Status', null, function (s, status) {
          var t = status && status.ok === true && status.data ? status.data.csrfToken : null;
          if (typeof t === 'string' && t !== '') {
            token = t;
            post(action, body, done, true);
          } else {
            fail(x, data);
          }
        });
        return;
      }
      fail(x, data);
    });
  }

  function reload() { window.location.reload(); }

  function bind(id, handler) {
    var b = document.getElementById(id);
    if (!b) { return; }
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (busy) { return; }
      busy = true;
      handler();
    });
  }

  bind('labelstudio-migrate', function () { post('Migrate', { target: B.target }, reload); });
  bind('labelstudio-recheck', function () {
    var p = document.getElementById('labelstudio-path');
    var path = p ? p.value.trim() : '';
    var check = function () { post('EngineCheck', {}, reload); };
    if (path !== '') { post('SettingsSave', { wkhtmltopdfPath: path }, check); } else { check(); }
  });
}());

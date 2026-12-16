// Buttons of the installation screen and of the fallback page. External file: no inline script. ES5, no jQuery.
(function () {
  function safePath(u) { return typeof u === 'string' && u.charAt(0) === '/' && u.charAt(1) !== '/' && u.charAt(1) !== '\\'; }
  // Address of this site: local path whose resolved origin is the page origin. The CSRF token never goes elsewhere.
  function sameOrigin(u) {
    if (!safePath(u) || /[\x00-\x1F\x7F\\]/.test(u)) { return false; }
    var a;
    try { a = new URL(u, location.href); } catch (e) { return false; }
    return (a.protocol === 'http:' || a.protocol === 'https:') && a.origin === location.origin;
  }
  // Settings from the only matching JSON element, else null. Document.prototype methods: a named element cannot shadow them.
  function readConf(id) {
    var found = Document.prototype.querySelectorAll.call(document, '[id="' + id + '"]');
    if (found.length !== 1) { return null; }
    var el = found[0];
    if (el.tagName !== 'SCRIPT' || el.getAttribute('type') !== 'application/json') { return null; }
    var data;
    try { data = JSON.parse(el.textContent || ''); } catch (e) { return null; }
    return Object.prototype.toString.call(data) === '[object Object]' ? data : null;
  }

  // Without valid settings the buttons do nothing.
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

  // Recent Providence versions accept a CSRF token once: each POST answer carries a new one.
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

  // On CSRF_INVALID (nothing was done), takes a new token from Status and retries once.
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
  // The path of the PDF engine is never sent: it comes from the configuration files only.
  bind('labelstudio-recheck', function () { post('EngineCheck', {}, reload); });
}());

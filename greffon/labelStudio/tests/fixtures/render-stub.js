/* ----------------------------------------------------------------------
 * labelstudio, greffon CollectiveAccess Providence
 * Copyright (C) 2026 IdéesCulture
 *
 * Ce programme est un logiciel libre : vous pouvez le redistribuer et/ou le
 * modifier selon les termes de la licence publique générale GNU publiée par la
 * Free Software Foundation, version 3 de la licence. Il est distribué dans
 * l'espoir d'être utile, mais sans aucune garantie. Voir le fichier LICENSE ou
 * <https://www.gnu.org/licenses/gpl-3.0.html>.
 * ----------------------------------------------------------------------
 *
 * Moteur de rendu minimal pour les essais du lot L1 (CONTRAT.md § i.5),
 * en attendant print/render.js (lot L4). Même point d'entrée run(doc) :
 * pages aux dimensions du papier, cadre de chaque étiquette et texte brut
 * des éléments, puis LSOK:<pages>:<étiquettes> et window.status.
 * ES5 seulement (QtWebKit de wkhtmltopdf).
 */
var LabelStudioPrint = (function () {
  'use strict';
  var PAPERS = { A5: [148, 210], A4: [210, 297], A3: [297, 420] };
  var EPS = 0.01;

  function paper(sheet) {
    var w, h;
    if (sheet.paper === 'custom') { w = sheet.custom.w; h = sheet.custom.h; }
    else { var p = PAPERS[sheet.paper] || PAPERS.A4; w = p[0]; h = p[1]; }
    var s = Math.min(w, h), l = Math.max(w, h);
    return sheet.orientation === 'landscape' ? { w: l, h: s } : { w: s, h: l };
  }
  function fit(avail, size, gap) {
    if (size <= 0 || avail <= 0) { return 0; }
    return Math.max(0, Math.floor((avail + gap + EPS) / (size + gap)));
  }
  function layout(template, sheet) {
    var P = paper(sheet), m = sheet.margins, g = sheet.gap, L = template.label;
    var cols = sheet.force ? Math.max(1, Math.round(sheet.cols) || 1) : fit(P.w - m.left - m.right, L.width, g.h);
    var rows = sheet.force ? Math.max(1, Math.round(sheet.rows) || 1) : fit(P.h - m.top - m.bottom, L.height, g.v);
    return { paper: P, cols: cols, rows: rows, perPage: cols * rows,
      stepX: L.width + g.h, stepY: L.height + g.v, left: m.left, top: m.top };
  }
  function paginate(doc) {
    var lay = layout(doc.template, doc.sheet), per = lay.perPage, sheet = doc.sheet;
    var start = Math.min(Math.max(0, Math.round(sheet.start) || 0), per);
    var copies = Math.max(1, Math.round(sheet.copies) || 1);
    var seq = [], i, c, pages = [], k = 0, page;
    for (i = 0; i < doc.records.length; i++) { for (c = 0; c < copies; c++) { seq.push(i); } }
    do {
      page = [];
      for (i = 0; i < per; i++) {
        if (pages.length === 0 && i < start) { page.push(null); }
        else { page.push(k < seq.length ? seq[k++] : null); }
      }
      pages.push(page);
    } while (k < seq.length);
    return { layout: lay, pages: pages };
  }
  function text(rec, el, doc) {
    var v = '';
    if (el.source === 'free') { v = el.text || ''; }
    else if (el.source === 'today') { v = doc.today || ''; }
    else if (el.source === 'input') { v = (doc.inputs && doc.inputs[el.id]) || el.text || ''; }
    else if (rec && rec.values) { v = rec.values[el.source] || ''; }
    if (v === '') { return ''; }
    return (el.prefix || '') + v + (el.suffix || '');
  }
  function box(parent, x, y, w, h) {
    var d = document.createElement('div');
    d.style.position = 'absolute';
    d.style.left = x + 'mm'; d.style.top = y + 'mm'; d.style.width = w + 'mm'; d.style.height = h + 'mm';
    d.style.overflow = 'hidden';
    parent.appendChild(d);
    return d;
  }
  function renderDocument(doc, container) {
    var p = paginate(doc), lay = p.layout, L = doc.template.label, labels = 0, n, i, j;
    var from = (doc.pageRange && doc.pageRange.from) || 1;
    var to = (doc.pageRange && doc.pageRange.to) || p.pages.length;
    var frag = document.createElement('div');
    for (n = from; n <= to && n <= p.pages.length; n++) {
      var pg = document.createElement('div');
      pg.className = 'ls-page';
      pg.style.position = 'relative'; pg.style.overflow = 'hidden';
      pg.style.width = lay.paper.w + 'mm'; pg.style.height = lay.paper.h + 'mm';
      if (n < to && n < p.pages.length) { pg.style.pageBreakAfter = 'always'; }
      for (i = 0; i < p.pages[n - 1].length; i++) {
        var r = p.pages[n - 1][i];
        if (r === null) { continue; }
        var x = lay.left + (i % lay.cols) * lay.stepX, y = lay.top + Math.floor(i / lay.cols) * lay.stepY;
        var cell = box(pg, x, y, L.width, L.height);
        cell.style.border = '0.1mm solid #8d949c';
        cell.style.boxSizing = 'border-box';
        for (j = 0; j < doc.template.elements.length; j++) {
          var el = doc.template.elements[j];
          if (el.hidden || el.type === 'line' || el.type === 'rect' || el.type === 'image') { continue; }
          var t = text(doc.records[r], el, doc);
          if (t === '') { continue; }
          var e = box(cell, el.x, el.y, el.w, el.h);
          e.style.fontFamily = 'sans-serif';
          e.style.fontSize = ((el.style && el.style.size) || 8) + 'pt';
          e.appendChild(document.createTextNode(t));
        }
        labels++;
      }
      frag.appendChild(pg);
    }
    container.appendChild(frag);
    return { pages: Math.max(0, Math.min(to, p.pages.length) - from + 1), labels: labels };
  }
  function run(doc) {
    try {
      var all = paginate(doc).pages.length;
      if (doc.limits && all > doc.limits.maxPages) {
        console.log('LSERR:TOO_MANY_PAGES:' + all);
      } else {
        document.body.style.margin = '0';
        var res = renderDocument(doc, document.body);
        console.log('LSOK:' + res.pages + ':' + res.labels);
      }
    } catch (e) {
      console.log('LSERR:STUB_ERROR:' + (e && e.message ? e.message : e));
    }
    window.status = 'labelstudio-ready';
  }
  return { version: 'stub', layout: layout, paginate: paginate, renderDocument: renderDocument, run: run };
}());

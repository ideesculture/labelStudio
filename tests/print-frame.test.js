// Shared engine loaded by URL in the plugin (lib/engine.js, lib/printing.js): no script or style given as text,
// so that a strict Content Security Policy (script-src 'self', style-src 'self') allows the printing frame.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const renderJs = fs.readFileSync(path.resolve(__dirname, '../providencePlugin/labelStudio/print/render.js'), 'utf8')

// Document that records what is added to it; a script or a style sheet "loads" at once
function fakeWindow({ withQrcode = false, fontFace = true } = {}) {
  const added = []
  const doc = {
    documentElement: {},
    title: '',
    adoptedStyleSheets: [],
    fonts: { added: [], add(f) { this.added.push(f) } },
    head: { appendChild(el) { added.push(el); setTimeout(() => el.onload && el.onload()) } },
    createElement: (tag) => ({ tag }),
  }
  const win = { document: doc, qrcode: withQrcode ? {} : undefined }
  doc.defaultView = win
  win.CSSStyleSheet = class { replaceSync(text) { this.text = text } }
  if (fontFace) win.FontFace = class { constructor(family, src, desc) { Object.assign(this, { family, src, ...desc }) } }
  return { win, doc, added }
}

const BOOT = { apiBase: '/api', csrfToken: 'x', printBase: '/ca/index.php/labelStudio/LsAssets/Get/print', fontsBase: '/fonts/', context: {} }

beforeEach(() => {
  vi.resetModules()
  new Function(renderJs).call(window)
})

afterEach(() => {
  delete window.LABELSTUDIO_BOOT
})

describe('engine loaded by URL', () => {
  it('adds script elements with a source, in order, without text', async () => {
    const { loadPrintScripts } = await import('../src/lib/engine.js')
    const { doc, added } = fakeWindow()
    await loadPrintScripts(doc, BOOT.printBase)
    expect(added.map((s) => s.tag)).toEqual(['script', 'script'])
    expect(added.map((s) => s.src)).toEqual([
      location.origin + '/ca/index.php/labelStudio/LsAssets/Get/print/qrcode.js',
      location.origin + '/ca/index.php/labelStudio/LsAssets/Get/print/render.js',
    ])
    expect(added.every((s) => s.async === false && s.textContent === undefined)).toBe(true)
  })

  it('fails when a script cannot be loaded', async () => {
    const { loadPrintScripts } = await import('../src/lib/engine.js')
    const { doc } = fakeWindow({ withQrcode: true })
    doc.head.appendChild = (el) => setTimeout(() => el.onerror())
    await expect(loadPrintScripts(doc, BOOT.printBase)).rejects.toThrow('The print engine could not be loaded.')
  })

  it('prepares the printing frame of the plugin without inline script or style', async () => {
    window.LABELSTUDIO_BOOT = BOOT
    const { prepareFrame } = await import('../src/lib/printing.js')
    const { win, doc, added } = fakeWindow()
    const full = { v: 1, mode: 'screen', fontBase: 'https://h/fonts/', sheet: {} }
    const printDoc = await prepareFrame(win, full, { w: 210, h: 297 })
    expect(added.map((e) => e.tag)).toEqual(['link', 'script', 'script'])
    expect(added[0]).toMatchObject({ rel: 'stylesheet', href: location.origin + BOOT.printBase + '/print.css' })
    expect(added.some((e) => e.tag === 'style' || e.textContent !== undefined)).toBe(false)
    expect(doc.adoptedStyleSheets.map((s) => s.text)).toEqual(['@page { size: 210mm 297mm; margin: 0; }'])
    // fonts declared through the FontFace API: the engine does not write its <style> of @font-face rules
    expect(doc.fonts.added.length).toBeGreaterThan(10)
    expect(doc.fonts.added[0].src).toMatch(/^url\("https:\/\/h\/fonts\/[\w-]+\.ttf"\) format\("truetype"\)$/)
    expect(printDoc.fontBase).toBeUndefined()
    expect(printDoc).toMatchObject({ v: 1, mode: 'screen' })
  })

  it('never falls back on a <style> of fonts in the plugin', async () => {
    window.LABELSTUDIO_BOOT = BOOT
    const { prepareFrame } = await import('../src/lib/printing.js')
    const { win, added } = fakeWindow({ fontFace: false })
    await expect(prepareFrame(win, { v: 1, fontBase: 'https://h/fonts/' }, { w: 100, h: 50 })).rejects.toThrow(/too old/)
    expect(added.some((e) => e.tag === 'style')).toBe(false)
  })

  it('loads the engine by URL at start-up when the host page has not', async () => {
    delete window.LabelStudioPrint
    window.LABELSTUDIO_BOOT = BOOT
    const appended = []
    const spy = vi.spyOn(document.head, 'appendChild').mockImplementation((el) => {
      appended.push(el)
      setTimeout(() => el.onload())
      return el
    })
    const { initEngine, engineReady } = await import('../src/lib/engine.js')
    initEngine()
    await engineReady()
    spy.mockRestore()
    expect(appended.map((el) => [el.tagName, el.getAttribute('src'), el.textContent])).toEqual([
      ['SCRIPT', location.origin + BOOT.printBase + '/qrcode.js', ''],
      ['SCRIPT', location.origin + BOOT.printBase + '/render.js', ''],
    ])
  })
})

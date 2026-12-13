// Router (router.js): the parameter of the address is a template id on the print and editor screens and a table
// on the configuration screen, each under its own name, cleared by a redirection; the addresses themselves do not
// change, and the configuration screen rewrites its address only when the table changes.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const at = (address) => history.replaceState(null, '', location.pathname + address)

beforeEach(() => {
  vi.resetModules()
  delete window.LABELSTUDIO_BOOT
})
afterEach(() => at(''))

describe('route parameter', () => {
  it('is a table on the configuration screen', async () => {
    at('#/configuration/ca_entities')
    const { initRouter, route } = await import('../src/router.js')
    const stop = initRouter()
    expect(route).toMatchObject({ name: 'config', table: 'ca_entities', templateId: null })
    stop()
  })

  it('is a template id on the print and editor screens', async () => {
    at('#/imprimer/s12')
    const { initRouter, route } = await import('../src/router.js')
    const stop = initRouter()
    expect(route).toMatchObject({ name: 'print', templateId: 's12', table: null })
    location.hash = '#/editeur/m3'
    await vi.waitFor(() => expect(route.name).toBe('editor'))
    expect(route).toMatchObject({ templateId: 'm3', table: null })
    location.hash = '#/configuration'
    await vi.waitFor(() => expect(route.name).toBe('config'))
    expect(route).toMatchObject({ templateId: null, table: null })
    stop()
  })

  it('clears the parameter of the address when the screen is redirected', async () => {
    // tablets have no configuration screen: the print screen is shown instead, without the table
    at('?appareil=tablette#/configuration/ca_entities')
    const { initDevice } = await import('../src/lib/device.js')
    const { initRouter, route } = await import('../src/router.js')
    initDevice()
    const stop = initRouter()
    expect(route).toMatchObject({ name: 'print', table: null, templateId: null })
    stop()
  })

  it('keeps the addresses of the screens', async () => {
    at('#/imprimer')
    const { initRouter, go } = await import('../src/router.js')
    const stop = initRouter()
    go('config', 'ca_objects')
    expect(location.hash).toBe('#/configuration/ca_objects')
    go('print', 'fichier')
    expect(location.hash).toBe('#/imprimer/fichier')
    go('editor')
    expect(location.hash).toBe('#/editeur')
    stop()
  })

  it('gives the configuration screen the table of the address', async () => {
    at('#/configuration/ca_entities')
    const { initRouter } = await import('../src/router.js')
    const stop = initRouter()
    const { createApp } = await import('vue')
    const ConfigScreen = (await import('../src/components/ConfigScreen.vue')).default
    document.body.innerHTML = '<div id="app"></div>'
    const app = createApp(ConfigScreen)
    app.mount('#app')
    await vi.waitFor(() => expect(document.querySelector('.filters select')?.value).toBe('ca_entities'))
    // a change of type alone keeps the address; a change of table writes the new one
    const replace = vi.spyOn(history, 'replaceState')
    const choose = async (select, value) => {
      select.value = value
      select.dispatchEvent(new Event('change'))
      await new Promise((r) => setTimeout(r, 0))
    }
    const [tableSelect, typeSelect] = document.querySelectorAll('.filters select')
    await choose(typeSelect, 'ind')
    expect(replace).not.toHaveBeenCalled()
    await choose(tableSelect, 'ca_objects')
    expect(location.hash).toBe('#/configuration/ca_objects')
    replace.mockRestore()
    app.unmount()
    stop()
  })
})

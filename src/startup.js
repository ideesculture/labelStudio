// Start-up of the application (main.js), before the first screen is mounted. Order:
// 1. device: tablet or computer (address, cookie, user agent), needed by the router;
// 2. rendering engine: shared script print/render.js, unless the host page has already loaded it;
// 3. host page: close request of the parent page (iframe);
// 4. demonstration: administrator switch (data/demo.js, empty in the plugin);
// 5. editor: display preferences, local draft, undo history; plugin: preview records and field catalogue,
//    which wait for the selection of the host page (read by App.vue once the plugin is usable);
// 6. router: screen given by the address, then its changes.
// The selection and the template library are read by App.vue once mounted (start()).
import { initDevice } from './lib/device'
import { initEngine } from './lib/engine'
import { initHost } from './lib/host'
import { initDemo } from './data/demo'
import { initStore } from './store'
import { initRouter } from './router'

/** Runs the start-up; returns the function that removes the window listeners it added (tests). */
export function initApp() {
  initDevice()
  initEngine()
  const stopHost = initHost()
  initDemo()
  initStore()
  const stopRouter = initRouter()
  return () => {
    stopHost()
    stopRouter()
  }
}

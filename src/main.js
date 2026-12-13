import { createApp } from 'vue'
import App from './App.vue'
import { installErrorHandlers } from './errors'
import { initApp } from './startup'
import './style.css'

const app = createApp(App)
installErrorHandlers(app)
initApp()
app.mount('#app')

import { createApp } from 'vue'
import App from './App.vue'
import { installErrorHandlers } from './errors'
import { startApp } from './startup'
import './style.css'

const app = createApp(App)
installErrorHandlers(app)
startApp(() => app.mount('#app'))

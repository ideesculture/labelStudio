import { createApp } from 'vue'
import App from './App.vue'
import { installErrorHandlers } from './errors'
import './style.css'

const app = createApp(App)
installErrorHandlers(app)
app.mount('#app')

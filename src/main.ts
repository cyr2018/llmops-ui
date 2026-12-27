import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Arcovue from '@arco-design/web-vue'

import App from './App.vue'
import router from './router'
import '@/assets/styles/main.css'
import '@arco-design/web-vue/dist/arco.css'
const app = createApp(App)
app.use(Arcovue)

app.use(createPinia())
app.use(router)

app.mount('#app')

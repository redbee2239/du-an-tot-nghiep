import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import './style.css'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/authStore'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ElementPlus)

// Khôi phục phiên đăng nhập từ localStorage trước khi mount
const authStore = useAuthStore()
authStore.hydrate()

app.mount('#app')

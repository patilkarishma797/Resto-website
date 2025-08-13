import { createApp } from 'vue'
import App from './App.vue'
import router from './routers'
import '@fortawesome/fontawesome-free/css/all.min.css';
import Vue3Toastify from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'
import { createVfm } from 'vue-final-modal'
import 'vue-final-modal/style.css'
const app = createApp(App)
const vfm = createVfm()
app.use(router)

app.use(Vue3Toastify, {
    autoClose: 3000, // Toast disappears after 3 seconds
    position: 'top-right', // You can change to 'bottom-center' etc.
})
app.use(vfm)

app.mount('#app')
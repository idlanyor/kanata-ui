import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import '@fortawesome/fontawesome-free/css/all.min.css'
import '../tokens/theme.css'

createApp(App)
  .use(router)
  .mount('#app')

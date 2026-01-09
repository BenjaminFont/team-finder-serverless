import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { VueFire, VueFireFirestoreOptionsAPI } from 'vuefire'

import App from './App.vue'
import router from './router'
import { app as firebaseApp } from './lib/firebase'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(VueFire, {
  firebaseApp,
  modules: [VueFireFirestoreOptionsAPI()],
})

app.mount('#app')

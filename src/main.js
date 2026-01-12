import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // borrar si no usas router

// Vuetify 3
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// iconos opcionales (si usas mdi)
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
  components,
  directives,
  // opcional: tema básico
  theme: {
    defaultTheme: 'light'
  }
})

const app = createApp(App)
app.use(router) // si usas router
app.use(vuetify)
app.mount('#app')
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import { router } from './router'
import App from './App.vue'
import './style.css'

const saved = localStorage.getItem('mok.tema') ?? 'light'
const vuetify = createVuetify({
  theme: {
    defaultTheme: saved,
    themes: {
      light: { colors: { primary: '#2f5bea', secondary: '#64748b', success: '#16a34a', error: '#dc2626', background: '#f6f7fb', surface: '#ffffff' } },
      dark: { colors: { primary: '#7c9cff', secondary: '#94a3b8', success: '#4ade80', error: '#f87171', background: '#0f1115', surface: '#171a21' } },
    },
  },
  defaults: {
    VCard: { rounded: 'lg', elevation: 0, border: true },
    VBtn: { rounded: 'lg', style: 'text-transform:none;letter-spacing:0' },
    VTextField: { variant: 'outlined', density: 'comfortable' },
    VSelect: { variant: 'outlined', density: 'comfortable' },
  },
})

createApp(App).use(createPinia()).use(router).use(vuetify).mount('#app')

import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// em `npm run dev` a mesma API do histórico roda dentro do Vite
const apiLocal = (): Plugin => ({
  name: 'mok-api-local',
  async configureServer(server) {
    const { manipular } = await import('./server/api.mjs')
    server.middlewares.use((req, res, next) => { manipular(req, res).then((tratou) => tratou || next()) })
  },
})

export default defineConfig({
  plugins: [vue(), vuetify({ autoImport: true }), apiLocal()],
})

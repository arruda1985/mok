import { defineConfig, loadEnv, type Plugin } from 'vite'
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

// CSP no próprio HTML: vale em qualquer servidor (sun7, nginx, Cloudflare). Só no build; o dev precisa de eval/HMR.
const csp = (env: Record<string, string>): Plugin => ({
  name: 'mok-csp',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      const api = env.VITE_SUPABASE_URL ?? ''
      const politica = [
        "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:",
        "font-src 'self' data:", `connect-src 'self' ${api}`.trim(), "object-src 'none'", "base-uri 'self'", "form-action 'self'",
      ].join('; ')
      return html.replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${politica}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`)
    },
  },
})

// loadEnv junta .env* e as variáveis do ambiente do build (as VITE_ passadas pelo painel/Docker)
export default defineConfig(({ mode }) => ({
  plugins: [vue(), vuetify({ autoImport: true }), apiLocal(), csp(loadEnv(mode, '.', 'VITE_'))],
}))

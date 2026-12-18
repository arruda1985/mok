// Teste de fumaça do Supabase self-hosted: confere se tudo que o app precisa responde como esperado.
// Uso: node deploy/verificar.mjs [https://app.sun7.cloud] [--usuario-teste]   (o argumento é o endereço do app, para conferir o CORS)
// Lê VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY de .env.production.local (ou do ambiente).
import { existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
for (const f of ['.env.production.local', '.env.local']) if (existsSync(resolve(raiz, f))) process.loadEnvFile(resolve(raiz, f))
const url = (process.env.VITE_SUPABASE_URL ?? '').replace(/\/$/, '')
const anon = process.env.VITE_SUPABASE_ANON_KEY ?? ''
const app = process.argv[2] ? new URL(process.argv[2]).origin : null
if (!url || !anon) { console.error('Faltam VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (.env.production.local)'); process.exit(2) }

const h = { apikey: anon, Authorization: `Bearer ${anon}` }
let falhas = 0
const ver = async (nome, fn) => {
  try { const r = await fn(); if (r === true) console.log('ok     ', nome); else { falhas++; console.log('FALHOU ', nome, '—', r) } }
  catch (e) { falhas++; console.log('FALHOU ', nome, '—', e.message) }
}
const get = (p, init = {}) => fetch(url + p, { ...init, headers: { ...h, ...init.headers } })

await ver('Auth responde (/auth/v1/health)', async () => { const r = await get('/auth/v1/health'); return r.status === 200 || `status ${r.status}` })
// (o /rest/v1/ raiz exige service_role nas versões novas; /auth/v1/settings aceita a chave anônima)
await ver('Chave anônima aceita pelo gateway', async () => { const r = await get('/auth/v1/settings'); return r.status === 200 || `status ${r.status} (ANON_KEY não bate com o JWT_SECRET?)` })

for (const t of ['perfis', 'pagamentos', 'tentativas', 'sessoes']) {
  await ver(`tabela ${t} existe e o anônimo não acessa`, async () => {
    const r = await get(`/rest/v1/${t}?select=*`)
    const c = await r.json().catch(() => null)
    if (r.status === 404) return 'não existe — a migration não foi aplicada'
    if ((r.status === 401 || r.status === 403) && c?.code === '42501') return true // sem GRANT para anon: o mais seguro
    return (r.status === 200 && Array.isArray(c) && c.length === 0) || `status ${r.status}: ${JSON.stringify(c).slice(0, 120)}`
  })
}
await ver('creditar() bloqueada para o anônimo', async () => {
  const r = await get('/rest/v1/rpc/creditar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ p_session: 'x', p_user: '00000000-0000-0000-0000-000000000000', p_plano: 'x', p_meses: 1, p_valor: 1 }) })
  return [401, 403, 404].includes(r.status) || `status ${r.status} — PERIGO: qualquer um poderia liberar acesso`
})
await ver('gravar histórico sem login é recusado', async () => {
  const r = await get('/rest/v1/tentativas', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sessao: 'x', qid: 'x', ts: 1 }) })
  return [401, 403].includes(r.status) || `status ${r.status}`
})

await ver('função criar-checkout no ar (sem login → 401 da própria função)', async () => {
  const r = await get('/functions/v1/criar-checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"plano":"x"}' })
  const t = await r.text()
  if (r.status === 401 && /Entre na sua conta/.test(t)) return true
  if (r.status === 401) return 'o gateway barrou antes da função: defina FUNCTIONS_VERIFY_JWT=false no .env do Supabase'
  return `status ${r.status}: ${t.slice(0, 120)} (APP_URL / STRIPE_* definidos no edge-runtime?)`
})
if (app) await ver(`CORS da criar-checkout libera ${app}`, async () => {
  const r = await get('/functions/v1/criar-checkout', { method: 'OPTIONS', headers: { Origin: app } })
  const o = r.headers.get('access-control-allow-origin')
  return o === app || `devolveu ${o} (APP_URL tem que ser o endereço do app)`
})
await ver('função stripe-webhook no ar (sem assinatura → 400)', async () => {
  const r = await get('/functions/v1/stripe-webhook', { method: 'POST', body: '{}' })
  return r.status === 400 || (r.status === 401 ? 'o gateway barrou: FUNCTIONS_VERIFY_JWT=false' : `status ${r.status}`)
})

await ver('configuração do Auth', async () => {
  const s = await (await get('/auth/v1/settings')).json()
  console.log(`         e-mail ${s.external?.email ? 'ligado' : 'DESLIGADO'}; cadastro ${s.disable_signup ? 'FECHADO' : 'aberto'}; confirmação por e-mail ${s.mailer_autoconfirm ? 'desligada (entra direto)' : 'ligada (precisa de SMTP)'}`)
  return s.external?.email === true && !s.disable_signup || 'login por e-mail desligado ou cadastro fechado'
})

if (process.argv.includes('--usuario-teste')) {
  // cria uma conta de teste (precisa de autoconfirm ligado) e confere o que um usuário logado sem plano consegue
  const email = `verificar-${Date.now()}@example.com`
  const su = await fetch(url + '/auth/v1/signup', { method: 'POST', headers: { ...h, 'content-type': 'application/json' }, body: JSON.stringify({ email, password: 'Verificar-' + Date.now() }) }).then((r) => r.json())
  const token = su.access_token
  console.log(`\nusuário de teste: ${email} (apague depois no Studio → Authentication)`)
  const a = token ? { apikey: anon, Authorization: `Bearer ${token}` } : null
  const como = (p, init = {}) => fetch(url + p, { ...init, headers: { ...a, 'content-type': 'application/json', ...init.headers } })
  await ver('cadastro de teste entra direto', async () => token ? true : 'sem sessão: confirmação por e-mail ligada?')
  if (token) {
    for (const t of ['perfis', 'pagamentos', 'tentativas', 'sessoes']) {
      await ver(`logado lê ${t} (vazio)`, async () => { const r = await como(`/rest/v1/${t}?select=*`); const c = await r.json(); return (r.status === 200 && c.length === 0) || `status ${r.status}: ${JSON.stringify(c).slice(0, 120)} (falta GRANT para authenticated?)` })
    }
    await ver('logado SEM plano não grava histórico (RLS)', async () => { const r = await como('/rest/v1/tentativas', { method: 'POST', body: JSON.stringify({ sessao: 'x', qid: 'x', ts: 1 }) }); return [401, 403].includes(r.status) || `status ${r.status} — PERIGO: gravou sem plano` })
    await ver('logado não chama creditar()', async () => { const r = await como('/rest/v1/rpc/creditar', { method: 'POST', body: JSON.stringify({ p_session: 'x', p_user: su.user.id, p_plano: 'x', p_meses: 1, p_valor: 1 }) }); return [401, 403, 404].includes(r.status) || `status ${r.status} — PERIGO: usuário liberaria o próprio plano` })
  }
}

console.log(falhas ? `\n${falhas} verificação(ões) falharam.` : '\nTudo certo.')
process.exit(falhas ? 1 : 0)

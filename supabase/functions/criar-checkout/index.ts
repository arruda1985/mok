// Cria a sessão do Stripe Checkout. O preço sai do app.settings no servidor, nunca do navegador.
import Stripe from 'npm:stripe@^18'
import { createClient } from 'npm:@supabase/supabase-js@^2'
import settings from '../_shared/app.settings.json' with { type: 'json' }

const env = (k: string) => Deno.env.get(k)!
const cors = {
  'Access-Control-Allow-Origin': new URL(env('APP_URL')).origin,
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  try {
    const supabase = createClient(env('SUPABASE_URL'), env('SUPABASE_ANON_KEY'))
    const token = req.headers.get('Authorization')?.replace('Bearer ', '') ?? ''
    const { data: { user } } = await supabase.auth.getUser(token)
    if (!user) return json({ erro: 'Entre na sua conta para comprar.' }, 401)

    const { plano } = await req.json()
    const p = settings.planos.find((x) => x.id === plano)
    if (!p) return json({ erro: 'Plano inválido.' }, 400)

    const app = env('APP_URL').replace(/\/$/, '')
    const sessao = await new Stripe(env('STRIPE_SECRET_KEY')).checkout.sessions.create({
      mode: 'payment', // pagamento único, sem renovação automática
      customer_email: user.email,
      client_reference_id: user.id,
      metadata: { user_id: user.id, plano: p.id, meses: String(p.meses) },
      line_items: [{ quantity: 1, price_data: { currency: settings.moeda, unit_amount: p.precoCentavos, product_data: { name: `Mok — ${p.nome} de acesso` } } }],
      success_url: `${app}/#/planos?status=ok`,
      cancel_url: `${app}/#/planos?status=cancelado`,
    })
    return json({ url: sessao.url })
  } catch (e) {
    console.error(e)
    return json({ erro: 'Não foi possível iniciar o pagamento.' }, 500)
  }
})

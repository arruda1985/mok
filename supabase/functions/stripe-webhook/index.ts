// Libera o acesso quando o Stripe confirma o pagamento. A assinatura do evento é obrigatória.
import Stripe from 'npm:stripe@^18'
import { createClient } from 'npm:@supabase/supabase-js@^2'

const env = (k: string) => Deno.env.get(k)!

Deno.serve(async (req) => {
  const stripe = new Stripe(env('STRIPE_SECRET_KEY'))
  let evento: Stripe.Event
  try {
    evento = await stripe.webhooks.constructEventAsync(await req.text(), req.headers.get('stripe-signature') ?? '', env('STRIPE_WEBHOOK_SECRET'))
  } catch {
    return new Response('assinatura inválida', { status: 400 })
  }
  // async_payment_succeeded: meios que confirmam depois (boleto, por exemplo)
  if (evento.type === 'checkout.session.completed' || evento.type === 'checkout.session.async_payment_succeeded') {
    const s = evento.data.object as Stripe.Checkout.Session
    const m = s.metadata
    if (s.payment_status === 'paid' && m?.user_id) {
      const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'))
      const { error } = await db.rpc('creditar', { p_session: s.id, p_user: m.user_id, p_plano: m.plano, p_meses: Number(m.meses), p_valor: s.amount_total })
      if (error) { console.error(error); return new Response('erro', { status: 500 }) } // o Stripe tenta de novo
    }
  }
  return new Response('ok')
})

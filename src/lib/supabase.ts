import type { SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const configurado = !!(url && key)
/** Sem Supabase configurado, só em desenvolvimento há uma conta de demonstração (nunca no build). */
export const demo = import.meta.env.DEV && !configurado

let cliente: Promise<SupabaseClient> | null = null
export function supabase() {
  if (!configurado) throw new Error('Supabase não configurado')
  return (cliente ??= import('@supabase/supabase-js').then((m) => m.createClient(url!, key!, { auth: { flowType: 'pkce' } })))
}

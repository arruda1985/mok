-- O Supabase self-hosted (e os projetos novos da nuvem) não dão acesso automático às tabelas de public.
-- Sem estes GRANTs o PostgREST responde 42501 mesmo com o RLS certo.
-- O anônimo não recebe nada: só quem está logado chega às tabelas, e o RLS decide o que cada um vê.

grant usage on schema public to authenticated;

grant select on public.perfis to authenticated;
grant select on public.pagamentos to authenticated;
grant select, insert, delete on public.tentativas to authenticated;
grant select, insert, delete on public.sessoes to authenticated;

-- usada pelas políticas do RLS
grant execute on function public.plano_ativo() to authenticated;

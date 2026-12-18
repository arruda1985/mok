-- Mudança de rumo (17/12/2026): sem plano pago. Toda conta logada guarda o próprio histórico, de graça.
-- As políticas deixam de exigir plano ativo; cada pessoa continua vendo e gravando só o que é dela.
-- perfis, pagamentos, plano_ativo() e creditar() ficam no banco sem uso (ninguém além do service_role os alcança),
-- para o caso de voltarmos a cobrar. O código das funções do Stripe está em arquivo/stripe/.

drop policy if exists "ler histórico" on public.tentativas;
drop policy if exists "gravar histórico" on public.tentativas;
drop policy if exists "ler simulados" on public.sessoes;
drop policy if exists "gravar simulados" on public.sessoes;

create policy "ler histórico" on public.tentativas for select using (user_id = auth.uid());
create policy "gravar histórico" on public.tentativas for insert with check (user_id = auth.uid());
create policy "ler simulados" on public.sessoes for select using (user_id = auth.uid());
create policy "gravar simulados" on public.sessoes for insert with check (user_id = auth.uid());
-- os GRANTs para authenticated já vieram em 20261217000000_grants.sql

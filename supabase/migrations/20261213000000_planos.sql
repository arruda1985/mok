-- Contas, pagamentos e histórico. O navegador nunca grava plano nem pagamento.
create table public.perfis (
  user_id uuid primary key references auth.users on delete cascade,
  valido_ate timestamptz not null
);
create table public.pagamentos (
  stripe_session_id text primary key,
  user_id uuid not null references auth.users on delete cascade,
  plano text not null,
  valor_centavos integer not null,
  criado_em timestamptz not null default now()
);
create table public.tentativas (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  sessao text not null,
  qid text not null,
  ts bigint not null,
  resp text,
  correta boolean,
  primary key (user_id, sessao, qid, ts)
);
create table public.sessoes (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null,
  dados jsonb not null,
  primary key (user_id, id)
);

alter table public.perfis enable row level security;
alter table public.pagamentos enable row level security;
alter table public.tentativas enable row level security;
alter table public.sessoes enable row level security;

create function public.plano_ativo() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.perfis where user_id = auth.uid() and valido_ate > now()) $$;

create policy "ler o próprio perfil" on public.perfis for select using (user_id = auth.uid());
create policy "ler os próprios pagamentos" on public.pagamentos for select using (user_id = auth.uid());

create policy "ler histórico" on public.tentativas for select using (user_id = auth.uid() and public.plano_ativo());
create policy "gravar histórico" on public.tentativas for insert with check (user_id = auth.uid() and public.plano_ativo());
create policy "apagar histórico" on public.tentativas for delete using (user_id = auth.uid());
create policy "ler simulados" on public.sessoes for select using (user_id = auth.uid() and public.plano_ativo());
create policy "gravar simulados" on public.sessoes for insert with check (user_id = auth.uid() and public.plano_ativo());
create policy "apagar simulados" on public.sessoes for delete using (user_id = auth.uid());

-- Chamada só pelo webhook (service_role). Idempotente: o Stripe pode reenviar o mesmo evento.
create function public.creditar(p_session text, p_user uuid, p_plano text, p_meses int, p_valor int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.pagamentos (stripe_session_id, user_id, plano, valor_centavos)
  values (p_session, p_user, p_plano, p_valor)
  on conflict do nothing;
  if not found then return; end if;
  insert into public.perfis (user_id, valido_ate) values (p_user, now() + make_interval(months => p_meses))
  on conflict (user_id) do update
    set valido_ate = greatest(public.perfis.valido_ate, now()) + make_interval(months => p_meses);
end $$;
revoke execute on function public.creditar(text, uuid, text, int, int) from public, anon, authenticated;
grant execute on function public.creditar(text, uuid, text, int, int) to service_role;

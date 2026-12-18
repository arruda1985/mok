-- Endurecimento antes de divulgar o app: qualquer conta (o cadastro é aberto) podia gravar valores
-- de tamanho arbitrário (testado: 3 MB em sessoes.dados) e encher o disco do Supabase.
-- NOT VALID: vale para as linhas novas; as que já existem não são revalidadas.

alter table public.tentativas
  add constraint tentativas_limites check (
    char_length(sessao) between 1 and 100 and char_length(qid) between 1 and 100
    and char_length(coalesce(resp, '')) <= 50 and ts > 0
  ) not valid;

alter table public.sessoes
  add constraint sessoes_limites check (
    char_length(id) between 1 and 100 and pg_column_size(dados) <= 200000
  ) not valid;

-- teto de linhas por conta: um script com uma conta não passa de 50 mil tentativas e 2 mil simulados
create function public.limitar_linhas() returns trigger
language plpgsql security definer set search_path = '' as $$
declare n bigint; teto bigint := case tg_table_name when 'tentativas' then 50000 else 2000 end;
begin
  execute format('select count(*) from public.%I where user_id = $1', tg_table_name) into n using new.user_id;
  if n >= teto then raise exception 'limite de % por conta atingido', tg_table_name using errcode = '54000'; end if;
  return new;
end $$;
revoke execute on function public.limitar_linhas() from public, anon, authenticated;

create trigger tentativas_limite before insert on public.tentativas for each row execute function public.limitar_linhas();
create trigger sessoes_limite before insert on public.sessoes for each row execute function public.limitar_linhas();

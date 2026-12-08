-- PEISEN – TELLING AV SPØRSMÅL TIL AI-EN
-- Brukes av edge-funksjonen «spor-skriften» (spor-skriften.ts) for å sette
-- grenser: et visst antall spørsmål per person (IP) per time, og totalt per døgn.
-- IP-adressene lagres ikke, bare en hash av dem, og radene slettes etter 3 døgn.

create table if not exists public.ai_sporsmal (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  tid timestamptz not null default now()
);
create index if not exists ai_sporsmal_ip_tid on public.ai_sporsmal (ip_hash, tid);
create index if not exists ai_sporsmal_tid on public.ai_sporsmal (tid);

-- Ingen policies: bare edge-funksjonen (service role) kan lese og skrive.
alter table public.ai_sporsmal enable row level security;

create or replace function public.ai_tell_sporsmal(p_ip_hash text, p_maks_time int, p_maks_dag int)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  n_dag int;
  n_ip int;
begin
  perform pg_advisory_xact_lock(hashtext('ai_sporsmal'));

  select count(*) into n_dag from public.ai_sporsmal where tid > now() - interval '1 day';
  if n_dag >= p_maks_dag then
    return 'dag';
  end if;

  select count(*) into n_ip from public.ai_sporsmal
    where ip_hash = p_ip_hash and tid > now() - interval '1 hour';
  if n_ip >= p_maks_time then
    return 'ip';
  end if;

  insert into public.ai_sporsmal (ip_hash) values (p_ip_hash);
  delete from public.ai_sporsmal where tid < now() - interval '3 days';
  return 'ok';
end;
$$;

revoke all on function public.ai_tell_sporsmal(text, int, int) from public, anon, authenticated;
grant execute on function public.ai_tell_sporsmal(text, int, int) to service_role;

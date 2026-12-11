-- PEISEN – FORUMET
-- Brukes av edge-funksjonen «forum» (forum.ts). Alle kan skrive uten å logge inn.
--
--   forum_traader   trådene (tittel, når det sist skjedde noe, antall svar)
--   forum_innlegg   innleggene. Det første innlegget i en tråd er selve starten på tråden.
--                   «vers» er versene innlegget viser til (f.eks. {kron-3-5, dom-16}),
--                   så man kan finne alle tråder om et vers.
--   forum_rapporter hvem (IP-hash) som har rapportert et innlegg. Når nok forskjellige
--                   har rapportert det, blir innlegget skjult av seg selv.
--
-- Ingen IP-adresser lagres, bare en hash av dem, og den tømmes etter 3 døgn.
-- «forfatter» er en hash av en tilfeldig nøkkel som nettleseren til den som skrev har.
-- Den gjør at man kan slette sine egne innlegg, og at de første tegnene kan vises
-- ved navnet, så man ser om to innlegg er skrevet fra samme nettleser.
--
-- Skjule eller hente fram innlegg for hånd (i databasen):
--   update forum_innlegg set skjult = true  where id = 123;   -- skjul et innlegg
--   update forum_innlegg set skjult = false where id = 123;   -- hent det fram igjen
--   update forum_traader set skjult = true  where id = 45;    -- skjul en hel tråd

create table if not exists public.forum_traader (
  id bigint generated always as identity primary key,
  tittel text not null check (char_length(tittel) between 1 and 120),
  opprettet timestamptz not null default now(),
  sist_aktiv timestamptz not null default now(),
  antall_svar int not null default 0,
  ip_hash text not null default '',
  skjult boolean not null default false
);
create index if not exists forum_traader_sist on public.forum_traader (sist_aktiv desc, id desc);
create index if not exists forum_traader_ip_tid on public.forum_traader (ip_hash, opprettet);

create table if not exists public.forum_innlegg (
  id bigint generated always as identity primary key,
  traad_id bigint not null references public.forum_traader (id) on delete cascade,
  navn text not null check (char_length(navn) between 1 and 40),
  tekst text not null check (char_length(tekst) <= 5000),
  vers text[] not null default '{}',
  svar_paa bigint references public.forum_innlegg (id) on delete set null,
  tid timestamptz not null default now(),
  forfatter text not null,
  ip_hash text not null default '',
  skjult boolean not null default false,     -- skjult etter rapporter, eller av admin
  slettet boolean not null default false     -- slettet av den som skrev det (teksten er da tømt)
);
create index if not exists forum_innlegg_traad on public.forum_innlegg (traad_id, id);
create index if not exists forum_innlegg_ip_tid on public.forum_innlegg (ip_hash, tid);
create index if not exists forum_innlegg_tid on public.forum_innlegg (tid);
create index if not exists forum_innlegg_vers on public.forum_innlegg using gin (vers);

create table if not exists public.forum_rapporter (
  innlegg_id bigint not null references public.forum_innlegg (id) on delete cascade,
  ip_hash text not null,
  tid timestamptz not null default now(),
  primary key (innlegg_id, ip_hash)
);
create index if not exists forum_rapporter_ip_tid on public.forum_rapporter (ip_hash, tid);

-- Ingen policies: bare edge-funksjonen (service role) kan lese og skrive.
alter table public.forum_traader enable row level security;
alter table public.forum_innlegg enable row level security;
alter table public.forum_rapporter enable row level security;


-- ---------------------------------------------------------------
-- Hjelpere
-- ---------------------------------------------------------------

-- Et innlegg slik nettleseren får se det. Skjulte og slettede innlegg mister teksten.
create or replace function public.forum_innlegg_json(i public.forum_innlegg)
returns jsonb
language sql
stable
set search_path = public
as $$
  select case when i.skjult or i.slettet then
    jsonb_build_object(
      'id', i.id, 'svar_paa', i.svar_paa, 'tid', i.tid,
      'fjernet', case when i.slettet then 'slettet' else 'skjult' end)
  else
    jsonb_build_object(
      'id', i.id, 'navn', i.navn, 'tekst', i.tekst, 'vers', to_jsonb(i.vers),
      'svar_paa', i.svar_paa, 'tid', i.tid, 'forfatter', left(i.forfatter, 10))
  end;
$$;

-- Teller svarene på nytt (alle synlige innlegg utenom det første).
create or replace function public.forum_tell_svar(p_traad bigint)
returns void
language sql
set search_path = public
as $$
  update public.forum_traader t set antall_svar = (
    select count(*) from public.forum_innlegg i
    where i.traad_id = t.id and not i.skjult and not i.slettet
      and i.id <> (select min(id) from public.forum_innlegg where traad_id = t.id)
  ) where t.id = p_traad;
$$;

-- Når et innlegg forsvinner: er det det første i tråden, og det ikke er noen svar igjen
-- (eller det ble skjult fordi det var ille), forsvinner hele tråden.
create or replace function public.forum_etter_fjerning(p_id bigint, p_hele_traaden boolean)
returns void
language plpgsql
set search_path = public
as $$
declare
  v_traad bigint;
  v_forste bigint;
begin
  select traad_id into v_traad from public.forum_innlegg where id = p_id;
  select min(id) into v_forste from public.forum_innlegg where traad_id = v_traad;
  perform public.forum_tell_svar(v_traad);
  if p_id = v_forste and (p_hele_traaden or (select antall_svar from public.forum_traader where id = v_traad) = 0) then
    update public.forum_traader set skjult = true where id = v_traad;
  end if;
end;
$$;

-- Felles grenser for nye innlegg. Gir 'ok', 'ip' eller 'dag'.
create or replace function public.forum_sjekk_grenser(p_ip_hash text, p_maks_time int, p_maks_dag int)
returns text
language plpgsql
set search_path = public
as $$
begin
  if (select count(*) from public.forum_innlegg where tid > now() - interval '1 day') >= p_maks_dag then
    return 'dag';
  end if;
  if (select count(*) from public.forum_innlegg
      where ip_hash = p_ip_hash and tid > now() - interval '1 hour') >= p_maks_time then
    return 'ip';
  end if;
  -- IP-hashene trengs bare for grensene: tøm dem etter 3 døgn
  update public.forum_innlegg set ip_hash = '' where ip_hash <> '' and tid < now() - interval '3 days';
  update public.forum_traader set ip_hash = '' where ip_hash <> '' and opprettet < now() - interval '3 days';
  return 'ok';
end;
$$;


-- ---------------------------------------------------------------
-- Lese
-- ---------------------------------------------------------------

-- Trådene, nyeste aktivitet først, 20 om gangen.
-- p_vers: bare tråder der et innlegg viser til dette verset (eller et vers i dette kapitlet).
-- p_sok: bare tråder der tittelen eller et innlegg inneholder teksten.
create or replace function public.forum_traader_liste(p_side int, p_vers text, p_sok text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_monster text;
  v_rader jsonb;
begin
  if p_sok is not null and p_sok <> '' then
    v_monster := '%' || replace(replace(replace(p_sok, '\', '\\'), '%', '\%'), '_', '\_') || '%';
  end if;

  select coalesce(jsonb_agg(rad order by sist desc, id desc), '[]'::jsonb) into v_rader from (
    select t.id, t.sist_aktiv as sist, jsonb_build_object(
      'id', t.id,
      'tittel', t.tittel,
      'opprettet', t.opprettet,
      'sist_aktiv', t.sist_aktiv,
      'antall_svar', t.antall_svar,
      'forste', public.forum_innlegg_json(f)
    ) as rad
    from public.forum_traader t
    cross join lateral (
      select * from public.forum_innlegg i where i.traad_id = t.id order by i.id limit 1
    ) f
    where not t.skjult
      and (p_vers is null or p_vers = '' or exists (
        select 1 from public.forum_innlegg i
        where i.traad_id = t.id and not i.skjult and not i.slettet
          and (i.vers @> array[p_vers] or exists (select 1 from unnest(i.vers) v where v like p_vers || '-%'))
      ))
      and (v_monster is null or t.tittel ilike v_monster or exists (
        select 1 from public.forum_innlegg i
        where i.traad_id = t.id and not i.skjult and not i.slettet and i.tekst ilike v_monster
      ))
    order by t.sist_aktiv desc, t.id desc
    offset greatest(coalesce(p_side, 0), 0) * 20
    limit 21
  ) x;

  return jsonb_build_object(
    'traader', coalesce((select jsonb_agg(e order by k) from jsonb_array_elements(v_rader) with ordinality a(e, k) where k <= 20), '[]'::jsonb),
    'flere', jsonb_array_length(v_rader) > 20
  );
end;
$$;

-- Én tråd med alle innleggene. Null hvis den ikke finnes eller er skjult.
create or replace function public.forum_traad(p_id bigint)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'traad', jsonb_build_object(
      'id', t.id, 'tittel', t.tittel, 'opprettet', t.opprettet,
      'sist_aktiv', t.sist_aktiv, 'antall_svar', t.antall_svar),
    'innlegg', coalesce((
      select jsonb_agg(public.forum_innlegg_json(i) order by i.id)
      from public.forum_innlegg i where i.traad_id = t.id
    ), '[]'::jsonb)
  )
  from public.forum_traader t
  where t.id = p_id and not t.skjult;
$$;


-- ---------------------------------------------------------------
-- Skrive
-- ---------------------------------------------------------------

-- Ny tråd. Gir { status: 'ok', traad, innlegg } eller { status: 'ip' | 'dag' | 'traader' }.
create or replace function public.forum_ny_traad(
  p_tittel text, p_navn text, p_tekst text, p_vers text[], p_forfatter text, p_ip_hash text,
  p_maks_time int, p_maks_traader_time int, p_maks_dag int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_grense text;
  v_traad bigint;
  v_innlegg public.forum_innlegg;
begin
  perform pg_advisory_xact_lock(hashtext('forum'));

  -- samme tråd sendt to ganger (f.eks. dobbeltklikk): gi tilbake den som finnes
  select i.* into v_innlegg from public.forum_innlegg i
    join public.forum_traader t on t.id = i.traad_id
    where i.forfatter = p_forfatter and t.tittel = p_tittel and i.tekst = p_tekst
      and i.tid > now() - interval '10 minutes' and not t.skjult
    order by i.id desc limit 1;
  if found then
    return jsonb_build_object('status', 'ok', 'traad', v_innlegg.traad_id, 'innlegg', public.forum_innlegg_json(v_innlegg));
  end if;

  v_grense := public.forum_sjekk_grenser(p_ip_hash, p_maks_time, p_maks_dag);
  if v_grense <> 'ok' then
    return jsonb_build_object('status', v_grense);
  end if;
  if (select count(*) from public.forum_traader
      where ip_hash = p_ip_hash and opprettet > now() - interval '1 hour') >= p_maks_traader_time then
    return jsonb_build_object('status', 'traader');
  end if;

  insert into public.forum_traader (tittel, ip_hash) values (p_tittel, p_ip_hash)
    returning id into v_traad;
  insert into public.forum_innlegg (traad_id, navn, tekst, vers, forfatter, ip_hash)
    values (v_traad, p_navn, p_tekst, coalesce(p_vers, '{}'), p_forfatter, p_ip_hash)
    returning * into v_innlegg;

  return jsonb_build_object('status', 'ok', 'traad', v_traad, 'innlegg', public.forum_innlegg_json(v_innlegg));
end;
$$;

-- Svar i en tråd. p_svar_paa er innlegget man svarer på (kan være null).
-- Gir { status: 'ok', innlegg } eller { status: 'finnes-ikke' | 'ip' | 'dag' }.
create or replace function public.forum_svar(
  p_traad bigint, p_navn text, p_tekst text, p_vers text[], p_svar_paa bigint,
  p_forfatter text, p_ip_hash text, p_maks_time int, p_maks_dag int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_grense text;
  v_svar_paa bigint := p_svar_paa;
  v_innlegg public.forum_innlegg;
begin
  perform pg_advisory_xact_lock(hashtext('forum'));

  if not exists (select 1 from public.forum_traader where id = p_traad and not skjult) then
    return jsonb_build_object('status', 'finnes-ikke');
  end if;

  -- samme svar sendt to ganger: gi tilbake det som finnes
  select * into v_innlegg from public.forum_innlegg
    where traad_id = p_traad and forfatter = p_forfatter and tekst = p_tekst
      and tid > now() - interval '10 minutes' and not skjult and not slettet
    order by id desc limit 1;
  if found then
    return jsonb_build_object('status', 'ok', 'innlegg', public.forum_innlegg_json(v_innlegg));
  end if;

  v_grense := public.forum_sjekk_grenser(p_ip_hash, p_maks_time, p_maks_dag);
  if v_grense <> 'ok' then
    return jsonb_build_object('status', v_grense);
  end if;

  if v_svar_paa is not null and not exists (
    select 1 from public.forum_innlegg where id = v_svar_paa and traad_id = p_traad
  ) then
    v_svar_paa := null;
  end if;

  insert into public.forum_innlegg (traad_id, navn, tekst, vers, svar_paa, forfatter, ip_hash)
    values (p_traad, p_navn, p_tekst, coalesce(p_vers, '{}'), v_svar_paa, p_forfatter, p_ip_hash)
    returning * into v_innlegg;
  update public.forum_traader set sist_aktiv = now(), antall_svar = antall_svar + 1 where id = p_traad;

  return jsonb_build_object('status', 'ok', 'innlegg', public.forum_innlegg_json(v_innlegg));
end;
$$;

-- Slett et innlegg. Den som skrev det (p_forfatter stemmer) sletter det for godt.
-- Admin skjuler det, og skjuler hele tråden hvis det er det første innlegget.
-- Gir 'ok', 'nei' eller 'finnes-ikke'.
create or replace function public.forum_slett(p_id bigint, p_forfatter text, p_admin boolean)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_innlegg public.forum_innlegg;
begin
  select * into v_innlegg from public.forum_innlegg where id = p_id;
  if not found then
    return 'finnes-ikke';
  end if;

  if coalesce(p_admin, false) then
    update public.forum_innlegg set skjult = true where id = p_id;
    perform public.forum_etter_fjerning(p_id, true);
    return 'ok';
  end if;

  if p_forfatter is null or v_innlegg.forfatter <> p_forfatter then
    return 'nei';
  end if;
  update public.forum_innlegg set slettet = true, tekst = '', vers = '{}' where id = p_id;
  perform public.forum_etter_fjerning(p_id, false);
  return 'ok';
end;
$$;

-- Rapporter et innlegg. Når p_grense forskjellige har rapportert det, blir det skjult.
-- Gir 'ok', 'skjult', 'ip' (for mange rapporter fra denne personen) eller 'finnes-ikke'.
create or replace function public.forum_rapporter_innlegg(p_id bigint, p_ip_hash text, p_grense int)
returns text
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.forum_innlegg where id = p_id and not skjult and not slettet) then
    return 'finnes-ikke';
  end if;
  if (select count(*) from public.forum_rapporter
      where ip_hash = p_ip_hash and tid > now() - interval '1 hour') >= 20 then
    return 'ip';
  end if;

  insert into public.forum_rapporter (innlegg_id, ip_hash) values (p_id, p_ip_hash)
    on conflict do nothing;

  if (select count(*) from public.forum_rapporter where innlegg_id = p_id) >= p_grense then
    update public.forum_innlegg set skjult = true where id = p_id;
    perform public.forum_etter_fjerning(p_id, true);
    return 'skjult';
  end if;
  return 'ok';
end;
$$;


-- Bare edge-funksjonen (service role) får kjøre funksjonene.
revoke all on function public.forum_innlegg_json(public.forum_innlegg) from public, anon, authenticated;
revoke all on function public.forum_tell_svar(bigint) from public, anon, authenticated;
revoke all on function public.forum_etter_fjerning(bigint, boolean) from public, anon, authenticated;
revoke all on function public.forum_sjekk_grenser(text, int, int) from public, anon, authenticated;
revoke all on function public.forum_traader_liste(int, text, text) from public, anon, authenticated;
revoke all on function public.forum_traad(bigint) from public, anon, authenticated;
revoke all on function public.forum_ny_traad(text, text, text, text[], text, text, int, int, int) from public, anon, authenticated;
revoke all on function public.forum_svar(bigint, text, text, text[], bigint, text, text, int, int) from public, anon, authenticated;
revoke all on function public.forum_slett(bigint, text, boolean) from public, anon, authenticated;
revoke all on function public.forum_rapporter_innlegg(bigint, text, int) from public, anon, authenticated;

grant execute on function public.forum_innlegg_json(public.forum_innlegg) to service_role;
grant execute on function public.forum_tell_svar(bigint) to service_role;
grant execute on function public.forum_etter_fjerning(bigint, boolean) to service_role;
grant execute on function public.forum_sjekk_grenser(text, int, int) to service_role;
grant execute on function public.forum_traader_liste(int, text, text) to service_role;
grant execute on function public.forum_traad(bigint) to service_role;
grant execute on function public.forum_ny_traad(text, text, text, text[], text, text, int, int, int) to service_role;
grant execute on function public.forum_svar(bigint, text, text, text[], bigint, text, text, int, int) to service_role;
grant execute on function public.forum_slett(bigint, text, boolean) to service_role;
grant execute on function public.forum_rapporter_innlegg(bigint, text, int) to service_role;

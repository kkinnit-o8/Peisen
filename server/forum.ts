/*
 * PEISEN – SERVEREN BAK FORUMET
 * ---------------------------------------------------------------
 * Ligger i Lovable Cloud som supabase/functions/_shared/forum.ts og kjøres
 * av edge-funksjonen «spor-skriften» (spor-skriften.ts): forespørsler med
 * ?forum i adressen går hit. (Lovable lar oss ikke lage en egen funksjon.)
 * Forumsiden (forum.html) henter og sender innlegg hit, og koden snakker
 * med databasen (tabellene og funksjonene i forum.sql).
 *
 *   GET  ?forum&h=traader&side=0&vers=kron-3-5&sok=ord   trådene, 20 om gangen
 *   GET  ?forum&h=traad&id=12                            én tråd med alle innleggene
 *   POST ?forum  med JSON-kropp:
 *        { h: 'ny-traad', tittel, navn, tekst, vers, meg }
 *        { h: 'svar', traad, navn, tekst, vers, svar_paa, meg }
 *        { h: 'slett', id, meg }                   slett ditt eget innlegg
 *        { h: 'slett', id, admin }                 skjul et hvilket som helst innlegg
 *        { h: 'rapporter', id }
 *
 *   - Ingen innlogging. «meg» er en tilfeldig nøkkel som nettleseren lager
 *     og husker. Serveren lagrer bare en hash av den (forfatter), og den som
 *     har nøkkelen kan slette innleggene sine.
 *   - Grenser mot spam: FORUM_MAKS_PER_TIME innlegg og FORUM_MAKS_TRAADER_PER_TIME
 *     nye tråder per person (IP) per time, og FORUM_MAKS_PER_DAG innlegg totalt
 *     per døgn. Et innlegg som FORUM_RAPPORTER_FOR_SKJULT forskjellige personer
 *     rapporterer, blir skjult.
 *   - Admin: settes hemmeligheten FORUM_ADMIN_KEY på serveren, kan den som
 *     kjenner nøkkelen skjule innlegg fra forumsiden (forum.html?admin).
 *   - IP-adressene lagres ikke, bare en HMAC av dem, og den tømmes etter 3 døgn.
 */

const TILLATT = ['https://peisen.online', 'https://www.peisen.online', 'https://kkinnit-o8.github.io'];
const tall = (navn: string, standard: number) => {
  const n = Number(Deno.env.get(navn));
  return Number.isFinite(n) && n > 0 ? n : standard;
};
const MAKS_PER_TIME = tall('FORUM_MAKS_PER_TIME', 30);
const MAKS_TRAADER_PER_TIME = tall('FORUM_MAKS_TRAADER_PER_TIME', 6);
const MAKS_PER_DAG = tall('FORUM_MAKS_PER_DAG', 1500);
const RAPPORTER_FOR_SKJULT = tall('FORUM_RAPPORTER_FOR_SKJULT', 3);

const MAKS_TITTEL = 120;
const MAKS_NAVN = 40;
const MAKS_TEKST = 5000;
const MAKS_VERS = 40;

/* ---------------- CORS ---------------- */
const tillattOpphav = (o: string | null) =>
  !!o && (TILLATT.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o));

function corsHoder(opphav: string | null): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': tillattOpphav(opphav) ? opphav! : TILLATT[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type, authorization, apikey, x-client-info',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

/* ---------------- databasen ---------------- */
class Feil extends Error {
  status: number;
  constructor(status: number, melding: string) { super(melding); this.status = status; }
}

async function rpc(navn: string, args: Record<string, unknown>): Promise<any> {
  const url = Deno.env.get('SUPABASE_URL');
  const nokkel = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !nokkel) {
    console.error('Mangler SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY');
    throw new Feil(503, 'Forumet er ikke satt opp ennå. Prøv igjen senere.');
  }
  let res: Response;
  try {
    res = await fetch(`${url}/rest/v1/rpc/${navn}`, {
      method: 'POST',
      headers: { apikey: nokkel, Authorization: `Bearer ${nokkel}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
    });
  } catch (e) {
    console.error(`${navn} svarte ikke:`, e);
    throw new Feil(503, 'Fikk ikke kontakt med forumet. Prøv igjen om litt.');
  }
  if (!res.ok) {
    console.error(`${navn} feilet:`, res.status, (await res.text()).slice(0, 500));
    throw new Feil(503, 'Noe gikk galt i forumet. Prøv igjen om litt.');
  }
  return res.json();
}

/* ---------------- hjelpere ---------------- */
const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const sha256 = async (s: string) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));

// HMAC av IP-adressen med en hemmelig nøkkel, så hashen ikke kan regnes baklengs
async function ipHash(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim()
    || req.headers.get('cf-connecting-ip') || 'ukjent';
  const hemmelig = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || 'peisen';
  const nokkel = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(`peisen-forum:${hemmelig}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', nokkel, new TextEncoder().encode(ip)));
}

// nettleserens nøkkel -> forfatter-hash
async function forfatter(meg: unknown) {
  if (typeof meg !== 'string' || !/^[a-f0-9]{32,128}$/.test(meg)) return null;
  return sha256(`peisen-forum-forfatter:${meg}`);
}

// fjern usynlige tegn og tegn som snur teksten, og rydd i linjeskift
function rensTekst(s: unknown) {
  return String(s ?? '')
    .normalize('NFC')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F‪-‮⁦-⁩﻿]/g, '')
    .replace(/\t/g, '  ')
    .replace(/[  ]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
const rensLinje = (s: unknown) => rensTekst(s).replace(/\s+/g, ' ');

// versene innlegget viser til: «kron-3-5» (vers) eller «dom-16» (kapittel)
function rensVers(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  const ut = new Set<string>();
  for (const x of v) {
    if (typeof x === 'string' && /^[a-z0-9]{1,16}-\d{1,3}(-\d{1,3})?$/.test(x)) ut.add(x);
    if (ut.size >= MAKS_VERS) break;
  }
  return [...ut];
}

const heltall = (v: unknown) => {
  const n = typeof v === 'string' && /^\d{1,15}$/.test(v) ? Number(v) : v;
  return typeof n === 'number' && Number.isSafeInteger(n) && n > 0 ? n : null;
};

async function erAdmin(admin: unknown) {
  const riktig = Deno.env.get('FORUM_ADMIN_KEY');
  if (!riktig || typeof admin !== 'string' || !admin) return false;
  return (await sha256(admin)) === (await sha256(riktig));
}

const GRENSE_MELDING: Record<string, string> = {
  ip: 'Du har skrevet mye den siste timen. Ta en pause og prøv igjen litt senere.',
  traader: 'Du har startet mange tråder den siste timen. Prøv igjen litt senere.',
  dag: 'Forumet har fått veldig mange innlegg i dag. Prøv igjen i morgen.',
  'finnes-ikke': 'Tråden finnes ikke lenger.',
};

/* ---------------- handlingene ---------------- */
async function lesTraader(p: URLSearchParams) {
  const side = Math.min(Math.max(Number(p.get('side')) || 0, 0), 500);
  const vers = rensVers([p.get('vers') || ''])[0] || null;
  const sok = rensLinje(p.get('sok') || '').slice(0, 80) || null;
  return rpc('forum_traader_liste', { p_side: side, p_vers: vers, p_sok: sok });
}

async function lesTraad(p: URLSearchParams) {
  const id = heltall(p.get('id'));
  if (!id) throw new Feil(400, 'Ugyldig tråd.');
  const traad = await rpc('forum_traad', { p_id: id });
  if (!traad) throw new Feil(404, 'Tråden finnes ikke. Kanskje den er slettet?');
  return traad;
}

function lesInnlegg(k: any) {
  const navn = rensLinje(k.navn) || 'Anonym';
  const tekst = rensTekst(k.tekst);
  if (navn.length > MAKS_NAVN) throw new Feil(400, `Navnet kan ha høyst ${MAKS_NAVN} tegn.`);
  if (!tekst) throw new Feil(400, 'Skriv noe først.');
  if (tekst.length > MAKS_TEKST) throw new Feil(413, `Innlegget er for langt. Det kan ha høyst ${MAKS_TEKST} tegn.`);
  return { navn, tekst, vers: rensVers(k.vers) };
}

async function nyTraad(k: any, req: Request) {
  const tittel = rensLinje(k.tittel);
  if (tittel.length < 3) throw new Feil(400, 'Gi tråden en tittel.');
  if (tittel.length > MAKS_TITTEL) throw new Feil(400, `Tittelen kan ha høyst ${MAKS_TITTEL} tegn.`);
  const { navn, tekst, vers } = lesInnlegg(k);
  const meg = await forfatter(k.meg);
  if (!meg) throw new Feil(400, 'Ugyldig forespørsel.');
  const svar = await rpc('forum_ny_traad', {
    p_tittel: tittel, p_navn: navn, p_tekst: tekst, p_vers: vers, p_forfatter: meg,
    p_ip_hash: await ipHash(req),
    p_maks_time: MAKS_PER_TIME, p_maks_traader_time: MAKS_TRAADER_PER_TIME, p_maks_dag: MAKS_PER_DAG,
  });
  if (svar?.status !== 'ok') throw new Feil(429, GRENSE_MELDING[svar?.status] || 'Prøv igjen litt senere.');
  return { traad: svar.traad, innlegg: svar.innlegg };
}

async function svarITraad(k: any, req: Request) {
  const traad = heltall(k.traad);
  if (!traad) throw new Feil(400, 'Ugyldig tråd.');
  const { navn, tekst, vers } = lesInnlegg(k);
  const meg = await forfatter(k.meg);
  if (!meg) throw new Feil(400, 'Ugyldig forespørsel.');
  const svar = await rpc('forum_svar', {
    p_traad: traad, p_navn: navn, p_tekst: tekst, p_vers: vers, p_svar_paa: heltall(k.svar_paa),
    p_forfatter: meg, p_ip_hash: await ipHash(req),
    p_maks_time: MAKS_PER_TIME, p_maks_dag: MAKS_PER_DAG,
  });
  if (svar?.status === 'finnes-ikke') throw new Feil(404, GRENSE_MELDING['finnes-ikke']);
  if (svar?.status !== 'ok') throw new Feil(429, GRENSE_MELDING[svar?.status] || 'Prøv igjen litt senere.');
  return { innlegg: svar.innlegg };
}

async function slett(k: any) {
  const id = heltall(k.id);
  if (!id) throw new Feil(400, 'Ugyldig innlegg.');
  const admin = await erAdmin(k.admin);
  if (k.admin && !admin) throw new Feil(403, 'Feil admin-nøkkel.');
  const meg = admin ? null : await forfatter(k.meg);
  if (!admin && !meg) throw new Feil(403, 'Du kan bare slette dine egne innlegg.');
  const svar = await rpc('forum_slett', { p_id: id, p_forfatter: meg, p_admin: admin });
  if (svar === 'finnes-ikke') throw new Feil(404, 'Innlegget finnes ikke.');
  if (svar !== 'ok') throw new Feil(403, 'Du kan bare slette dine egne innlegg.');
  return { ok: true };
}

async function rapporter(k: any, req: Request) {
  const id = heltall(k.id);
  if (!id) throw new Feil(400, 'Ugyldig innlegg.');
  const svar = await rpc('forum_rapporter_innlegg', { p_id: id, p_ip_hash: await ipHash(req), p_grense: RAPPORTER_FOR_SKJULT });
  if (svar === 'ip') throw new Feil(429, 'Du har rapportert mange innlegg den siste timen. Prøv igjen senere.');
  return { ok: true, skjult: svar === 'skjult' || svar === 'finnes-ikke' };
}

/* ---------------- selve forumet (kalles fra spor-skriften) ---------------- */
export async function behandleForum(req: Request): Promise<Response> {
  const opphav = req.headers.get('origin');
  const cors = corsHoder(opphav);
  const json = (status: number, data: unknown) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (opphav && !tillattOpphav(opphav)) return json(403, { error: 'Dette forumet er bare for Peisen-nettsiden.' });

  try {
    if (req.method === 'GET') {
      const p = new URL(req.url).searchParams;
      if (p.get('h') === 'traader') return json(200, await lesTraader(p));
      if (p.get('h') === 'traad') return json(200, await lesTraad(p));
      return json(400, { error: 'Ukjent handling.' });
    }
    if (req.method !== 'POST') return json(405, { error: 'Bare GET og POST.' });

    const tekst = await req.text();
    if (tekst.length > 40000) return json(413, { error: 'Innlegget er for langt.' });
    let k: any;
    try { k = JSON.parse(tekst); } catch { return json(400, { error: 'Ugyldig forespørsel.' }); }
    if (!k || typeof k !== 'object') return json(400, { error: 'Ugyldig forespørsel.' });

    switch (k.h) {
      case 'ny-traad': return json(200, await nyTraad(k, req));
      case 'svar': return json(200, await svarITraad(k, req));
      case 'slett': return json(200, await slett(k));
      case 'rapporter': return json(200, await rapporter(k, req));
      default: return json(400, { error: 'Ukjent handling.' });
    }
  } catch (e) {
    if (e instanceof Feil) return json(e.status, { error: e.message });
    console.error('Uventet feil:', e);
    return json(500, { error: 'Noe gikk galt. Prøv igjen om litt.' });
  }
}

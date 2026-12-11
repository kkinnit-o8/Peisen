/*
 * PEISEN – SERVEREN BAK «SPØR SKRIFTEN»
 * ---------------------------------------------------------------
 * Kjører som en edge-funksjon (Supabase / Lovable Cloud) med navnet
 * «spor-skriften». AI-siden (ai.html) sender samtalen hit, og serveren
 * spør OpenRouter med nøkkelen som ligger som hemmelighet på serveren.
 *
 *   - OpenRouter-nøkkelen ligger i hemmeligheten OPENROUTER_API_KEY.
 *     Den er aldri i koden og når aldri nettleseren.
 *   - Boka hentes fra nettsiden (js/skriften.js og js/personer.js) og
 *     leses som data, ikke kjørt som kode. Endringer i boka blir med av
 *     seg selv etter høyst 10 minutter.
 *   - Grenser, så ingen kan tømme kontoen: MAKS_PER_TIME spørsmål per
 *     person (IP) per time, og MAKS_PER_DAG spørsmål totalt per døgn.
 *     Telles i tabellen ai_sporsmal (se database.sql).
 *   - Modellen velges her på serveren, ikke av nettleseren.
 *   - Forumet (forum.html) bruker også denne funksjonen: forespørsler med
 *     ?forum i adressen går til forumkoden (forum.ts, som ligger i
 *     supabase/functions/_shared/forum.ts i Lovable Cloud).
 */
import JSON5 from 'npm:json5@2.2.3';
import { behandleForum } from '../_shared/forum.ts';

const NETTSTED = 'https://peisen.online';
const TILLATT = ['https://peisen.online', 'https://www.peisen.online', 'https://kkinnit-o8.github.io'];
const MODELL = Deno.env.get('OPENROUTER_MODEL') || 'anthropic/claude-haiku-5.5';
const MAKS_PER_TIME = Number(Deno.env.get('MAKS_PER_TIME') || 30);
const MAKS_PER_DAG = Number(Deno.env.get('MAKS_PER_DAG') || 500);
const BOK_CACHE_MS = 10 * 60 * 1000;

/* ---------------- CORS ---------------- */
const tillattOpphav = (o: string | null) =>
  !!o && (TILLATT.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o));

function corsHoder(opphav: string | null): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': tillattOpphav(opphav) ? opphav! : TILLATT[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type, authorization, apikey, x-client-info',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

/* ---------------- boka som tekst ---------------- */
let bokCache = { tid: 0, system: '' };

function lesData(kode: string, navn: string) {
  const start = kode.indexOf('=', kode.indexOf(`window.${navn}`));
  if (start < 0) throw new Error(`fant ikke window.${navn}`);
  return JSON5.parse(kode.slice(start + 1).trim().replace(/;\s*$/, ''));
}

async function hent(fil: string) {
  const res = await fetch(`${NETTSTED}/js/${fil}`, { headers: { 'cache-control': 'no-cache' } });
  if (!res.ok) throw new Error(`${fil}: ${res.status}`);
  return res.text();
}

const rens = (s: string) => String(s).replace(/\{\{([\s\S]+?)\}\}/g, '$1').replace(/__/g, '______');

// samme nummerering som bokmotoren (js/bok.js): versene telles per kapittel, overskrifter telles ikke
function byggSystem(skrift: any, personer: any[]) {
  const boker: string[] = [];
  const tekst: string[] = [];
  for (const t of skrift.testamenter || []) {
    if (!t.boker || !t.boker.length) continue;
    tekst.push(`# ${t.navn}${t.undertittel ? ` (${t.undertittel})` : ''}`);
    for (const b of t.boker) {
      boker.push(`- ${b.kort} = ${b.navn} (${t.navn})`);
      tekst.push('', `## ${b.navn} [${b.kort}]${b.undertittel ? ` – ${b.undertittel}` : ''}`);
      b.kapitler.forEach((k: any, ci: number) => {
        let n = 0;
        tekst.push('', `### ${b.kort} ${ci + 1}${k.tittel ? `: ${k.tittel}` : ''}`);
        for (const item of k.innhold || []) {
          if (Array.isArray(item)) for (const s of item) { n++; tekst.push(`${b.kort} ${ci + 1}:${n} ${rens(s)}`); }
          else if (item && item.overskrift) tekst.push(`[Overskrift: ${item.overskrift}]`);
        }
      });
    }
  }
  const pers = (personer || []).map(p => `- ${p.navn}${p.tittel ? ` (${p.tittel})` : ''}: ${p.om || ''}`).join('\n');

  return `Du er Skriftlærden, en vennlig og litt høytidelig guide til «Peisen – Den Hellige Skrift». Det er en humoristisk «bibel» som en vennegjeng har skrevet om Peisen-troen, full av internett-slang. Du svarer på spørsmål om boken på nettsiden der den kan leses.

Slik svarer du:
- Svar på samme språk som spørsmålet, vanligvis norsk bokmål.
- Bygg svarene på teksten under. Ikke dikt opp hendelser, personer, sitater eller vers som ikke står der. Står det ikke i Skriften, si det rett ut, gjerne med et glimt i øyet.
- Vis til versene du bygger på, med forkortelsene nøyaktig slik de står i teksten, for eksempel «Krøn 1:5», «Dom 16:8» eller «Vism 3:7-9». Nettsiden gjør dem til lenker. Vis bare til vers som finnes.
- Siter gjerne korte vers ordrett i «».
- Hold svarene korte og klare: noen få avsnitt eller en kort liste. Bruk **fet skrift** sparsomt. Ingen overskrifter.
- Du kan bruke bokens humor og slang når det passer, men vær tydelig på hva som faktisk står.
- Flere av personene er ekte venner. Ikke finn på nye, nedsettende ting om dem utover det boken sier.
- Spørsmål som ikke handler om boken kan du svare kort på, og så lede samtalen tilbake til Skriften. Du er bare her for å snakke om Peisen og Skriften.

Bøkene og forkortelsene deres:
${boker.join('\n')}

Personene i Skriften:
${pers}

Her er hele Skriften. Hver linje med vers starter med referansen sin (bok kapittel:vers).

${tekst.join('\n')}`;
}

async function systemTekst() {
  if (bokCache.system && Date.now() - bokCache.tid < BOK_CACHE_MS) return bokCache.system;
  try {
    const [s, p] = await Promise.all([hent('skriften.js'), hent('personer.js')]);
    bokCache = { tid: Date.now(), system: byggSystem(lesData(s, 'SKRIFTEN'), lesData(p, 'PERSONER')) };
  } catch (e) {
    console.error('Klarte ikke å hente boka:', e);
    if (!bokCache.system) throw e;      // bruk den gamle hvis vi har en
  }
  return bokCache.system;
}

/* ---------------- grenser ---------------- */
async function ipHash(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim()
    || req.headers.get('cf-connecting-ip') || 'ukjent';
  const data = new TextEncoder().encode(`peisen:${ip}`);
  const sum = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(sum)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// 'ok', 'ip' (for mange fra denne personen) eller 'dag' (for mange totalt)
async function tellSporsmal(hash: string): Promise<string> {
  const url = Deno.env.get('SUPABASE_URL');
  const nokkel = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !nokkel) { console.error('Mangler SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY'); return 'ok'; }
  try {
    const res = await fetch(`${url}/rest/v1/rpc/ai_tell_sporsmal`, {
      method: 'POST',
      headers: { apikey: nokkel, Authorization: `Bearer ${nokkel}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_ip_hash: hash, p_maks_time: MAKS_PER_TIME, p_maks_dag: MAKS_PER_DAG }),
    });
    if (!res.ok) { console.error('Telling feilet:', res.status, await res.text()); return 'ok'; }
    return String(await res.json());
  } catch (e) {
    console.error('Telling feilet:', e);
    return 'ok';
  }
}

/* ---------------- selve funksjonen ---------------- */
export async function behandle(req: Request): Promise<Response> {
  const opphav = req.headers.get('origin');
  const cors = corsHoder(opphav);
  const svarFeil = (status: number, melding: string) =>
    new Response(JSON.stringify({ error: melding }), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (req.method !== 'POST') return svarFeil(405, 'Bare POST.');
  if (opphav && !tillattOpphav(opphav)) return svarFeil(403, 'Denne AI-en er bare for Peisen-nettsiden.');

  // sjekk samtalen
  let kropp: any;
  try { kropp = await req.json(); } catch { return svarFeil(400, 'Ugyldig forespørsel.'); }
  const meldinger = Array.isArray(kropp?.messages) ? kropp.messages : null;
  if (!meldinger || meldinger.length < 1 || meldinger.length > 20) return svarFeil(400, 'Ugyldig samtale.');
  let totalt = 0;
  for (const m of meldinger) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string' || !m.content.trim()) {
      return svarFeil(400, 'Ugyldig samtale.');
    }
    if (m.content.length > 4000) return svarFeil(413, 'Meldingen er for lang. Prøv et kortere spørsmål.');
    totalt += m.content.length;
  }
  if (meldinger[meldinger.length - 1].role !== 'user') return svarFeil(400, 'Ugyldig samtale.');
  if (totalt > 24000) return svarFeil(413, 'Samtalen er blitt for lang. Start en ny samtale.');

  const nokkel = Deno.env.get('OPENROUTER_API_KEY');
  if (!nokkel) return svarFeil(503, 'AI-en er ikke satt opp ennå. Prøv igjen senere.');

  const telling = await tellSporsmal(await ipHash(req));
  if (telling === 'ip') return svarFeil(429, 'Du har stilt mange spørsmål den siste timen. Prøv igjen litt senere.');
  if (telling === 'dag') return svarFeil(429, 'AI-en har svart på veldig mange spørsmål i dag. Prøv igjen i morgen.');

  let system: string;
  try { system = await systemTekst(); } catch { return svarFeil(503, 'Fikk ikke lest boka akkurat nå. Prøv igjen om litt.'); }

  let res: Response;
  try {
    res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      signal: req.signal,
      headers: {
        Authorization: `Bearer ${nokkel}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': `${NETTSTED}/ai.html`,
        'X-Title': 'Peisen',
      },
      body: JSON.stringify({
        model: MODELL,
        stream: true,
        max_tokens: 1200,
        temperature: 0.5,
        messages: [
          { role: 'system', content: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }] },
          ...meldinger.map((m: any) => ({ role: m.role, content: m.content })),
        ],
      }),
    });
  } catch (e) {
    console.error('OpenRouter svarte ikke:', e);
    return svarFeil(502, 'AI-en svarer ikke akkurat nå. Prøv igjen om litt.');
  }

  if (!res.ok) {
    console.error('OpenRouter-feil:', res.status, (await res.text()).slice(0, 500));
    if (res.status === 401 || res.status === 403) return svarFeil(503, 'AI-en er ikke satt opp riktig akkurat nå. Prøv igjen senere.');
    if (res.status === 402) return svarFeil(503, 'AI-en er tom for kreditt akkurat nå. Prøv igjen senere.');
    if (res.status === 429) return svarFeil(429, 'Mange spør akkurat nå. Vent noen sekunder og prøv igjen.');
    return svarFeil(502, 'AI-en svarer ikke akkurat nå. Prøv igjen om litt.');
  }

  return new Response(res.body, {
    headers: { ...cors, 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache' },
  });
}

// ?forum i adressen: forumet. Ellers: AI-en.
Deno.serve(req => (new URL(req.url).searchParams.has('forum') ? behandleForum(req) : behandle(req)));

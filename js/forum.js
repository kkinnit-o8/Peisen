/*
 * PEISEN – FORUMET
 * ---------------------------------------------------------------
 * Tråder, svar og henvisninger til vers. Innleggene ligger på serveren
 * vår i Lovable Cloud: edge-funksjonen «spor-skriften» sender forespørsler
 * med ?forum videre til forumkoden (server/forum.ts og server/forum.sql).
 * Ingen nøkler her: alt i denne fila er offentlig.
 *
 *   forum.html                  alle trådene
 *   forum.html?traad=12         én tråd (#innlegg-34 hopper til et innlegg)
 *   forum.html?vers=kron-3-5    trådene som viser til et vers eller kapittel
 *   forum.html?ny&vers=...      start en ny tråd (om et vers)
 *   forum.html?admin            skriv inn admin-nøkkelen (FORUM_ADMIN_KEY)
 *
 * Skriver man «Krøn 3:5» eller «Dom 16:8-10» i et innlegg, blir det en
 * lenke til boka, og versene vises under innlegget.
 */
(() => {
  'use strict';

  const S = window.SKRIFTEN;
  const SERVER = 'https://kkjkrjoztpgfdgzsiipi.supabase.co/functions/v1/spor-skriften?forum';
  const OPPDATER_MS = 20000;

  const LAGER = {
    navn: 'peisen-forum-navn',
    meg: 'peisen-forum-meg',
    admin: 'peisen-forum-admin',
    rapportert: 'peisen-forum-rapportert',
    utkast: 'peisen-forum-utkast:'
  };
  const les = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const skriv = (k, v) => {
    try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* privat modus */ }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s).toLowerCase()
    .replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a')
    .normalize('NFD').replace(/[̀-ͯ]/g, '');
  const tett = s => norm(s).replace(/[\s.\-_'’]/g, '');
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

  /* =============================================================
     1. Boka: bøker, kapitler og vers (samme nummerering som js/bok.js)
     ============================================================= */
  const BOKER = [];
  const VERS = new Map();     // «kron-3-5» -> vers
  const KAP = new Map();      // «kron-3»   -> kapittel

  function parseSegs(str) {
    const ut = [];
    const re = /\{\{([\s\S]+?)\}\}|__/g;
    let sist = 0, m;
    while ((m = re.exec(str))) {
      if (m.index > sist) ut.push({ t: str.slice(sist, m.index), c: '' });
      ut.push(m[1] != null ? { t: m[1], c: 'rod' } : { t: '', c: 'blank' });
      sist = re.lastIndex;
    }
    if (sist < str.length) ut.push({ t: str.slice(sist), c: '' });
    return ut;
  }

  S.testamenter.forEach(t => (t.boker || []).forEach(b => {
    const bok = {
      id: b.id, kort: b.kort, navn: b.navn, testament: t.navn,
      aliaser: new Set([b.id, b.kort, b.navn, ...(b.alias || [])].map(tett)),
      kapitler: []
    };
    BOKER.push(bok);
    b.kapitler.forEach((k, ci) => {
      const kap = { bok, nr: ci + 1, id: `${b.id}-${ci + 1}`, tittel: k.tittel || '', vers: [] };
      bok.kapitler.push(kap);
      KAP.set(kap.id, kap);
      let n = 0;
      (k.innhold || []).forEach(item => {
        if (!Array.isArray(item)) return;
        item.forEach(str => {
          n++;
          const segs = parseSegs(str);
          const v = {
            id: `${kap.id}-${n}`, nr: n, kap, bok,
            ref: `${b.kort} ${kap.nr}:${n}`,
            segs,
            plain: segs.map(s => s.c === 'blank' ? '______' : s.t).join('').trim()
          };
          v.normPlain = norm(v.plain);
          kap.vers.push(v);
          VERS.set(v.id, v);
        });
      });
    });
  }));

  const versHTML = v => v.segs.map(s =>
    s.c === 'blank' ? '<span class="blank"></span>' : s.c ? `<span class="${s.c}">${esc(s.t)}</span>` : esc(s.t)).join('');

  /* =============================================================
     2. Versreferanser i tekst: «Krøn 3:5», «Dom 16:8-10», «Vism 4»
     ============================================================= */
  const KORT = new Map(BOKER.map(b => [norm(b.kort).replace(/\s+/g, ''), b]));
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*');
  const REF = new RegExp(
    `(^|[^\\p{L}\\p{N}])(${BOKER.map(b => b.kort).sort((a, b) => b.length - a.length).map(reEsc).join('|')})\\.?\\s+(\\d{1,3})` +
    `(?:\\s*:\\s*(\\d{1,3})(?:\\s*[-–]\\s*(\\d{1,3}))?)?(?![\\p{L}\\p{N}])`, 'giu');

  /* Finner referansene i en tekst. Med vers («dom 16:8») godtas alle store og små
     bokstaver. Bare kapittel («Dom 16») må skrives akkurat som forkortelsen, så
     vanlige ord som «lov 2» ikke blir lenker. */
  function finnRefs(tekst) {
    const ut = [];
    for (const m of String(tekst).matchAll(REF)) {
      const [hele, foran, kort, kapNr, fra, til] = m;
      const bok = KORT.get(norm(kort).replace(/\s+/g, ''));
      const kap = bok && bok.kapitler[+kapNr - 1];
      if (!kap) continue;
      if (!fra && kort.replace(/\s+/g, '') !== bok.kort.replace(/\s+/g, '')) continue;
      let a = null, z = null;
      if (fra) {
        a = +fra; z = til ? +til : a;
        if (z < a) [a, z] = [z, a];
        if (a < 1 || z > kap.vers.length) continue;
      }
      ut.push({ index: m.index + foran.length, lengde: hele.length - foran.length, bok, kap, fra: a, til: z });
    }
    return ut;
  }
  const refId = r => r.fra ? `${r.kap.id}-${r.fra}` : r.kap.id;
  const refLabel = r => `${r.bok.kort} ${r.kap.nr}` + (r.fra ? `:${r.fra}` + (r.til !== r.fra ? `–${r.til}` : '') : '');

  /* teksten uten sitater (linjer som starter med >): vers i et sitat hører til innlegget som ble sitert */
  const utenSitater = tekst => String(tekst).split('\n').filter(l => !/^\s*>/.test(l)).join('\n');

  /* versene (og kapitlene) et innlegg viser til, slik serveren lagrer dem */
  function versIder(tekst) {
    const ut = new Set();
    for (const r of finnRefs(utenSitater(tekst))) {
      if (!r.fra) ut.add(r.kap.id);
      else for (let n = r.fra; n <= Math.min(r.til, r.fra + 19); n++) ut.add(`${r.kap.id}-${n}`);
      if (ut.size >= 40) break;
    }
    return [...ut].slice(0, 40);
  }

  /* --- «krøn 3:5», «1 peis 2», «dom 16:8-10» skrevet i søkefeltet --- */
  function tolkRef(q) {
    const s = norm(q).trim();
    const m = s.match(/^((?:\d\s*\.?\s*)?[a-z][a-z\s']*?)\s*(?:(\d+)\s*(?:[:,.]\s*(\d+)(?:\s*[-–]\s*(\d+))?)?)?\s*$/);
    if (!m) return null;
    const navn = m[1].replace(/[\s.']/g, '');
    if (!navn) return null;
    let bok = BOKER.find(b => b.aliaser.has(navn));
    if (!bok && navn.length >= 3) bok = BOKER.find(b => [...b.aliaser].some(a => a.startsWith(navn)));
    if (!bok) return null;
    const kap = m[2] ? bok.kapitler[+m[2] - 1] : null;
    if (m[2] && !kap) return null;
    let fra = m[3] ? +m[3] : null, til = m[4] ? +m[4] : fra;
    if (fra && (fra < 1 || fra > kap.vers.length)) fra = til = null;
    if (til && til > kap.vers.length) til = kap.vers.length;
    if (fra && til < fra) [fra, til] = [til, fra];
    return { bok, kap, fra, til };
  }

  /* =============================================================
     3. Tekst i innlegg: avsnitt, sitater, **fet**, *kursiv*, lenker og vers
     ============================================================= */
  const URL_RE = /\bhttps?:\/\/[^\s<>"]+[^\s<>".,:;!?)\]»'”*]/gi;

  function stil(t) {
    let h = esc(t);
    h = h.replace(/\*\*(?!\s)(.+?)(?<!\s)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/(^|[^*\p{L}])\*(?!\s)(.+?)(?<!\s)\*(?![*\p{L}])/gu, '$1<em>$2</em>');
    return h;
  }

  /* Lenker og vers byttes først ut med plassholdere (tegn fra «private use»-området),
     så **fet** og *kursiv* kan gå rundt dem, og settes inn igjen til slutt. */
  function inline(s, lenker = true) {
    const biter = [];
    const plass = html => `\uE000${biter.push(html) - 1}\uE001`;
    s = String(s).replace(/[\uE000\uE001]/g, '');
    s = s.replace(URL_RE, url => {
      const vis = url.replace(/^https?:\/\/(www\.)?/, '');
      return plass(lenker
        ? `<a class="lenke" href="${esc(url)}" target="_blank" rel="nofollow ugc noopener noreferrer">${esc(vis.length > 48 ? vis.slice(0, 46) + '…' : vis)}</a>`
        : esc(vis));
    });
    let ut = '', sist = 0;
    for (const r of finnRefs(s)) {
      const ord = esc(s.substr(r.index, r.lengde));
      ut += s.slice(sist, r.index) + plass(lenker
        ? `<a class="ref" href="index.html#${refId(r)}" title="Åpne ${esc(refLabel(r))} i boka">${ord}</a>`
        : `<span class="ref">${ord}</span>`);
      sist = r.index + r.lengde;
    }
    s = ut + s.slice(sist);
    return stil(s).replace(/\uE000(\d+)\uE001/g, (_, n) => biter[+n]);
  }

  function tekstHTML(tekst) {
    return String(tekst).split(/\n{2,}/).map(blokk => {
      let html = '', sitat = [], vanlig = [];
      const tomSitat = () => { if (sitat.length) html += `<blockquote>${sitat.map(l => inline(l)).join('<br>')}</blockquote>`; sitat = []; };
      const tomVanlig = () => { if (vanlig.length) html += `<p>${vanlig.map(l => inline(l)).join('<br>')}</p>`; vanlig = []; };
      blokk.split('\n').forEach(l => {
        const m = l.match(/^\s*>\s?(.*)$/);
        if (m) { tomVanlig(); sitat.push(m[1]); } else { tomSitat(); vanlig.push(l); }
      });
      tomSitat(); tomVanlig();
      return html;
    }).join('');
  }

  /* Versene et innlegg viser til, som sitater under teksten (høyst 4) */
  function versKortHTML(r) {
    const vis = r.kap.vers.slice(r.fra - 1, Math.min(r.til, r.fra + 5));
    const mer = r.til - r.fra + 1 - vis.length;
    return `<figure class="vers-kort">
      <blockquote>${vis.map(v => `<span class="kort-vers" data-id="${v.id}">${vis.length > 1 ? `<sup>${v.nr}</sup>` : ''}${versHTML(v)}</span>`).join(' ')}${mer > 0 ? ` <a class="mer" href="index.html#${vis[vis.length - 1].id}">… og ${mer} vers til</a>` : ''}</blockquote>
      <figcaption><a class="ref" href="index.html#${refId(r)}" title="Åpne i boka">${esc(refLabel(r))}</a><span>${esc(r.bok.navn)}</span></figcaption>
    </figure>`;
  }

  function alleVersKort(tekst, maks = 4) {
    const sett = new Set(), ut = [];
    for (const r of finnRefs(utenSitater(tekst))) {
      if (!r.fra) continue;
      const n = `${r.kap.id}:${r.fra}-${r.til}`;
      if (sett.has(n)) continue;
      sett.add(n);
      ut.push(r);
      if (ut.length >= maks) break;
    }
    return ut;
  }

  /* kort utdrag av et innlegg for trådlista: uten sitater */
  function utdrag(tekst, maks = 190) {
    const t = utenSitater(tekst).replace(/\s+/g, ' ').trim();
    return t.length > maks ? t.slice(0, maks).replace(/\s+\S*$/, '') + ' …' : t;
  }

  /* =============================================================
     4. Tid, signatur og småting
     ============================================================= */
  function naar(iso) {
    const t = new Date(iso);
    const s = (Date.now() - t.getTime()) / 1000;
    if (s < 60) return 'nå nettopp';
    if (s < 3600) { const n = Math.floor(s / 60); return `for ${n} ${n === 1 ? 'minutt' : 'minutter'} siden`; }
    if (s < 86400) { const n = Math.floor(s / 3600); return `for ${n} ${n === 1 ? 'time' : 'timer'} siden`; }
    const d = Math.floor(s / 86400);
    if (d === 1) return 'i går';
    if (d < 7) return `for ${d} dager siden`;
    return t.toLocaleDateString('nb-NO', { day: 'numeric', month: 'short', year: t.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined });
  }
  const fullTid = iso => new Date(iso).toLocaleString('nb-NO', { dateStyle: 'long', timeStyle: 'short' });
  const tidHTML = iso => `<time datetime="${esc(iso)}" title="${esc(fullTid(iso))}">${esc(naar(iso))}</time>`;

  /* signaturen: de første tegnene av hashen til nettleseren som skrev innlegget */
  const sigHTML = f => f ? `<span class="sig" style="--h:${parseInt(f.slice(0, 6), 16) % 360}" title="Signatur ${esc(f)}. Samme signatur betyr samme nettleser, så du ser om noen later som de er en annen.">${esc(f.slice(0, 4))}</span>` : '';

  function toast(melding) {
    const t = $('#toast');
    t.textContent = melding;
    t.classList.add('vis');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove('vis'), 2600);
  }

  async function kopier(tekst) {
    try { await navigator.clipboard.writeText(tekst); return true; } catch {
      const ta = document.createElement('textarea');
      ta.value = tekst;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
      return ok;
    }
  }

  /* hvem er jeg: en tilfeldig nøkkel som bare denne nettleseren har */
  let meg = les(LAGER.meg);
  if (!/^[a-f0-9]{64}$/.test(meg || '')) {
    meg = hex(crypto.getRandomValues(new Uint8Array(32)));
    skriv(LAGER.meg, meg);
  }
  let megId = '';
  const megKlar = (crypto.subtle
    ? crypto.subtle.digest('SHA-256', new TextEncoder().encode(`peisen-forum-forfatter:${meg}`)).then(b => { megId = hex(b).slice(0, 10); })
    : Promise.resolve()).catch(() => {});
  const erMitt = i => !!megId && i.forfatter === megId;

  let adminNokkel = les(LAGER.admin) || '';
  const rapportert = new Set((() => { try { return JSON.parse(les(LAGER.rapportert) || '[]'); } catch { return []; } })());

  /* =============================================================
     5. Snakke med serveren
     ============================================================= */
  class Feil extends Error {
    constructor(melding, status = 0) { super(melding); this.status = status; }
  }

  async function api(data, post = false) {
    let res;
    try {
      res = post
        ? await fetch(SERVER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        : await fetch(`${SERVER}&${new URLSearchParams(data)}`);
    } catch {
      throw new Feil('Fikk ikke kontakt med forumet. Sjekk nettet og prøv igjen.');
    }
    let j = null;
    try { j = await res.json(); } catch { /* ikke json */ }
    if (!res.ok) throw new Feil((j && typeof j.error === 'string' && j.error) || `Forumet svarer ikke akkurat nå (${res.status}). Prøv igjen om litt.`, res.status);
    return j;
  }

  /* =============================================================
     6. Sidene
     ============================================================= */
  const forumEl = $('#forum');
  const visning = $('#visning');
  let aktiv = null;          // tråden som vises: { traad, innlegg }
  let svarPaa = null;        // innlegget man svarer på
  let oppdaterTimer = 0;
  let sender = false;
  let visNr = 0;             // så et gammelt svar fra serveren ikke tegner over en nyere side

  const feilHTML = (melding, igjen = true) =>
    `<div class="feilmelding">${esc(melding)}${igjen ? ' <button type="button" data-igjen>Prøv igjen</button>' : ''}</div>`;
  const lasterHTML = '<div class="laster" aria-label="Laster"><i></i><i></i><i></i></div>';

  function adminLinje() {
    return adminNokkel ? `<div class="admin-linje">Admin: du kan fjerne alle innlegg. <button type="button" data-admin-av>Slå av</button></div>` : '';
  }

  /* ---------- trådlista ---------- */
  function versBanner(vers) {
    const v = VERS.get(vers), k = KAP.get(vers);
    if (!v && !k) return '';
    const label = v ? v.ref : `${k.bok.kort} ${k.nr}`;
    const innhold = v
      ? `<blockquote>${versHTML(v)}</blockquote>`
      : `<blockquote class="kap-tittel">${esc(k.bok.navn)}, kapittel ${k.nr}${k.tittel ? `: ${esc(k.tittel)}` : ''}</blockquote>`;
    return `<section class="vers-banner">
      <div class="vers-banner-topp">Tråder om <a class="ref" href="index.html#${esc(vers)}">${esc(label)}</a></div>
      ${innhold}
      <a class="vis-alle" href="forum.html">Vis alle trådene</a>
    </section>`;
  }

  function traadHTML(t) {
    const f = t.forste || {};
    const refs = f.tekst ? finnRefs(utenSitater(f.tekst)) : [];
    const brikker = [...new Map(refs.map(r => [refLabel(r), r])).keys()].slice(0, 3);
    const svar = t.antall_svar === 1 ? '1 svar' : `${t.antall_svar} svar`;
    return `<li><a class="traad-lenke" href="forum.html?traad=${t.id}">
      <h2>${esc(t.tittel)}</h2>
      <p class="utdrag">${f.fjernet ? '<i>Det første innlegget er slettet.</i>' : inline(utdrag(f.tekst || ''), false)}</p>
      <div class="traad-info">
        ${f.navn ? `<span class="navn">${esc(f.navn)}</span>` : ''}
        <span>${svar}</span>
        <span>${t.antall_svar ? 'siste svar ' : ''}${tidHTML(t.sist_aktiv)}</span>
        ${brikker.map(b => `<span class="brikke">${esc(b)}</span>`).join('')}
      </div>
    </a></li>`;
  }

  async function visListe({ vers, sok }) {
    const nr = visNr;
    document.title = 'Forumet – Peisen';
    const nyLenke = `forum.html?ny${vers ? `&vers=${encodeURIComponent(vers)}` : ''}`;
    visning.innerHTML = `
      ${adminLinje()}
      <section class="forside">
        <div class="overtittel">Forumet</div>
        <h1>Snakk om Skriften</h1>
        <p class="ingress">Start en tråd, svar hverandre og vis til versene. Skriv for eksempel <span class="ref">Krøn 3:5</span> i et innlegg, så står verset der.</p>
      </section>
      ${vers ? versBanner(vers) : ''}
      <div class="liste-verktoy">
        <form id="liste-sok" class="liste-sok" role="search">
          <input class="felt" type="search" name="sok" placeholder="Søk i forumet" aria-label="Søk i forumet" value="${esc(sok)}">
        </form>
        <a class="knapp hoved" href="${nyLenke}">
          <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>${vers ? 'Ny tråd om verset' : 'Ny tråd'}
        </a>
      </div>
      <ol id="traader" class="traader"></ol>
      <div id="liste-bunn">${lasterHTML}</div>`;

    $('#liste-sok').addEventListener('submit', e => {
      e.preventDefault();
      const q = e.target.sok.value.trim();
      const p = new URLSearchParams();
      if (vers) p.set('vers', vers);
      if (q) p.set('sok', q);
      gaa(`forum.html${p.toString() ? '?' + p : ''}`);
    });

    let side = 0;
    const hent = async () => {
      const bunn = $('#liste-bunn');
      bunn.innerHTML = lasterHTML;
      let data;
      try {
        data = await api({ h: 'traader', side, ...(vers ? { vers } : {}), ...(sok ? { sok } : {}) });
      } catch (e) {
        if (nr !== visNr) return;
        bunn.innerHTML = feilHTML(e.message);
        bunn.querySelector('[data-igjen]').addEventListener('click', hent);
        return;
      }
      if (nr !== visNr) return;
      const liste = $('#traader');
      liste.insertAdjacentHTML('beforeend', data.traader.map(traadHTML).join(''));
      if (!liste.children.length) {
        const label = vers && (VERS.get(vers)?.ref || (KAP.get(vers) && `${KAP.get(vers).bok.kort} ${KAP.get(vers).nr}`));
        bunn.innerHTML = `<div class="tomt">
          <p>${sok ? `Ingen tråder passer til «${esc(sok)}».` : vers ? `Ingen har skrevet om ${esc(label || 'dette')} ennå.` : 'Ingen tråder ennå. Peisen venter på det første ordet.'}</p>
          <a class="knapp hoved" href="${nyLenke}">Start den første tråden</a>
        </div>`;
        return;
      }
      bunn.innerHTML = data.flere ? '<button type="button" class="knapp kant" id="vis-flere">Vis flere tråder</button>' : '';
      const flere = $('#vis-flere');
      if (flere) flere.addEventListener('click', () => { side++; hent(); });
    };
    hent();
  }

  /* ---------- én tråd ---------- */
  function innleggHTML(i, forste) {
    const handlinger = [];
    if (!i.fjernet) {
      handlinger.push(`<button type="button" data-svar="${i.id}">Svar</button>`);
      handlinger.push(`<button type="button" data-del="${i.id}">Del</button>`);
      if (erMitt(i)) handlinger.push(`<button type="button" data-slett="${i.id}">Slett</button>`);
      else handlinger.push(rapportert.has(i.id)
        ? '<span class="rapportert">Rapportert</span>'
        : `<button type="button" data-rapporter="${i.id}">Rapporter</button>`);
      if (adminNokkel) handlinger.push(`<button type="button" class="admin" data-fjern="${i.id}">Fjern</button>`);
    }

    let svarTil = '';
    if (i.svar_paa) {
      const mal = aktiv.innlegg.find(x => x.id === i.svar_paa);
      if (mal) svarTil = `<a class="svar-til" href="#innlegg-${mal.id}" data-hopp="${mal.id}">↩ Svar til ${mal.fjernet ? 'et fjernet innlegg' : esc(mal.navn)}</a>`;
    }

    if (i.fjernet) {
      return `<li class="innlegg fjernet${forste ? ' forste' : ''}" id="innlegg-${i.id}">
        <div class="innlegg-topp">${tidHTML(i.tid)}</div>
        <p class="fjernet-tekst">${i.fjernet === 'slettet' ? 'Innlegget er slettet av den som skrev det.' : 'Innlegget er skjult.'}</p>
      </li>`;
    }

    return `<li class="innlegg${forste ? ' forste' : ''}${erMitt(i) ? ' mitt' : ''}" id="innlegg-${i.id}" data-id="${i.id}">
      <div class="innlegg-topp">
        <span class="navn">${esc(i.navn)}</span>${sigHTML(i.forfatter)}${erMitt(i) ? '<span class="deg">deg</span>' : ''}
        <a class="tid" href="forum.html?traad=${aktiv.traad.id}#innlegg-${i.id}">${tidHTML(i.tid)}</a>
      </div>
      ${svarTil}
      <div class="innlegg-tekst">${tekstHTML(i.tekst)}</div>
      ${alleVersKort(i.tekst).map(versKortHTML).join('')}
      <div class="innlegg-knapper">${handlinger.join('')}</div>
    </li>`;
  }

  function tegnInnlegg() {
    const liste = $('#innlegg-liste');
    if (!liste || !aktiv) return;
    const forsteId = aktiv.innlegg.length ? aktiv.innlegg[0].id : null;
    liste.innerHTML = aktiv.innlegg.map(i => innleggHTML(i, i.id === forsteId)).join('');
    const svar = aktiv.traad.antall_svar;
    $('#traad-antall').textContent = svar === 1 ? '1 svar' : `${svar} svar`;
  }

  function lys(id) {
    const el = document.getElementById(`innlegg-${id}`);
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    el.classList.remove('lyser');
    void el.offsetWidth;
    el.classList.add('lyser');
    setTimeout(() => el.classList.remove('lyser'), 2600);
  }

  async function visTraad(id) {
    const nr = visNr;
    visning.innerHTML = lasterHTML;
    let data;
    try {
      [data] = await Promise.all([api({ h: 'traad', id }), megKlar]);
    } catch (e) {
      if (nr !== visNr) return;
      visning.innerHTML = `<a class="tilbake" href="forum.html">← Alle trådene</a>${feilHTML(e.message, e.status !== 404)}`;
      const igjen = visning.querySelector('[data-igjen]');
      if (igjen) igjen.addEventListener('click', () => visTraad(id));
      return;
    }
    if (nr !== visNr) return;
    aktiv = data;
    svarPaa = null;
    const t = data.traad;
    const forste = data.innlegg[0];
    document.title = `${t.tittel} – Forumet – Peisen`;

    visning.innerHTML = `
      ${adminLinje()}
      <a class="tilbake" href="forum.html">← Alle trådene</a>
      <h1 class="traad-tittel">${esc(t.tittel)}</h1>
      <div class="traad-meta">Startet ${forste && forste.navn ? `av <b>${esc(forste.navn)}</b> ` : ''}${tidHTML(t.opprettet)} · <span id="traad-antall"></span></div>
      <ol id="innlegg-liste" class="innlegg-liste"></ol>
      <section class="svar-seksjon">
        <h2 class="svar-tittel">Skriv et svar</h2>
        ${skjemaHTML(false)}
      </section>`;
    tegnInnlegg();
    kobleSkjema({ ny: false, traad: t.id });

    const hash = location.hash.match(/^#innlegg-(\d+)$/);
    if (hash) requestAnimationFrame(() => lys(+hash[1]));
    else forumEl.scrollTop = 0;

    clearInterval(oppdaterTimer);
    oppdaterTimer = setInterval(() => oppdaterTraad(), OPPDATER_MS);
  }

  /* hent tråden på nytt i bakgrunnen og tegn den hvis noe er nytt */
  async function oppdaterTraad() {
    if (!aktiv || document.hidden || sender) return;
    const nr = visNr;
    let data;
    try { data = await api({ h: 'traad', id: aktiv.traad.id }); } catch { return; }
    if (nr !== visNr || !aktiv) return;
    if (JSON.stringify(data.innlegg) === JSON.stringify(aktiv.innlegg)) return;
    // ikke tegn på nytt midt i at noen markerer tekst for å sitere
    const sel = getSelection();
    if (sel && !sel.isCollapsed && $('#innlegg-liste').contains(sel.anchorNode)) return;
    aktiv = data;
    tegnInnlegg();
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) oppdaterTraad(); });

  /* ---------- ny tråd ---------- */
  function visNy({ vers }) {
    document.title = 'Ny tråd – Forumet – Peisen';
    visning.innerHTML = `
      <a class="tilbake" href="forum.html${vers ? `?vers=${encodeURIComponent(vers)}` : ''}">← Tilbake</a>
      <h1 class="traad-tittel">Ny tråd</h1>
      <p class="ny-ingress">Vis til vers ved å skrive for eksempel <span class="ref">Dom 16:8</span>, eller trykk «Vis til vers». Versene står da under innlegget ditt.</p>
      ${skjemaHTML(true)}`;
    kobleSkjema({ ny: true, vers });
    forumEl.scrollTop = 0;
  }

  /* =============================================================
     7. Skjemaet: skrive innlegg og svar
     ============================================================= */
  function skjemaHTML(ny) {
    return `<form id="skjema" class="skriv${ny ? ' ny' : ''}" novalidate autocomplete="off">
      ${ny ? `<input id="skriv-tittel" class="felt tittel-felt" maxlength="120" placeholder="Tittel: hva vil du snakke om?" aria-label="Tittel">` : ''}
      <div id="svarer-paa" class="svarer-paa" hidden></div>
      <div class="skriv-boks">
        <textarea id="skriv-tekst" rows="${ny ? 7 : 3}" maxlength="5000" aria-label="${ny ? 'Innlegget ditt' : 'Svaret ditt'}"
          placeholder="${ny ? 'Skriv innlegget ditt …' : 'Skriv et svar. Marker tekst i et innlegg for å sitere den.'}"></textarea>
        <div id="skriv-vers" class="skriv-vers" hidden></div>
        <div class="skriv-bunn">
          <button type="button" class="knapp liten" id="knapp-vers" title="Velg et vers fra boka">
            <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7 4.6 3.5 5v13c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg>Vis til vers
          </button>
          <label class="som">som <input id="skriv-navn" class="navn-felt" maxlength="40" placeholder="Anonym" aria-label="Navnet ditt"></label>
          <span id="teller" class="teller" aria-live="polite"></span>
          <button type="submit" class="knapp hoved send-knapp" id="skriv-send">${ny ? 'Publiser' : 'Send svar'}</button>
        </div>
      </div>
      <div id="skriv-feil" hidden></div>
    </form>`;
  }

  function settSvarPaa(id) {
    svarPaa = id;
    const boks = $('#svarer-paa');
    if (!boks) return;
    const mal = id && aktiv && aktiv.innlegg.find(i => i.id === id);
    if (!mal) { svarPaa = null; boks.hidden = true; boks.innerHTML = ''; return; }
    boks.hidden = false;
    boks.innerHTML = `<span>Svar til <a href="#innlegg-${mal.id}" data-hopp="${mal.id}">${esc(mal.navn || 'innlegget')}</a></span><button type="button" aria-label="Ikke svar på dette innlegget" data-ikke-svar>✕</button>`;
  }

  /* sett inn tekst der markøren står i skrivefeltet */
  let markor = null;
  function settInn(tekst, { egenLinje = false } = {}) {
    const ta = $('#skriv-tekst');
    if (!ta) return;
    const [a, b] = markor || [ta.selectionStart ?? ta.value.length, ta.selectionEnd ?? ta.value.length];
    markor = null;
    let foran = ta.value.slice(0, a), etter = ta.value.slice(b);
    let pre, post;
    if (egenLinje) {
      pre = !foran ? '' : /\n\n$/.test(foran) ? '' : /\n$/.test(foran) ? '\n' : '\n\n';
      post = '\n\n';
      etter = etter.replace(/^\n+/, '');
    } else {
      pre = foran && !/\s$/.test(foran) ? ' ' : '';
      post = !etter || !/^\s/.test(etter) ? ' ' : '';
    }
    ta.value = (foran + pre + tekst + post + etter).slice(0, 5000);
    const pos = Math.min((foran + pre + tekst + post).length, ta.value.length);
    ta.focus();
    ta.setSelectionRange(pos, pos);
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function tegnForhand() {
    const ta = $('#skriv-tekst');
    const boks = $('#skriv-vers');
    if (!ta || !boks) return;
    const refs = finnRefs(utenSitater(ta.value));
    const unike = [...new Map(refs.map(r => [refLabel(r), r])).values()].slice(0, 6);
    boks.hidden = !unike.length;
    boks.innerHTML = unike.length
      ? `<div class="forhand-topp">Viser til</div>` + unike.map(r => {
        const tekst = r.fra
          ? r.kap.vers.slice(r.fra - 1, r.til).map(v => v.plain).join(' ')
          : `${r.bok.navn}, kapittel ${r.kap.nr}${r.kap.tittel ? `: ${r.kap.tittel}` : ''}`;
        return `<div class="forhand"><span class="ref">${esc(refLabel(r))}</span><span class="forhand-tekst">${esc(tekst.length > 140 ? tekst.slice(0, 138) + ' …' : tekst)}</span></div>`;
      }).join('')
      : '';
    const teller = $('#teller');
    const n = ta.value.length;
    teller.textContent = n > 4000 ? `${n} / 5000` : '';
  }

  function kobleSkjema({ ny, traad, vers }) {
    const skjema = $('#skjema');
    const ta = $('#skriv-tekst');
    const tittel = $('#skriv-tittel');
    const navn = $('#skriv-navn');
    const knapp = $('#skriv-send');
    const feil = $('#skriv-feil');
    const utkastNokkel = LAGER.utkast + (ny ? 'ny' : traad);

    navn.value = les(LAGER.navn) || '';
    try {
      const u = JSON.parse(les(utkastNokkel) || 'null');
      if (u) { ta.value = u.tekst || ''; if (tittel) tittel.value = u.tittel || ''; }
    } catch { /* ingen utkast */ }
    if (ny && vers && !ta.value.trim()) {
      const v = VERS.get(vers), k = KAP.get(vers);
      const label = v ? v.ref : k ? `${k.bok.kort} ${k.nr}` : '';
      if (label) { ta.value = `${label}\n\n`; if (tittel && !tittel.value) tittel.placeholder = `Tittel, f.eks. «Hva betyr ${label}?»`; }
    }

    const tilpass = () => {
      ta.style.height = 'auto';
      ta.style.height = Math.min(Math.max(ta.scrollHeight, ny ? 170 : 84), 420) + 'px';
    };
    let lagreTimer = 0;
    const lagreUtkast = () => {
      clearTimeout(lagreTimer);
      lagreTimer = setTimeout(() => {
        const tom = !ta.value.trim() && !(tittel && tittel.value.trim());
        skriv(utkastNokkel, tom ? null : JSON.stringify({ tekst: ta.value, tittel: tittel ? tittel.value : '' }));
      }, 400);
    };
    let forhandTimer = 0;
    ta.addEventListener('input', () => {
      tilpass();
      lagreUtkast();
      clearTimeout(forhandTimer);
      forhandTimer = setTimeout(tegnForhand, 120);
    });
    if (tittel) tittel.addEventListener('input', lagreUtkast);
    navn.addEventListener('change', () => skriv(LAGER.navn, navn.value.trim() || null));
    ta.addEventListener('keydown', e => {
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); skjema.requestSubmit(); }
    });
    $('#knapp-vers').addEventListener('click', () => {
      markor = [ta.selectionStart, ta.selectionEnd];
      apneVelger();
    });
    tilpass();
    tegnForhand();
    if (ny) (tittel.value ? ta : tittel).focus();

    skjema.addEventListener('submit', async e => {
      e.preventDefault();
      if (sender) return;
      feil.hidden = true;
      const tekst = ta.value.trim();
      const t = tittel ? tittel.value.trim() : '';
      if (ny && t.length < 3) { visFeil('Gi tråden en tittel.'); tittel.focus(); return; }
      if (!tekst) { visFeil(ny ? 'Skriv noe i innlegget først.' : 'Skriv noe først.'); ta.focus(); return; }
      skriv(LAGER.navn, navn.value.trim() || null);

      sender = true;
      knapp.disabled = true;
      knapp.textContent = ny ? 'Publiserer …' : 'Sender …';
      try {
        const felles = { navn: navn.value.trim(), tekst, vers: versIder(tekst), meg };
        if (ny) {
          const svar = await api({ h: 'ny-traad', tittel: t, ...felles }, true);
          skriv(utkastNokkel, null);
          sender = false;
          gaa(`forum.html?traad=${svar.traad}`);
          return;
        }
        const svar = await api({ h: 'svar', traad, svar_paa: svarPaa, ...felles }, true);
        skriv(utkastNokkel, null);
        ta.value = '';
        tilpass();
        tegnForhand();
        settSvarPaa(null);
        if (aktiv && !aktiv.innlegg.some(i => i.id === svar.innlegg.id)) {
          aktiv.innlegg.push(svar.innlegg);
          aktiv.traad.antall_svar++;
        }
        tegnInnlegg();
        lys(svar.innlegg.id);
      } catch (err) {
        visFeil(err.message);
      } finally {
        sender = false;
        knapp.disabled = false;
        knapp.textContent = ny ? 'Publiser' : 'Send svar';
      }
    });

    function visFeil(melding) {
      feil.className = 'feilmelding';
      feil.textContent = melding;
      feil.hidden = false;
    }
  }

  /* =============================================================
     8. Velg et vers fra boka
     ============================================================= */
  const velger = $('#velger');
  const velgerSok = $('#velger-sok');
  const velgerSti = $('#velger-sti');
  const velgerListe = $('#velger-liste');
  let vBok = null, vKap = null, valg = null;   // valg: { kap, fra, til }

  function apneVelger() {
    valg = null;
    velgerSok.value = '';
    tegnVelger();
    if (velger.showModal) velger.showModal(); else velger.setAttribute('open', '');
    if (!matchMedia('(pointer: coarse)').matches) velgerSok.focus();
  }
  function lukkVelger() {
    if (velger.close) velger.close(); else velger.removeAttribute('open');
  }

  function valgLabel(v) {
    return `${v.kap.bok.kort} ${v.kap.nr}:${v.fra}${v.til !== v.fra ? `–${v.til}` : ''}`;
  }

  function versRad(v, medRef = false, q = '') {
    const valgt = valg && valg.kap === v.kap && v.nr >= valg.fra && v.nr <= valg.til;
    let tekst = versHTML(v);
    if (q) {
      const i = v.normPlain.indexOf(q);
      // marker treffet når teksten ikke har æøå-forskyvning (samme lengde)
      if (i >= 0 && v.normPlain.length === v.plain.length) {
        tekst = esc(v.plain.slice(0, i)) + '<mark>' + esc(v.plain.slice(i, i + q.length)) + '</mark>' + esc(v.plain.slice(i + q.length));
      }
    }
    return `<button type="button" class="v-vers${valgt ? ' valgt' : ''}" data-vers="${v.id}" aria-pressed="${valgt}">
      <span class="v-nr">${medRef ? esc(v.ref) : v.nr}</span><span class="v-tekst">${tekst}</span>
    </button>`;
  }

  function tegnVelger() {
    const q = velgerSok.value.trim();
    let sti = '', html = '';

    if (q) {
      const r = tolkRef(q);
      if (r && r.kap) {
        vBok = r.bok; vKap = r.kap;
        if (r.fra && !valg) valg = { kap: r.kap, fra: r.fra, til: r.til };
      } else if (r) {
        vBok = r.bok; vKap = null;
      } else {
        const ord = norm(q).split(/\s+/).filter(Boolean);
        const treff = [];
        for (const v of VERS.values()) {
          if (ord.every(o => v.normPlain.includes(o))) treff.push(v);
          if (treff.length >= 60) break;
        }
        velgerSti.innerHTML = `<span>${treff.length ? `${treff.length}${treff.length >= 60 ? '+' : ''} vers funnet` : ''}</span>`;
        velgerListe.innerHTML = treff.length
          ? treff.map(v => versRad(v, true, ord[0])).join('')
          : '<p class="tomt-liten">Ingen vers funnet. Prøv et annet ord, eller skriv en referanse som Krøn 3:5.</p>';
        tegnValg();
        return;
      }
    }

    sti = `<button type="button" data-til="alle">Alle bøker</button>`;
    if (vBok) sti += `<span aria-hidden="true">›</span><button type="button" data-til="bok">${esc(vBok.navn)}</button>`;
    if (vKap) sti += `<span aria-hidden="true">›</span><span>Kapittel ${vKap.nr}</span>`;

    if (vKap) {
      html = (vKap.tittel ? `<p class="v-kap-tittel">${esc(vKap.tittel)}</p>` : '') + vKap.vers.map(v => versRad(v)).join('');
    } else if (vBok) {
      html = `<div class="v-kapitler">${vBok.kapitler.map(k =>
        `<button type="button" data-kap="${k.id}" title="${esc(k.tittel)}">${k.nr}</button>`).join('')}</div>`;
    } else {
      let testament = '';
      html = BOKER.map(b => {
        const topp = b.testament !== testament ? `<div class="v-testament">${esc(b.testament)}</div>` : '';
        testament = b.testament;
        return `${topp}<button type="button" class="v-bok" data-bok="${b.id}"><span>${esc(b.navn)}</span><small>${esc(b.kort)}</small></button>`;
      }).join('');
    }
    velgerSti.innerHTML = sti;
    velgerListe.innerHTML = html;
    tegnValg();
  }

  function tegnValg() {
    let bar = velger.querySelector('.velger-valg');
    if (!valg) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'velger-valg';
      velger.append(bar);
    }
    const tekst = valg.kap.vers.slice(valg.fra - 1, valg.til).map(v => v.plain).join(' ');
    bar.innerHTML = `<div><span class="ref">${esc(valgLabel(valg))}</span><span class="valg-tekst">${esc(tekst.length > 90 ? tekst.slice(0, 88) + ' …' : tekst)}</span></div>
      <button type="button" class="knapp hoved" data-sett-inn>Sett inn</button>`;
  }

  velgerSok.addEventListener('input', () => { valg = null; tegnVelger(); velgerListe.scrollTop = 0; });
  velgerSok.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (valg) { settInn(valgLabel(valg)); lukkVelger(); }
    }
  });
  $('#velger-lukk').addEventListener('click', lukkVelger);
  velger.addEventListener('click', e => {
    if (e.target === velger) {                          // trykk på bakgrunnen utenfor
      const r = velger.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) lukkVelger();
      return;
    }
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.til === 'alle') { vBok = vKap = null; velgerSok.value = ''; tegnVelger(); }
    else if (b.dataset.til === 'bok') { vKap = null; velgerSok.value = ''; tegnVelger(); }
    else if (b.dataset.bok) { vBok = BOKER.find(x => x.id === b.dataset.bok); vKap = null; tegnVelger(); velgerListe.scrollTop = 0; }
    else if (b.dataset.kap) { vKap = KAP.get(b.dataset.kap); vBok = vKap.bok; tegnVelger(); velgerListe.scrollTop = 0; }
    else if (b.dataset.vers) {
      const v = VERS.get(b.dataset.vers);
      if (valg && valg.kap === v.kap && valg.fra === valg.til && v.nr === valg.fra) valg = null;
      else if (valg && valg.kap === v.kap && valg.fra === valg.til) valg = { kap: v.kap, fra: Math.min(valg.fra, v.nr), til: Math.max(valg.fra, v.nr) };
      else valg = { kap: v.kap, fra: v.nr, til: v.nr };
      const topp = velgerListe.scrollTop;
      velgerListe.querySelectorAll('.v-vers').forEach(el => {
        const x = VERS.get(el.dataset.vers);
        const valgt = !!valg && valg.kap === x.kap && x.nr >= valg.fra && x.nr <= valg.til;
        el.classList.toggle('valgt', valgt);
        el.setAttribute('aria-pressed', valgt);
      });
      velgerListe.scrollTop = topp;
      tegnValg();
    }
    else if ('settInn' in b.dataset && valg) { settInn(valgLabel(valg)); lukkVelger(); }
  });

  /* =============================================================
     9. Siter: marker tekst i et innlegg (eller et vers under det)
     ============================================================= */
  const siterKnapp = $('#siter');
  let sitat = null;

  function oppdaterSiter() {
    const sel = getSelection();
    const ta = $('#skriv-tekst');
    if (!ta || !aktiv || !sel || !sel.rangeCount || sel.isCollapsed) { siterKnapp.hidden = true; sitat = null; return; }
    const r = sel.getRangeAt(0);
    const node = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement;
    const inn = node && node.closest('.innlegg[data-id]');
    if (!inn) { siterKnapp.hidden = true; sitat = null; return; }

    const kort = node.closest('.vers-kort');
    if (kort) {
      const ider = [...kort.querySelectorAll('.kort-vers')].filter(el => r.intersectsNode(el)).map(el => VERS.get(el.dataset.id)).filter(Boolean);
      if (!ider.length) { siterKnapp.hidden = true; sitat = null; return; }
      sitat = { vers: { kap: ider[0].kap, fra: ider[0].nr, til: ider[ider.length - 1].nr } };
    } else {
      if (!node.closest('.innlegg-tekst')) { siterKnapp.hidden = true; sitat = null; return; }
      const tekst = sel.toString().replace(/\s+/g, ' ').trim();
      if (!tekst) { siterKnapp.hidden = true; sitat = null; return; }
      sitat = { id: +inn.dataset.id, tekst: tekst.length > 400 ? tekst.slice(0, 398) + ' …' : tekst };
    }

    const rect = r.getBoundingClientRect();
    const tryk = matchMedia('(pointer: coarse)').matches;
    siterKnapp.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6"/></svg>${sitat.vers ? `Vis til ${esc(valgLabel(sitat.vers))}` : 'Siter'}`;
    siterKnapp.hidden = false;
    const w = siterKnapp.offsetWidth, h = siterKnapp.offsetHeight;
    let x = rect.left + rect.width / 2 - w / 2;
    const omrade = forumEl.getBoundingClientRect();
    if (rect.bottom < omrade.top || rect.top > omrade.bottom) { siterKnapp.hidden = true; return; }
    let y = tryk ? rect.bottom + 10 : rect.top - h - 8;
    if (y < omrade.top + 8) y = rect.bottom + 10;
    x = Math.max(8, Math.min(innerWidth - w - 8, x));
    y = Math.max(omrade.top + 8, Math.min(omrade.bottom - h - 8, y));
    siterKnapp.style.left = x + 'px';
    siterKnapp.style.top = y + 'px';
  }

  let siterTimer = 0;
  document.addEventListener('selectionchange', () => { clearTimeout(siterTimer); siterTimer = setTimeout(oppdaterSiter, 140); });
  forumEl.addEventListener('scroll', () => { if (!siterKnapp.hidden) oppdaterSiter(); }, { passive: true });
  siterKnapp.addEventListener('pointerdown', e => e.preventDefault());   // behold markeringen
  siterKnapp.addEventListener('click', () => {
    if (!sitat) return;
    const ta = $('#skriv-tekst');
    markor = [ta.value.length, ta.value.length];
    if (sitat.vers) settInn(valgLabel(sitat.vers));
    else {
      settSvarPaa(sitat.id);
      settInn(`> ${sitat.tekst}`, { egenLinje: true });
    }
    getSelection().removeAllRanges();
    siterKnapp.hidden = true;
    ta.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });

  /* =============================================================
     10. Knapper i innleggene
     ============================================================= */
  visning.addEventListener('click', async e => {
    const b = e.target.closest('button, a[data-hopp]');
    if (!b) return;
    const d = b.dataset;

    if (d.hopp) { e.preventDefault(); history.replaceState(null, '', `#innlegg-${d.hopp}`); lys(+d.hopp); return; }
    if ('igjen' in d) return;   // håndteres der feilen vises

    if ('adminAv' in d) {
      adminNokkel = '';
      skriv(LAGER.admin, null);
      toast('Admin er slått av i denne nettleseren.');
      vis();
      return;
    }

    if ('ikkeSvar' in d) { settSvarPaa(null); return; }

    if (d.svar) {
      settSvarPaa(+d.svar);
      const ta = $('#skriv-tekst');
      ta.focus({ preventScroll: true });
      ta.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }

    if (d.del) {
      const lenke = `${location.origin}${location.pathname}?traad=${aktiv.traad.id}#innlegg-${d.del}`;
      toast(await kopier(lenke) ? 'Lenken til innlegget er kopiert' : lenke);
      return;
    }

    if (d.slett || d.fjern) {
      const admin = !!d.fjern;
      const id = +(d.slett || d.fjern);
      const forste = aktiv.innlegg[0] && aktiv.innlegg[0].id === id;
      const sporsmal = admin
        ? (forste ? 'Fjerne innlegget? Det er det første i tråden, så hele tråden blir skjult.' : 'Fjerne innlegget? Det blir skjult for alle.')
        : 'Slette innlegget ditt? Det kan ikke angres.';
      if (!confirm(sporsmal)) return;
      b.disabled = true;
      try {
        await api(admin ? { h: 'slett', id, admin: adminNokkel } : { h: 'slett', id, meg }, true);
        // det første innlegget tar med seg hele tråden når admin fjerner det, eller når ingen har svart
        if (forste && (admin || !aktiv.traad.antall_svar)) {
          toast('Tråden er fjernet.');
          gaa('forum.html', { erstatt: true });
          return;
        }
        toast(admin ? 'Innlegget er fjernet.' : 'Innlegget er slettet.');
        await oppdaterEtterEndring();
      } catch (err) {
        b.disabled = false;
        toast(err.message);
      }
      return;
    }

    if (d.rapporter) {
      const id = +d.rapporter;
      if (!confirm('Rapportere innlegget? Innlegg som flere rapporterer, blir skjult.')) return;
      b.disabled = true;
      try {
        const svar = await api({ h: 'rapporter', id }, true);
        rapportert.add(id);
        skriv(LAGER.rapportert, JSON.stringify([...rapportert].slice(-300)));
        toast('Takk. Innlegget er rapportert.');
        if (svar.skjult) await oppdaterEtterEndring();
        else tegnInnlegg();
      } catch (err) {
        b.disabled = false;
        toast(err.message);
      }
    }
  });

  async function oppdaterEtterEndring() {
    try {
      aktiv = await api({ h: 'traad', id: aktiv.traad.id });
      tegnInnlegg();
    } catch (e) {
      if (e.status === 404) gaa('forum.html', { erstatt: true });
    }
  }

  /* =============================================================
     11. Navigering uten å laste siden på nytt
     ============================================================= */
  function gaa(url, { erstatt = false } = {}) {
    history[erstatt ? 'replaceState' : 'pushState'](null, '', url);
    vis();
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname) return;
    e.preventDefault();
    if (url.search === location.search && url.hash) {     // et innlegg på samme side
      history.replaceState(null, '', url.hash);
      const m = url.hash.match(/^#innlegg-(\d+)$/);
      if (m) lys(+m[1]);
      return;
    }
    gaa(url.pathname + url.search + url.hash);
  });
  addEventListener('popstate', () => {
    // bare ankeret endret seg: hopp til innlegget i stedet for å tegne siden på nytt
    if (sistVist === location.pathname + location.search) {
      const m = location.hash.match(/^#innlegg-(\d+)$/);
      if (m) lys(+m[1]);
      return;
    }
    vis();
  });
  let sistVist = '';

  function vis() {
    visNr++;
    sistVist = location.pathname + location.search;
    clearInterval(oppdaterTimer);
    aktiv = null;
    svarPaa = null;
    siterKnapp.hidden = true;
    if (velger.open) lukkVelger();
    const p = new URLSearchParams(location.search);

    if (p.has('admin')) {
      const n = prompt('Admin-nøkkel for forumet (FORUM_ADMIN_KEY):', adminNokkel);
      if (n != null) {
        adminNokkel = n.trim();
        skriv(LAGER.admin, adminNokkel || null);
        if (adminNokkel) toast('Admin er slått på. Du kan nå fjerne alle innlegg.');
      }
      p.delete('admin');
      history.replaceState(null, '', `forum.html${p.toString() ? '?' + p : ''}${location.hash}`);
      sistVist = location.pathname + location.search;
    }

    const id = p.get('traad');
    const ny = p.has('ny');
    $('#knapp-ny').classList.toggle('aktiv', ny);
    if (id && /^\d{1,15}$/.test(id)) return visTraad(id);
    const vers = (p.get('vers') || '').toLowerCase();
    const gyldigVers = VERS.has(vers) || KAP.has(vers) ? vers : '';
    if (ny) return visNy({ vers: gyldigVers });
    visListe({ vers: gyldigVers, sok: (p.get('sok') || '').slice(0, 80) });
    forumEl.scrollTop = 0;
  }

  vis();
})();

/*
 * PEISEN – SPØR SKRIFTEN
 * ---------------------------------------------------------------
 * En AI som svarer på spørsmål om boka.
 *
 * Siden sender samtalen til serveren vår (en edge-funksjon i Lovable Cloud,
 * koden ligger i server/spor-skriften.ts). Serveren har hele boka og
 * OpenRouter-nøkkelen, og strømmer svaret tilbake. Ingen nøkler her:
 * alt i denne fila er offentlig.
 */
(() => {
  'use strict';

  const S = window.SKRIFTEN;
  const SERVER = 'https://kkjkrjoztpgfdgzsiipi.supabase.co/functions/v1/spor-skriften';

  const LAGER = { samtale: 'peisen-ai-samtale' };
  const les = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const skriv = (k, v) => {
    try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* privat modus */ }
  };

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* =============================================================
     1. Bøkene og hvor mange vers hvert kapittel har (for å lage lenker)
     ============================================================= */
  const BOKER = new Map();   // «Krøn» -> { id, kap: [antall vers i kap 1, kap 2, ...] }
  S.testamenter.forEach(t => (t.boker || []).forEach(b => {
    BOKER.set(b.kort, {
      id: b.id,
      kap: b.kapitler.map(k => (k.innhold || []).reduce((n, item) => n + (Array.isArray(item) ? item.length : 0), 0))
    });
  }));

  /* =============================================================
     2. Svar: litt markdown, og versreferanser som lenker til boka
     ============================================================= */
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  const REF = new RegExp(
    `(^|[^\\p{L}\\p{N}])(${[...BOKER.keys()].sort((a, b) => b.length - a.length).map(reEsc).join('|')})\\.?\\s+(\\d{1,3})` +
    `(?:\\s*:\\s*(\\d{1,3})(?:\\s*[-–]\\s*(\\d{1,3}))?)?(?![\\p{L}\\p{N}])`, 'gu');

  function lenkeRefs(html) {
    return html.replace(REF, (hele, foran, kort, kap, vers) => {
      const b = BOKER.get(kort.replace(/\s+/g, ' '));
      const antall = b && b.kap[+kap - 1];
      if (!antall || (vers && (+vers < 1 || +vers > antall))) return hele;
      const id = vers ? `${b.id}-${+kap}-${+vers}` : `${b.id}-${+kap}`;
      return `${foran}<a class="ref" href="index.html#${id}" title="Åpne i boka">${hele.slice(foran.length)}</a>`;
    });
  }

  function inline(s) {
    let h = esc(s);
    h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/(^|[^*\p{L}])\*(?!\s)(.+?)(?<!\s)\*(?![*\p{L}])/gu, '$1<em>$2</em>');
    return lenkeRefs(h);
  }

  function markdown(tekst) {
    let html = '', avsnitt = [], sitat = [], liste = null;
    const lukkAvsnitt = () => { if (avsnitt.length) html += `<p>${avsnitt.map(inline).join('<br>')}</p>`; avsnitt = []; };
    const lukkSitat = () => { if (sitat.length) html += `<blockquote>${sitat.map(inline).join('<br>')}</blockquote>`; sitat = []; };
    const lukkListe = () => {
      if (!liste) return;
      const start = liste.type === 'ol' && liste.start !== 1 ? ` start="${liste.start}"` : '';
      html += `<${liste.type}${start}>${liste.punkter.map(p => `<li>${inline(p)}</li>`).join('')}</${liste.type}>`;
      liste = null;
    };
    const lukkAlt = () => { lukkAvsnitt(); lukkSitat(); lukkListe(); };
    const punkt = (type, tekst, start) => {
      lukkAvsnitt(); lukkSitat();
      if (liste && liste.type !== type) lukkListe();
      if (!liste) liste = { type, start, punkter: [] };
      liste.punkter.push(tekst);
    };

    tekst.replace(/\r/g, '').split('\n').forEach(rad => {
      const l = rad.trim();
      let m;
      if (!l || /^(-{3,}|\*{3,}|_{3,})$/.test(l)) return lukkAlt();
      if ((m = l.match(/^#{1,6}\s+(.*)$/))) { lukkAlt(); html += `<p class="tittel">${inline(m[1])}</p>`; return; }
      if ((m = l.match(/^>\s?(.*)$/))) { lukkAvsnitt(); lukkListe(); sitat.push(m[1]); return; }
      if ((m = l.match(/^[-*•]\s+(.*)$/))) return punkt('ul', m[1]);
      if ((m = l.match(/^(\d+)[.)]\s+(.*)$/))) return punkt('ol', m[2], +m[1]);
      if (liste && /^\s{2,}\S/.test(rad)) { liste.punkter[liste.punkter.length - 1] += ' ' + l; return; }
      lukkSitat(); lukkListe();
      avsnitt.push(l);
    });
    lukkAlt();
    return html;
  }

  /* =============================================================
     3. Snakke med serveren
     ============================================================= */
  class Feil extends Error {}

  /* Sender samtalen og kaller paaBit for hver bit av svaret som strømmer inn */
  async function spor({ meldinger, signal, paaBit }) {
    let res;
    try {
      res = await fetch(SERVER, {
        method: 'POST',
        signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: meldinger })
      });
    } catch (e) {
      if (e.name === 'AbortError') throw e;
      throw new Feil('Fikk ikke kontakt med AI-en. Sjekk nettet og prøv igjen.');
    }
    if (!res.ok) {
      let melding = '';
      try { const j = await res.json(); if (typeof j.error === 'string') melding = j.error; } catch { /* ikke json */ }
      throw new Feil(melding || `AI-en svarer ikke akkurat nå (${res.status}). Prøv igjen om litt.`);
    }

    const leser = res.body.getReader();
    const dekoder = new TextDecoder();
    let buffer = '';
    for (;;) {
      const { done, value } = await leser.read();
      if (done) break;
      buffer += dekoder.decode(value, { stream: true });
      let i;
      while ((i = buffer.indexOf('\n')) >= 0) {
        const linje = buffer.slice(0, i).trim();
        buffer = buffer.slice(i + 1);
        if (!linje.startsWith('data:')) continue;   // f.eks. «: OPENROUTER PROCESSING»
        const data = linje.slice(5).trim();
        if (data === '[DONE]') return;
        let j;
        try { j = JSON.parse(data); } catch { continue; }
        if (j.error) throw new Feil('AI-en stoppet midt i svaret. Prøv igjen.');
        const bit = j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content;
        if (bit) paaBit(bit);
      }
    }
  }

  /* Samtalen som sendes: de siste meldingene, innenfor grensene til serveren */
  function byggMeldinger() {
    const ut = [];
    let tegn = 0;
    for (let i = samtale.length - 1; i >= 0 && ut.length < 16; i--) {
      const m = samtale[i];
      const innhold = m.content.length > 4000 ? m.content.slice(0, 4000) : m.content;
      if (tegn + innhold.length > 20000) break;
      tegn += innhold.length;
      ut.unshift({ role: m.role, content: innhold });
    }
    while (ut.length && ut[0].role !== 'user') ut.shift();
    return ut;
  }

  /* =============================================================
     4. Siden
     ============================================================= */
  const samtaleEl = $('#samtale');
  const listeEl = $('#meldinger');
  const tomEl = $('#tom');
  const skjema = $('#skjema');
  const felt = $('#sporsmal');
  const sendKnapp = $('#send');

  let samtale = [];          // { role: 'user' | 'assistant', content }
  let kontroll = null;       // AbortController mens AI-en svarer

  try { samtale = JSON.parse(les(LAGER.samtale) || '[]').filter(m => m && m.content); } catch { samtale = []; }
  const lagreSamtale = () => skriv(LAGER.samtale, JSON.stringify(samtale.slice(-40)));

  const nederst = () => samtaleEl.scrollHeight - samtaleEl.scrollTop - samtaleEl.clientHeight < 90;
  const rullNed = () => { samtaleEl.scrollTop = samtaleEl.scrollHeight; };

  function oppdaterTom() {
    tomEl.hidden = samtale.length > 0 || listeEl.children.length > 0;
  }

  function oppdaterSend() {
    sendKnapp.disabled = !kontroll && !felt.value.trim();
    sendKnapp.setAttribute('aria-label', kontroll ? 'Stopp svaret' : 'Send');
  }

  function tilpassHoyde() {
    felt.style.height = 'auto';
    felt.style.height = Math.min(felt.scrollHeight, 180) + 'px';
  }

  function visBruker(tekst) {
    const li = document.createElement('li');
    li.className = 'melding bruker';
    const boble = document.createElement('div');
    boble.className = 'boble';
    boble.textContent = tekst;
    li.append(boble);
    listeEl.append(li);
    return li;
  }

  function visSvar(tekst) {
    const li = document.createElement('li');
    li.className = 'melding ai';
    li.innerHTML = '<div class="svar-navn">Skriftlærden</div><div class="svar"></div>';
    const svarEl = li.querySelector('.svar');
    if (tekst == null) svarEl.innerHTML = '<span class="tenker" aria-label="Tenker"><i></i><i></i><i></i></span>';
    else svarEl.innerHTML = markdown(tekst);
    listeEl.append(li);
    return { li, svarEl };
  }

  function visFeil(li, svarEl, feil, sporsmal, brukerLi) {
    svarEl.innerHTML = '';
    const boks = document.createElement('div');
    boks.className = 'feilmelding';
    boks.textContent = feil.message + ' ';
    const prov = document.createElement('button');
    prov.type = 'button';
    prov.textContent = 'Send på nytt';
    prov.addEventListener('click', () => { li.remove(); brukerLi.remove(); send(sporsmal); });
    boks.append(prov);
    svarEl.append(boks);
  }

  function settOpptatt(k) {
    kontroll = k;
    skjema.classList.toggle('opptatt', !!k);
    oppdaterSend();
  }

  async function send(tekst) {
    tekst = String(tekst || '').trim();
    if (!tekst || kontroll) return;

    felt.value = '';
    tilpassHoyde();
    samtale.push({ role: 'user', content: tekst });
    lagreSamtale();
    const brukerLi = visBruker(tekst);
    const { li, svarEl } = visSvar(null);
    oppdaterTom();
    rullNed();

    const k = new AbortController();
    settOpptatt(k);
    let svar = '', tegnes = false;
    const tegn = () => {
      tegnes = false;
      const bunn = nederst();
      svarEl.innerHTML = markdown(svar);
      if (bunn) rullNed();
    };

    try {
      await spor({
        meldinger: byggMeldinger(),
        signal: k.signal,
        paaBit: bit => {
          svar += bit;
          if (!tegnes) { tegnes = true; requestAnimationFrame(tegn); }
        }
      });
      if (!svar.trim()) throw new Feil('Fikk ikke noe svar. Prøv igjen.');
      tegn();
      samtale.push({ role: 'assistant', content: svar });
      lagreSamtale();
    } catch (e) {
      if (e.name === 'AbortError') {
        if (svar.trim()) {
          tegn();
          samtale.push({ role: 'assistant', content: svar });
          lagreSamtale();
          const merk = document.createElement('div');
          merk.className = 'avbrutt';
          merk.textContent = 'Stoppet';
          li.append(merk);
        } else {
          // ingenting kom: ta spørsmålet tilbake i feltet
          samtale.pop();
          lagreSamtale();
          li.remove();
          brukerLi.remove();
          felt.value = tekst;
          tilpassHoyde();
        }
      } else {
        samtale.pop();     // spørsmålet uten svar skal ikke sendes med neste gang
        lagreSamtale();
        visFeil(li, svarEl, e instanceof Feil ? e : new Feil('Noe gikk galt. Prøv igjen.'), tekst, brukerLi);
        if (nederst()) rullNed();
      }
    } finally {
      settOpptatt(null);
      oppdaterTom();
    }
  }

  /* skjema og knapper */
  skjema.addEventListener('submit', e => {
    e.preventDefault();
    if (kontroll) kontroll.abort();
    else send(felt.value);
  });
  felt.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (!kontroll) send(felt.value);
    }
  });
  felt.addEventListener('input', () => { tilpassHoyde(); oppdaterSend(); });

  $('#forslag').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) send(b.textContent);
  });

  $('#ny-samtale').addEventListener('click', () => {
    if (kontroll) kontroll.abort();
    samtale = [];
    lagreSamtale();
    listeEl.innerHTML = '';
    oppdaterTom();
    felt.focus();
  });

  /* =============================================================
     5. Oppstart: vis forrige samtale
     ============================================================= */
  samtale.forEach(m => (m.role === 'user' ? visBruker(m.content) : visSvar(m.content)));
  oppdaterTom();
  oppdaterSend();
  rullNed();
  if (!window.matchMedia('(pointer: coarse)').matches) felt.focus();
})();

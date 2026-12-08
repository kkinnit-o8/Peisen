/*
 * PEISEN – SPØR SKRIFTEN
 * ---------------------------------------------------------------
 * En AI som svarer på spørsmål om boka, via OpenRouter.
 *
 * Hele teksten i js/skriften.js (og personene i js/personer.js) sendes
 * med hvert spørsmål, så AI-en kan vise til riktige vers.
 *
 * NØKKELEN: OpenRouter-nøkkelen skal ALDRI skrives inn i denne fila.
 * Nettsiden og repoet er offentlige, så alle kunne kopiert den. Den som
 * bruker siden limer inn nøkkelen under «Nøkkel og modell», og den
 * lagres bare i localStorage i den nettleseren.
 */
(() => {
  'use strict';

  const S = window.SKRIFTEN;
  const PERSONER = window.PERSONER || [];
  const API = 'https://openrouter.ai/api/v1';

  /* Modellene man kan velge mellom. Den første er standard. */
  const MODELLER = [
    { id: 'anthropic/claude-haiku-5.5', navn: 'Claude Haiku 5.5 – rask og billig (anbefalt)' },
    { id: 'anthropic/claude-sonnet-5.5', navn: 'Claude Sonnet 5.5 – smartere, dyrere' },
    { id: 'google/gemini-3.8-flash', navn: 'Gemini 3.8 Flash' },
    { id: 'openai/gpt-6-luna', navn: 'GPT-6 Luna' },
    { id: 'deepseek/deepseek-v4.1-flash', navn: 'DeepSeek V4.1 Flash – billigst' }
  ];

  const LAGER = { nokkel: 'peisen-ai-nokkel', modell: 'peisen-ai-modell', samtale: 'peisen-ai-samtale' };
  const les = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const skriv = (k, v) => {
    try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* privat modus */ }
  };

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* =============================================================
     1. Skriften som tekst, med versnummer (samme nummerering som bok.js)
     ============================================================= */
  const BOKER = new Map();   // «Krøn» -> { id, kap: [antall vers i kap 1, kap 2, ...] }
  const rens = s => String(s).replace(/\{\{([\s\S]+?)\}\}/g, '$1').replace(/__/g, '______');

  function byggSkrift() {
    const ut = [];
    S.testamenter.forEach(t => {
      if (!t.boker || !t.boker.length) return;
      ut.push(`# ${t.navn}${t.undertittel ? ` (${t.undertittel})` : ''}`);
      t.boker.forEach(b => {
        const info = { id: b.id, kap: [] };
        BOKER.set(b.kort, info);
        ut.push('', `## ${b.navn} [${b.kort}]${b.undertittel ? ` – ${b.undertittel}` : ''}`);
        b.kapitler.forEach((k, ci) => {
          const nr = ci + 1;
          let n = 0;
          ut.push('', `### ${b.kort} ${nr}${k.tittel ? `: ${k.tittel}` : ''}`);
          (k.innhold || []).forEach(item => {
            if (Array.isArray(item)) item.forEach(str => { n++; ut.push(`${b.kort} ${nr}:${n} ${rens(str)}`); });
            else if (item && item.overskrift) ut.push(`[Overskrift: ${item.overskrift}]`);
          });
          info.kap.push(n);
        });
      });
    });
    return ut.join('\n');
  }

  const SKRIFT = byggSkrift();
  const BOKLISTE = S.testamenter.flatMap(t => (t.boker || []).map(b => `- ${b.kort} = ${b.navn} (${t.navn})`)).join('\n');
  const PERSONLISTE = PERSONER.map(p => `- ${p.navn}${p.tittel ? ` (${p.tittel})` : ''}: ${p.om || ''}`).join('\n');

  const SYSTEM = `Du er Skriftlærden, en vennlig og litt høytidelig guide til «Peisen – Den Hellige Skrift». Det er en humoristisk «bibel» som en vennegjeng har skrevet om Peisen-troen, full av internett-slang. Du svarer på spørsmål om boken på nettsiden der den kan leses.

Slik svarer du:
- Svar på samme språk som spørsmålet, vanligvis norsk bokmål.
- Bygg svarene på teksten under. Ikke dikt opp hendelser, personer, sitater eller vers som ikke står der. Står det ikke i Skriften, si det rett ut, gjerne med et glimt i øyet.
- Vis til versene du bygger på, med forkortelsene nøyaktig slik de står i teksten, for eksempel «Krøn 1:5», «Dom 16:8» eller «Vism 3:7-9». Nettsiden gjør dem til lenker. Vis bare til vers som finnes.
- Siter gjerne korte vers ordrett i «».
- Hold svarene korte og klare: noen få avsnitt eller en kort liste. Bruk **fet skrift** sparsomt. Ingen overskrifter.
- Du kan bruke bokens humor og slang når det passer, men vær tydelig på hva som faktisk står.
- Flere av personene er ekte venner. Ikke finn på nye, nedsettende ting om dem utover det boken sier.
- Spørsmål som ikke handler om boken kan du svare kort på, og så lede samtalen tilbake til Skriften.

Bøkene og forkortelsene deres:
${BOKLISTE}

Personene i Skriften:
${PERSONLISTE}

Her er hele Skriften. Hver linje med vers starter med referansen sin (bok kapittel:vers).

${SKRIFT}`;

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
     3. OpenRouter
     ============================================================= */
  class Feil extends Error {
    constructor(melding, { innst = false } = {}) { super(melding); this.innst = innst; }
  }

  async function apiFeil(res) {
    let tekst = '';
    try { const j = await res.json(); tekst = (j.error && j.error.message) || ''; } catch { /* ikke json */ }
    switch (res.status) {
      case 401: return new Feil('Nøkkelen virker ikke. Sjekk at du limte inn hele nøkkelen.', { innst: true });
      case 402: return new Feil('Det er tomt for kreditt på OpenRouter-kontoen. Kjøp mer på openrouter.ai/credits.');
      case 429: return new Feil('For mange spørsmål på kort tid. Vent litt og prøv igjen.');
      case 404: return new Feil('Fant ikke modellen. Velg en annen under «Nøkkel og modell».', { innst: true });
      default:
        if (res.status >= 500) return new Feil('Modellen svarer ikke akkurat nå. Prøv igjen, eller velg en annen modell.', { innst: true });
        return new Feil(`Noe gikk galt (${res.status})${tekst ? `: ${tekst}` : '.'}`);
    }
  }

  function overskrifter(nokkel) {
    const h = { 'Authorization': `Bearer ${nokkel}`, 'Content-Type': 'application/json', 'X-Title': 'Peisen' };
    if (/^https?:/.test(location.protocol)) h['HTTP-Referer'] = location.origin + location.pathname;
    return h;
  }

  async function spor(nokkel, modell, meldinger, signal, paaBit) {
    let res;
    try {
      res = await fetch(`${API}/chat/completions`, {
        method: 'POST',
        signal,
        headers: overskrifter(nokkel),
        body: JSON.stringify({ model: modell, messages: meldinger, stream: true, max_tokens: 1500, temperature: 0.5 })
      });
    } catch (e) {
      if (e.name === 'AbortError') throw e;
      throw new Feil('Fikk ikke kontakt med OpenRouter. Sjekk nettet og prøv igjen.');
    }
    if (!res.ok) throw await apiFeil(res);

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
        if (j.error) throw new Feil(`Modellen stoppet: ${j.error.message || 'ukjent feil'}. Prøv igjen.`);
        const bit = j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content;
        if (bit) paaBit(bit);
      }
    }
  }

  /* =============================================================
     4. Siden
     ============================================================= */
  const samtaleEl = $('#samtale');
  const listeEl = $('#meldinger');
  const tomEl = $('#tom');
  const manglerEl = $('#mangler-nokkel');
  const skjema = $('#skjema');
  const felt = $('#sporsmal');
  const sendKnapp = $('#send');

  let samtale = [];          // { role: 'user' | 'assistant', content }
  let kontroll = null;       // AbortController mens AI-en svarer
  let ventende = null;       // spørsmål som venter på at nøkkelen legges inn

  const nokkel = () => (les(LAGER.nokkel) || '').trim();
  const modell = () => {
    const m = les(LAGER.modell);
    return MODELLER.some(x => x.id === m) ? m : MODELLER[0].id;
  };

  try { samtale = JSON.parse(les(LAGER.samtale) || '[]').filter(m => m && m.content); } catch { samtale = []; }
  const lagreSamtale = () => skriv(LAGER.samtale, JSON.stringify(samtale.slice(-40)));

  const nederst = () => samtaleEl.scrollHeight - samtaleEl.scrollTop - samtaleEl.clientHeight < 90;
  const rullNed = () => { samtaleEl.scrollTop = samtaleEl.scrollHeight; };

  function oppdaterTom() {
    tomEl.hidden = samtale.length > 0 || listeEl.children.length > 0;
    manglerEl.hidden = !!nokkel();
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
    prov.textContent = 'Prøv igjen';
    prov.addEventListener('click', () => { li.remove(); brukerLi.remove(); send(sporsmal); });
    boks.append(prov);
    if (feil.innst) {
      const innst = document.createElement('button');
      innst.type = 'button';
      innst.textContent = 'Nøkkel og modell';
      innst.addEventListener('click', () => apneInnst());
      boks.append(document.createTextNode(' · '), innst);
    }
    svarEl.append(boks);
  }

  function byggMeldinger() {
    const historikk = samtale.slice(-16);
    while (historikk.length && historikk[0].role !== 'user') historikk.shift();
    return [{ role: 'system', content: SYSTEM }, ...historikk.map(({ role, content }) => ({ role, content }))];
  }

  function settOpptatt(k) {
    kontroll = k;
    skjema.classList.toggle('opptatt', !!k);
    oppdaterSend();
  }

  async function send(tekst) {
    tekst = String(tekst || '').trim();
    if (!tekst || kontroll) return;
    const n = nokkel();
    if (!n) { ventende = tekst; apneInnst(); return; }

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
      await spor(n, modell(), byggMeldinger(), k.signal, bit => {
        svar += bit;
        if (!tegnes) { tegnes = true; requestAnimationFrame(tegn); }
      });
      if (!svar.trim()) throw new Feil('Fikk ikke noe svar. Prøv igjen, eller velg en annen modell.', { innst: true });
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
     5. Nøkkel og modell
     ============================================================= */
  const dialog = $('#innstillinger');
  const nokkelFelt = $('#nokkel');
  const modellValg = $('#modell');
  const status = $('#innst-status');
  const fjernKnapp = $('#fjern-nokkel');
  const lagreKnapp = $('#innst-lagre');

  MODELLER.forEach(m => modellValg.add(new Option(m.navn, m.id)));

  const settStatus = (tekst, type = '') => { status.textContent = tekst; status.className = `innst-status ${type}`; };

  function apneInnst() {
    nokkelFelt.value = nokkel();
    modellValg.value = modell();
    fjernKnapp.hidden = !nokkel();
    settStatus('');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    (nokkel() ? modellValg : nokkelFelt).focus();
  }
  const lukkInnst = () => { if (dialog.open) dialog.close(); };

  $('#knapp-innstillinger').addEventListener('click', apneInnst);
  $('#legg-inn-nokkel').addEventListener('click', apneInnst);
  $('#innst-avbryt').addEventListener('click', () => { ventende = null; lukkInnst(); });
  dialog.addEventListener('cancel', () => { ventende = null; });
  dialog.addEventListener('click', e => {
    // klikk utenfor boksen lukker den
    const r = dialog.getBoundingClientRect();
    const utenfor = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (e.target === dialog && utenfor) { ventende = null; lukkInnst(); }
  });

  fjernKnapp.addEventListener('click', () => {
    skriv(LAGER.nokkel, null);
    nokkelFelt.value = '';
    fjernKnapp.hidden = true;
    settStatus('Nøkkelen er fjernet fra denne nettleseren.', 'ok');
    oppdaterTom();
  });

  $('#innst-skjema').addEventListener('submit', async e => {
    e.preventDefault();
    const ny = nokkelFelt.value.trim();
    if (!ny) { settStatus('Lim inn nøkkelen først.', 'feil'); nokkelFelt.focus(); return; }

    // sjekk at nøkkelen virker (koster ingenting)
    if (ny !== nokkel()) {
      lagreKnapp.disabled = true;
      settStatus('Sjekker nøkkelen …');
      try {
        const res = await fetch(`${API}/key`, { headers: overskrifter(ny) });
        if (res.status === 401 || res.status === 403) {
          settStatus('Nøkkelen virker ikke. Sjekk at du limte inn hele.', 'feil');
          lagreKnapp.disabled = false;
          nokkelFelt.focus();
          return;
        }
      } catch { /* fikk ikke sjekket, men lagrer likevel */ }
      lagreKnapp.disabled = false;
    }

    skriv(LAGER.nokkel, ny);
    skriv(LAGER.modell, modellValg.value);
    settStatus('Lagret.', 'ok');
    oppdaterTom();
    lukkInnst();
    if (ventende) { const t = ventende; ventende = null; send(t); }
    else felt.focus();
  });

  /* =============================================================
     6. Oppstart: vis forrige samtale
     ============================================================= */
  samtale.forEach(m => (m.role === 'user' ? visBruker(m.content) : visSvar(m.content)));
  oppdaterTom();
  oppdaterSend();
  rullNed();
  if (!window.matchMedia('(pointer: coarse)').matches) felt.focus();
})();

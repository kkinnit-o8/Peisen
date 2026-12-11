/*
 * PEISEN – DEN HELLIGE SKRIFT
 * Bokmotoren: deler teksten opp i sider og lar deg bla som i en ekte bok.
 */
(() => {
  'use strict';

  const S = window.SKRIFTEN;
  // Språk: index.html er norsk, en.html er engelsk. L('norsk', 'engelsk') velger tekst.
  const EN = document.documentElement.lang === 'en';
  const L = (no, en) => EN ? en : no;
  const Q = EN ? ['“', '”'] : ['«', '»'];
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).toLowerCase()
    .replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a')
    .normalize('NFD').replace(/[̀-ͯ]/g, '');
  const tett = s => norm(s).replace(/[\s.\-_]/g, '');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =============================================================
     1. Data: bøker, kapitler og vers
     ============================================================= */
  const BOOKS = [];
  const VERSES = [];
  const VBYID = new Map();
  const KBYID = new Map();

  function parseSegs(str) {
    const out = [];
    const re = /\{\{([\s\S]+?)\}\}|__/g;
    let last = 0, m;
    while ((m = re.exec(str))) {
      if (m.index > last) out.push({ t: str.slice(last, m.index), c: '' });
      if (m[1] != null) out.push({ t: m[1], c: 'rod' });
      else out.push({ t: '', c: 'blank' });
      last = re.lastIndex;
    }
    if (last < str.length) out.push({ t: str.slice(last), c: '' });
    return out;
  }

  function toWords(segs) {
    const w = [];
    segs.forEach(s => {
      if (s.c === 'blank') w.push({ t: '', c: 'blank' });
      else (s.t.match(/\S+\s*|\s+/g) || []).forEach(t => w.push({ t, c: s.c }));
    });
    return w;
  }

  function wordsHTML(words, a, b) {
    let h = '', cur = '', buf = '';
    const flush = () => {
      if (buf) h += cur ? `<span class="${cur}">${esc(buf)}</span>` : esc(buf);
      buf = '';
    };
    for (let i = a; i < b; i++) {
      const w = words[i];
      if (w.c === 'blank') { flush(); cur = ''; h += '<span class="blank"></span>'; continue; }
      if (w.c !== cur) { flush(); cur = w.c; }
      buf += w.t;
    }
    flush();
    return h;
  }

  S.testamenter.forEach(t => {
    t.boker = t.boker || [];
    t.boker.forEach(b => {
      b.testament = t;
      BOOKS.push(b);
      b.aliaser = new Set([b.id, b.kort, b.navn, ...(b.alias || [])].map(tett));
      b.kapitler.forEach((k, ci) => {
        k.nr = ci + 1;
        k.bok = b;
        k.id = `${b.id}-${k.nr}`;
        k.vers = [];
        k.blokker = [];
        KBYID.set(k.id, k);
        if (k.tittel) k.blokker.push({ type: 'overskrift', tekst: k.tittel, kap: k });
        let n = 0;
        (k.innhold || []).forEach(item => {
          if (Array.isArray(item)) {
            const vers = item.map(str => {
              n++;
              const segs = parseSegs(str);
              const v = {
                id: `${b.id}-${k.nr}-${n}`,
                bok: b, kap: k, nr: n,
                ref: `${b.kort} ${k.nr}:${n}`,
                words: toWords(segs),
                plain: segs.map(s => s.c === 'blank' ? '______' : s.t).join('')
              };
              v.normPlain = norm(v.plain);
              VERSES.push(v);
              VBYID.set(v.id, v);
              k.vers.push(v);
              return v;
            });
            k.blokker.push({ type: 'avsnitt', vers, kap: k });
          } else if (item && item.overskrift) {
            k.blokker.push({ type: 'overskrift', tekst: item.overskrift, kap: k.blokker.length ? null : k });
          }
        });
      });
    });
  });

  /* =============================================================
     2. Elementer og tilstand
     ============================================================= */
  const scene = $('#scene');
  const ramme = $('#ramme');
  const bokEl = $('#bok');
  const maal = $('#maal');
  const kantV = $('#kant-v');
  const kantH = $('#kant-h');
  const baand = $('#baand');
  const bokSkygge = $('#bok-skygge');
  const glider = $('#glider');
  const sideinfo = $('#sideinfo');
  const fortsettKnapp = $('#fortsett');

  let MODE = null;      // 'oppslag' (to sider) eller 'enkel' (én side)
  let PW = 0, PH = 0, FS = 16;
  let PAGES = [];
  let PAGEOF = Object.create(null);
  let LEAVES = [];
  let K = 0;            // antall blader som er bladd om
  let HJEM = null;      // plassering av forsiden på store skjermer (se hjemGeom)
  let MAXK = 0;
  const SPREAD = () => MODE === 'oppslag';

  /* =============================================================
     3. Spesialsider
     ============================================================= */
  const EMBLEM = (cls = '') => `
  <svg class="emblem ${cls}" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="gg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#d8b25a"/>
        <stop offset=".7" stop-color="#a87a2a"/><stop offset="1" stop-color="#f3dc93"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#gg)" stroke-width="2.4" stroke-linejoin="round">
      <rect x="8" y="14" width="84" height="9" rx="1.5"/>
      <path d="M14 23 V90 M86 23 V90"/>
      <path d="M26 90 V55 Q26 34 50 34 Q74 34 74 55 V90"/>
      <path d="M6 92 H94"/>
    </g>
    <path fill="url(#gg)" d="M50 86 C38 84 33 74 37 64 C39 59 43 56 43 50 C48 54 49 59 48 63 C52 58 53 50 51 42 C60 48 66 58 64 70 C63 79 57 85 50 86 Z"/>
    <path fill="#5b1710" opacity=".55" d="M50 83 C45 82 42 77 44 72 C45 69 48 67 48 64 C52 68 55 72 54 77 C54 80 52 82 50 83 Z"/>
  </svg>`;

  function omslagTekst() {
    // «Det Gamle og Det Nye Testamente», og deretter andre deler (f.eks. «med Flammens Lov»)
    const deler = S.testamenter.filter(t => t.boker.length);
    const endelse = L(/ Testamente$/, / Testament$/);
    const test = deler.filter(t => endelse.test(t.navn)).map(t => t.navn);
    const andre = deler.filter(t => !endelse.test(t.navn)).flatMap(t => t.boker.map(b => b.navn));
    let tekst = test.length > 1
      ? (EN ? test.map(n => n.replace(endelse, '')).join(' and ').replace(/ and The /, ' and ') + ' Testaments'
            : test.map(n => n.replace(endelse, '')).join(' og ') + ' Testamente')
      : test.join(' · ');
    if (andre.length) tekst += (tekst ? L(' med ', ' with ') : '') + andre.map(n => tekst ? n.replace(/^The /, 'the ') : n).join(L(' og ', ' and '));
    return tekst;
  }

  function makePage(kind) {
    const p = el('div', 'side ' + kind);
    if (kind.split(' ').includes('tekst')) {
      p.innerHTML = '<div class="side-topp"><span class="rh-ytre"></span><span class="rh-midt"></span><span class="rh-indre"></span></div><div class="side-kropp"></div><div class="side-folio"></div>';
    }
    return p;
  }

  function special(key, data) {
    const p = makePage('spesial ' + key);
    p.dataset.anker = key;
    switch (key) {
      case 'omslag':
        p.dataset.navn = L('Omslag', 'Cover');
        p.innerHTML = `<div class="omslag-ramme">
          <div class="om-topp gull">${L('Den Hellige Skrift', 'The Holy Scripture')}</div>
          <div class="om-tittel gull">Peisen</div>
          ${EMBLEM()}
          <div class="om-bunn gull">${esc(omslagTekst())}</div>
        </div>`;
        break;
      case 'forsats':
        p.dataset.navn = L('Forsats', 'Endpaper');
        p.innerHTML = `<div class="exlibris"><div class="el-topp">${L('Denne skrift tilhører', 'This scripture belongs to')}</div><div class="el-linje"></div><div class="el-sub">${L('en trofast tjener av Peisen', 'a faithful servant of Peisen')}</div></div>`;
        break;
      case 'tittel': {
        p.classList.add('tittel-side');
        p.dataset.navn = L('Tittelblad', 'Title page');
        const deler = S.testamenter.filter(t => t.boker.length)
          .map(t => `<div class="ts-mellom">${esc(t.navn)}</div><div class="ts-boker">${t.boker.map(b => esc(b.navn)).join(' · ')}</div>`)
          .join(`<div class="ts-kursiv">${L('og', 'and')}</div>`);
        p.innerHTML = `
          <div class="ts-liten">${L('Den Hellige Skrift', 'The Holy Scripture')}</div>
          <div class="ts-strek"></div>
          <div class="ts-stor">Peisen</div>
          <div class="ts-kursiv">${L('som inneholder', 'containing')}</div>
          ${deler}
          ${EMBLEM('liten')}
          <div class="ts-fot">${Q[0]}Did you pray today?${Q[1]}</div>`;
        p.querySelector('.emblem').style.filter = 'none';
        break;
      }
      case 'motto': {
        p.classList.add('motto-side');
        p.dataset.navn = L('Motto', 'Motto');
        const v = VBYID.get('kron-1-5');
        p.innerHTML = `
          <div class="orn">✦ ✦ ✦</div>
          <blockquote>${L('«Strikket hører hjemme i Peisen.»', '“The rubber band belongs in Peisen.”')}</blockquote>
          <cite data-gaa="${v ? v.id : 'kron-1'}">${v ? esc(v.ref) : ''}</cite>
          <div class="orn">✦ ✦ ✦</div>`;
        break;
      }
      case 'testament':
        p.classList.add('testament-side');
        p.dataset.anker = data.id;
        p.dataset.navn = data.navn;
        p.innerHTML = `
          <div class="tst-liten">${L('Her begynner', 'Here begins')}</div>
          <div class="tst-navn">${esc(data.navn)}</div>
          ${data.undertittel ? `<div class="tst-sub">${esc(data.undertittel)}</div>` : ''}
          ${data.kommer ? `<div class="tst-kommer">${L('Kommer snart', 'Coming soon')}</div>` : ''}`;
        break;
      case 'blank':
        p.classList.add('blank-side');
        delete p.dataset.anker;
        p.dataset.navn = '';
        p.innerHTML = '<div class="orn-blank">❦</div>';
        break;
      case 'baksats':
        p.dataset.navn = L('Baksats', 'Back endpaper');
        break;
      case 'bakside':
        p.dataset.navn = L('Bakside', 'Back cover');
        p.innerHTML = EMBLEM();
        break;
    }
    return p;
  }

  function bookHead(b) {
    const d = el('div', 'bok-hode');
    d.dataset.anker = b.id;
    d.innerHTML = `
      <div class="bh-orn">✦ ✦ ✦</div>
      <div class="bh-navn">${esc(b.navn)}</div>
      ${b.undertittel ? `<div class="bh-sub">${esc(b.undertittel)}</div>` : ''}
      <div class="bh-strek"></div>`;
    return d;
  }

  function tocNodes() {
    const nodes = [];
    S.testamenter.forEach(t => {
      nodes.push(el('div', 'ih-testament', esc(t.navn)));
      if (!t.boker.length) {
        nodes.push(el('div', 'ih-kommer', t.kommer ? L('Skrives nå – kommer snart', 'Being written – coming soon') : ''));
        return;
      }
      t.boker.forEach(b => {
        const a = el('a', 'ih-bok', `<span class="ih-navn">${esc(b.navn)}</span><span class="prikker"></span><span class="ih-side" data-side-for="${b.id}"></span>`);
        a.dataset.gaa = b.id;
        nodes.push(a);
        if (b.kapitler.length > 1) {
          const row = el('div', 'ih-kap');
          b.kapitler.forEach(k => {
            const c = el('a', '', String(k.nr));
            c.dataset.gaa = k.id;
            c.title = `${b.navn} ${k.nr}`;
            row.appendChild(c);
          });
          nodes.push(row);
        }
      });
    });
    return nodes;
  }

  /* =============================================================
     4. Sideoppdeling (paginering)
     ============================================================= */
  function paginate() {
    maal.innerHTML = '';
    maal.style.width = PW + 'px';
    maal.style.height = PH + 'px';
    maal.style.fontSize = FS + 'px';

    const pages = [];
    const spread = SPREAD();
    let body = null;

    const add = p => {
      p.style.width = PW + 'px';
      p.style.height = PH + 'px';
      maal.appendChild(p);
      pages.push(p);
      return p;
    };
    const newText = () => {
      const p = add(makePage('tekst'));
      body = p.querySelector('.side-kropp');
      return p;
    };
    const fits = () => body.scrollHeight <= body.clientHeight + 1;
    const ensureRight = () => { if (spread && pages.length % 2 === 1) add(special('blank')); };
    const put = node => {
      body.appendChild(node);
      if (!fits() && body.children.length > 1) {
        body.removeChild(node);
        newText();
        body.appendChild(node);
      }
      return node;
    };

    const verseInner = (v, a, b, num) =>
      (num ? `<sup class="vers-nr" data-id="${v.id}">${v.nr}</sup>` : '') +
      wordsHTML(v.words, a, b) + (b === v.words.length ? ' ' : '');

    function placePara(blk, first, afterHeading) {
      let p = el('p', 'avsnitt' + (first ? ' forste' : afterHeading ? ' etter-overskrift' : ''));
      let hasVerse = false;
      if (first) {
        p.dataset.anker = blk.kap.id;
        const n = el('span', 'kap-nr', String(blk.kap.nr));
        n.dataset.id = blk.vers[0].id;
        n.title = blk.vers[0].ref;
        p.appendChild(n);
      }
      body.appendChild(p);

      const nextPage = () => {
        if (!hasVerse) {
          body.removeChild(p);
          const carry = [];
          const prev = body.lastElementChild;
          if (prev && prev.classList.contains('overskrift')) { body.removeChild(prev); carry.push(prev); }
          newText();
          carry.forEach(c => body.appendChild(c));
          body.appendChild(p);
        } else {
          newText();
          p = el('p', 'avsnitt fortsatt');
          body.appendChild(p);
        }
      };

      for (const v of blk.vers) {
        let start = 0, part = 0, guard = 0;
        while (start < v.words.length && guard++ < 60) {
          const num = part === 0 && !(first && v.nr === 1);
          const span = el('span', 'vers');
          span.dataset.id = v.id;
          if (part === 0) span.dataset.anker = v.id;
          span.innerHTML = verseInner(v, start, v.words.length, num);
          p.appendChild(span);
          if (fits()) { hasVerse = true; start = v.words.length; break; }

          // finn hvor mange ord som får plass
          let lo = start + 1, hi = v.words.length - 1, best = start;
          while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            span.innerHTML = verseInner(v, start, mid, num);
            if (fits()) { best = mid; lo = mid + 1; } else hi = mid - 1;
          }
          if (best - start >= 2) {
            span.innerHTML = verseInner(v, start, best, num);
            hasVerse = true;
            start = best;
            part++;
          } else {
            p.removeChild(span);
          }
          nextPage();
        }
      }
    }

    // forside og innledning
    add(special('omslag'));
    add(special('forsats'));
    add(special('tittel'));
    add(special('motto'));

    // innholdsfortegnelse
    const ih = newText();
    ih.classList.add('innhold-side');
    ih.dataset.anker = 'innhold';
    body.appendChild(el('h2', 'ih-tittel', L('Innhold', 'Contents')));
    tocNodes().forEach(put);

    // selve skriften
    S.testamenter.forEach(t => {
      add(special('testament', t));
      t.boker.forEach((b, bi) => {
        ensureRight();
        newText();
        body.appendChild(bookHead(b));
        b.kapitler.forEach(k => {
          let firstPara = true;
          let prevHeading = false;
          k.blokker.forEach(blk => {
            if (blk.type === 'overskrift') {
              const h = el('h3', 'overskrift', esc(blk.tekst));
              if (blk.kap) h.dataset.anker = blk.kap.id;
              put(h);
              prevHeading = true;
            } else {
              placePara(blk, firstPara, prevHeading);
              firstPara = false;
              prevHeading = false;
            }
          });
        });
        if (bi === t.boker.length - 1) {
          put(el('div', 'slutt-merke', `<span>✦ ✦ ✦</span>Her ender ${esc(t.navn)}`));
        }
      });
    });

    // bakerst
    if (spread && pages.length % 2 === 1) add(special('blank'));
    add(special('baksats'));
    add(special('bakside'));

    // etterarbeid: sidetall, levende titler, oppslag
    const pageof = Object.create(null);
    pages.forEach((p, i) => {
      p.classList.add(spread ? (i % 2 ? 'venstre' : 'hoyre') : 'hoyre');
      p.dataset.i = i;
      if (p.dataset.anker && !(p.dataset.anker in pageof)) pageof[p.dataset.anker] = i;
      p.querySelectorAll('[data-anker]').forEach(e => {
        if (!(e.dataset.anker in pageof)) pageof[e.dataset.anker] = i;
      });
      if (p.classList.contains('tekst')) {
        const folio = String(i - 1);
        p.dataset.navn = folio;
        p.querySelector('.side-folio').textContent = folio;
        const vs = p.querySelectorAll('.vers');
        const ytre = p.querySelector('.rh-ytre');
        const midt = p.querySelector('.rh-midt');
        if (vs.length) {
          const f = VBYID.get(vs[0].dataset.id);
          const l = VBYID.get(vs[vs.length - 1].dataset.id);
          midt.textContent = f.bok.navn;
          const fr = `${f.kap.nr}:${f.nr}`;
          const lr = l.kap === f.kap ? `${l.nr}` : `${l.kap.nr}:${l.nr}`;
          ytre.textContent = f === l ? fr : `${fr}–${lr}`;
        } else if (p.classList.contains('innhold-side')) {
          midt.textContent = L('Innhold', 'Contents');
        }
      }
    });
    pages.forEach(p => p.querySelectorAll('[data-side-for]').forEach(s => {
      const i = pageof[s.dataset.sideFor];
      s.textContent = i != null ? String(i - 1) : '';
    }));
    PAGEOF = pageof;
    return pages;
  }

  /* =============================================================
     5. Blader og animasjon
     ============================================================= */
  function build() {
    bokEl.innerHTML = '';
    LEAVES = [];
    const spread = SPREAD();
    const n = spread ? PAGES.length / 2 : PAGES.length;
    for (let i = 0; i < n; i++) {
      const L = el('div', 'blad');
      L.style.width = PW + 'px';
      L.style.height = PH + 'px';
      L.style.left = (spread ? PW : 0) + 'px';
      const f = el('div', 'flate for');
      const b = el('div', 'flate bak');
      f.appendChild(spread ? PAGES[2 * i] : PAGES[i]);
      if (spread) b.appendChild(PAGES[2 * i + 1]);
      else b.appendChild(el('div', 'bakblank'));
      const fs = el('div', 'skygge');
      const bs = el('div', 'skygge');
      f.appendChild(fs);
      b.appendChild(bs);
      L.append(f, b);
      bokEl.appendChild(L);
      LEAVES.push({ el: L, fs, bs, i, a: 0, anim: null, flying: false, vis: null, z: null, fo: -1, bo: -1 });
    }
    MAXK = spread ? n : n - 1;
  }

  function setAngle(L, a) {
    L.a = a;
    L.el.style.transform = `perspective(${Math.round(PW * 4.5)}px) rotateY(${a.toFixed(2)}deg)`;
    const left = a < -90;
    const z = left ? 1 + L.i : 2 + LEAVES.length * 2 - L.i;
    if (z !== L.z) { L.z = z; L.el.style.zIndex = z; }
    const fo = left ? 0 : +(clamp(-a / 90, 0, 1) * 0.75).toFixed(3);
    const bo = left ? +(clamp((180 + a) / 90, 0, 1) * 0.75).toFixed(3) : 0;
    if (fo !== L.fo) { L.fo = fo; L.fs.style.opacity = fo; }
    if (bo !== L.bo) { L.bo = bo; L.bs.style.opacity = bo; }
  }

  const ANIM = new Set();
  let raf = 0;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function animate(L, to, dur, delay) {
    L.anim = { from: L.a, to, t0: performance.now() + delay, dur };
    L.flying = true;
    ANIM.add(L);
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick(now) {
    raf = 0;
    for (const L of ANIM) {
      const A = L.anim;
      if (now < A.t0) continue;
      const t = clamp((now - A.t0) / A.dur, 0, 1);
      setAngle(L, A.from + (A.to - A.from) * ease(t));
      if (t >= 1) { ANIM.delete(L); L.anim = null; L.flying = false; }
    }
    updateVis();
    if (ANIM.size) raf = requestAnimationFrame(tick);
  }

  function stopAnim(L) {
    if (L.anim) { ANIM.delete(L); L.anim = null; }
    L.flying = false;
  }

  function updateVis() {
    const N = LEAVES.length;
    const spread = SPREAD();
    let topR = N, topL = -1;
    for (const L of LEAVES) {
      if (L.flying) continue;
      if (L.a > -90) { if (L.i < topR) topR = L.i; }
      else if (L.i > topL) topL = L.i;
    }
    for (const L of LEAVES) {
      let v = L.flying || L.i === topR || L.i === topR + 1 ||
        (spread && (L.i === topL || L.i === topL - 1));
      if (!spread && !L.flying && L.a <= -179) v = false;
      if (v !== L.vis) { L.vis = v; L.el.style.visibility = v ? '' : 'hidden'; }
    }
  }

  function go(t, opts = {}) {
    if (!LEAVES.length) return;
    lukkVersMeny();
    t = clamp(Math.round(t), 0, MAXK);
    if (t === K) return;
    const fwd = t > K;
    const list = [];
    if (fwd) for (let i = K; i < t; i++) list.push(LEAVES[i]);
    else for (let i = K - 1; i >= t; i--) list.push(LEAVES[i]);
    const to = fwd ? -180 : 0;
    const MAXA = reduce ? 1 : 8;
    const cut = opts.instant ? list.length : Math.max(0, list.length - MAXA);
    const many = list.length - cut > 1;
    const dur = reduce ? 220 : (opts.fast || many) ? 620 : 950;
    list.forEach((L, j) => {
      if (j < cut) { stopAnim(L); setAngle(L, to); }
      else animate(L, to, dur, (j - cut) * 85);
    });
    K = t;
    afterMove();
    updateVis();
    return (list.length - cut - 1) * 85 + dur;
  }

  const next = () => go(K + 1);
  const prev = () => go(K - 1);

  /* =============================================================
     6. Oppslag og plassering
     ============================================================= */
  const kForPage = p => SPREAD() ? Math.ceil(p / 2) : p;

  function visiblePages() {
    if (SPREAD()) return [2 * K - 1, 2 * K].filter(p => p >= 0 && p < PAGES.length);
    return [K];
  }

  function currentAnchor() {
    for (const p of visiblePages()) {
      const e = PAGES[p];
      const v = e.querySelector('.vers[data-anker]');
      if (v) return v.dataset.anker;
    }
    for (const p of visiblePages()) {
      const e = PAGES[p];
      if (e.dataset.anker) return e.dataset.anker;
      const a = e.querySelector('[data-anker]');
      if (a) return a.dataset.anker;
    }
    return null;
  }

  function firstVerseVisible() {
    for (const p of visiblePages()) {
      const s = PAGES[p].querySelector('.vers');
      if (s) return VBYID.get(s.dataset.id);
    }
    return null;
  }

  function lastVerseVisible() {
    for (const p of visiblePages().reverse()) {
      const s = PAGES[p].querySelectorAll('.vers');
      if (s.length) return VBYID.get(s[s.length - 1].dataset.id);
    }
    return null;
  }

  let lysTimer = 0;
  function gotoAnchor(id, { highlight = false } = {}) {
    if (!(id in PAGEOF)) return false;
    const wait = go(kForPage(PAGEOF[id])) || 0;
    if (highlight && VBYID.has(id)) {
      clearTimeout(lysTimer);
      bokEl.querySelectorAll('.vers.lyser').forEach(e => e.classList.remove('lyser'));
      lysTimer = setTimeout(() => {
        const spans = bokEl.querySelectorAll(`.vers[data-id="${id}"]`);
        spans.forEach(e => e.classList.add('lyser'));
        lysTimer = setTimeout(() => spans.forEach(e => e.classList.remove('lyser')), 2600);
      }, wait + 80);
    }
    return true;
  }

  /* =============================================================
     7. Brukerflate
     ============================================================= */
  let lagreTimer = 0;
  function afterMove() {
    const spread = SPREAD();
    let shift = 0;
    if (spread && K === 0) shift = HJEM ? HJEM.shift : -PW / 2;
    else if (spread && K === MAXK) shift = PW / 2;
    ramme.style.transform = `translateX(${shift}px)`;

    // skygge under boka
    if (spread) {
      const l = K === 0 ? PW : 0;
      const w = (K === 0 || K === MAXK) ? PW : 2 * PW;
      bokSkygge.style.left = l + 'px';
      bokSkygge.style.width = w + 'px';
    } else {
      bokSkygge.style.left = '0px';
      bokSkygge.style.width = PW + 'px';
    }

    // tykkelse på sidekantene
    const N = Math.max(1, LEAVES.length);
    const maxT = Math.max(4, Math.round(PW * 0.022));
    const venstreT = spread && K > 0 && K < MAXK ? Math.max(1, Math.round(maxT * K / N)) : 0;
    const hoyreBlad = spread ? N - K : N - 1 - K;
    const hoyreT = (spread ? K < MAXK : true) && hoyreBlad > 0 ? Math.max(1, Math.round(maxT * hoyreBlad / N)) : 0;
    kantV.style.width = venstreT + 'px';
    kantV.style.left = -venstreT + 'px';
    kantV.style.display = venstreT ? '' : 'none';
    kantH.style.width = hoyreT + 'px';
    kantH.style.left = (spread ? 2 * PW : PW) + 'px';
    kantH.style.display = hoyreT ? '' : 'none';

    // bokmerkebånd
    baand.style.opacity = spread && K > 0 && K < MAXK ? '1' : '0';
    dagens.classList.toggle('vis', K === 0);

    // bunnlinje
    glider.max = String(MAXK);
    glider.value = String(K);
    const vp = visiblePages();
    const navn = vp.map(p => PAGES[p].dataset.navn).filter(Boolean);
    const tekstSider = vp.filter(p => PAGES[p].classList.contains('tekst')).map(p => PAGES[p].dataset.navn);
    const v = firstVerseVisible();
    const lv = lastVerseVisible();
    let info;
    if (v) {
      const kap = lv && lv.bok === v.bok && lv.kap !== v.kap ? `${v.kap.nr}–${lv.kap.nr}` : `${v.kap.nr}`;
      info = `${v.bok.navn} ${kap} · ${L('s.', 'p.')} ${tekstSider.join('–')}`;
    }
    else if (tekstSider.length) info = `${navn.filter(n => !/^\d+$/.test(n)).join(' · ') || L('Innhold', 'Contents')} · ${L('s.', 'p.')} ${tekstSider.join('–')}`;
    else info = navn.join(' · ') || ' ';
    sideinfo.textContent = info;
    $('#forrige').disabled = K === 0;
    $('#neste').disabled = K === MAXK;

    clearTimeout(lagreTimer);
    lagreTimer = setTimeout(() => {
      const a = currentAnchor();
      if (a && VBYID.has(a)) {
        try { localStorage.setItem('peisen.bokmerke', a); } catch (e) { /* privat modus */ }
        fortsettKnapp.hidden = true;
      }
    }, 800);
  }

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('vis');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove('vis'), 2400);
  }

  function lenkeTil(id) {
    return location.href.split('#')[0] + '#' + id;
  }

  async function kopier(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = el('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      ta.remove();
      return ok;
    }
  }

  async function delVers(id) {
    const v = VBYID.get(id);
    if (!v) return;
    bokEl.querySelectorAll('.vers.lyser').forEach(e => e.classList.remove('lyser'));
    const spans = bokEl.querySelectorAll(`.vers[data-id="${id}"]`);
    spans.forEach(e => e.classList.add('lyser'));
    clearTimeout(lysTimer);
    lysTimer = setTimeout(() => spans.forEach(e => e.classList.remove('lyser')), 2200);
    history.replaceState(null, '', '#' + id);
    const iRamme = window.self !== window.top;
    const ok = await kopier(`${Q[0]}${v.plain.trim()}${Q[1]} (${v.ref})` + (iRamme ? '' : `\n${lenkeTil(id)}`));
    toast(ok ? L(`Kopierte ${v.ref} – lim inn hvor som helst`, `Copied ${v.ref} – paste it anywhere`) : `${v.ref}`);
  }

  /* --- versmenyen: trykk på et versnummer for å kopiere verset eller diskutere det i forumet --- */
  let versMeny = null;

  function lukkVersMeny(fjernLys = true) {
    if (!versMeny) return;
    const id = versMeny.dataset.id;
    versMeny.remove();
    versMeny = null;
    if (fjernLys) {
      clearTimeout(lysTimer);
      lysTimer = setTimeout(() => bokEl.querySelectorAll(`.vers[data-id="${id}"]`).forEach(e => e.classList.remove('lyser')), 400);
    }
  }

  function apneVersMeny(nrEl) {
    const id = nrEl.dataset.id;
    const v = VBYID.get(id);
    if (!v) return;
    lukkVersMeny(false);
    bokEl.querySelectorAll('.vers.lyser').forEach(e => e.classList.remove('lyser'));
    bokEl.querySelectorAll(`.vers[data-id="${id}"]`).forEach(e => e.classList.add('lyser'));
    clearTimeout(lysTimer);
    history.replaceState(null, '', '#' + id);

    const m = el('div', 'vers-meny', `<div class="vm-ref">${esc(v.ref)}</div>
      <button type="button" data-vm="kopier">${L('Kopier verset', 'Copy the verse')}</button>
      <a href="forum.html?vers=${id}" data-vm="forum">${L('Diskuter i forumet', 'Discuss in the forum')}</a>`);
    m.dataset.id = id;
    m.setAttribute('role', 'menu');
    m.querySelectorAll('[data-vm]').forEach(b => b.setAttribute('role', 'menuitem'));
    document.body.appendChild(m);
    const r = nrEl.getBoundingClientRect();
    const w = m.offsetWidth, h = m.offsetHeight;
    let x = r.left + r.width / 2 - w / 2;
    let y = r.bottom + 8;
    if (y + h > innerHeight - 8) y = r.top - h - 8;
    m.style.left = clamp(x, 8, innerWidth - w - 8) + 'px';
    m.style.top = clamp(y, 8, innerHeight - h - 8) + 'px';
    versMeny = m;

    m.addEventListener('click', e => {
      const b = e.target.closest('[data-vm]');
      if (!b) return;
      if (b.dataset.vm === 'kopier') { lukkVersMeny(false); delVers(id); }
      else lukkVersMeny(false);
    });
    m.querySelector('button').focus({ preventScroll: true });
  }

  document.addEventListener('pointerdown', e => {
    if (versMeny && !e.target.closest('.vers-meny, .vers-nr, .kap-nr')) lukkVersMeny();
  });
  addEventListener('resize', () => lukkVersMeny());

  /* --- referanser: «Krøn 3:5», «1 peis 2» --- */
  function parseRef(q) {
    const s = norm(q).trim();
    const m = s.match(/^((?:\d\s*\.?\s*)?[a-z][a-z\s]*?)\s*(?:(\d+)\s*(?:[:,.]\s*(\d+))?)?\s*$/);
    if (!m) return null;
    const name = m[1].replace(/[\s.]/g, '');
    if (!name) return null;
    let b = BOOKS.find(x => x.aliaser.has(name));
    if (!b && name.length >= 3) b = BOOKS.find(x => [...x.aliaser].some(a => a.startsWith(name)));
    if (!b) return null;
    if (!m[2]) return { id: b.id, label: b.navn };
    const kap = b.kapitler[+m[2] - 1];
    if (!kap) return null;
    if (!m[3]) return { id: kap.id, label: `${b.navn} ${kap.nr}` };
    const v = kap.vers[+m[3] - 1];
    if (!v) return null;
    return { id: v.id, label: v.ref, vers: true };
  }

  /* --- søk --- */
  const sok = $('#sok');
  const treffBoks = $('#sok-treff');
  let treffValg = -1;

  function snippet(v, q) {
    const txt = v.plain.trim();
    const lo = txt.toLowerCase();
    const i = q ? lo.indexOf(q.toLowerCase()) : -1;
    let a = 0, b = txt.length;
    if (txt.length > 140) {
      if (i >= 0) { a = Math.max(0, i - 50); b = Math.min(txt.length, a + 140); }
      else b = 140;
    }
    let out = '';
    if (i >= 0 && i >= a && i + q.length <= b) {
      out = esc(txt.slice(a, i)) + '<mark>' + esc(txt.slice(i, i + q.length)) + '</mark>' + esc(txt.slice(i + q.length, b));
    } else out = esc(txt.slice(a, b));
    return (a > 0 ? '…' : '') + out + (b < txt.length ? '…' : '');
  }

  function visTreff() {
    const q = sok.value.trim();
    treffValg = -1;
    if (!q) { treffBoks.hidden = true; treffBoks.innerHTML = ''; return; }
    let html = '';
    const ref = parseRef(q);
    if (ref) {
      const v = VBYID.get(ref.id);
      html += `<button class="treff" type="button" data-gaa="${ref.id}" data-lys="${ref.vers ? 1 : ''}"><b>${L('Gå til', 'Go to')}</b>${esc(ref.label)}${v ? ' – ' + snippet(v, '') : ''}</button>`;
    }
    const nq = norm(q);
    if (nq.length >= 2) {
      const hits = VERSES.filter(v => v.normPlain.includes(nq));
      if (hits.length) {
        html += `<div class="antall">${hits.length} ${L('vers funnet', hits.length === 1 ? 'verse found' : 'verses found')}</div>`;
        html += hits.slice(0, 80).map(v =>
          `<button class="treff" type="button" data-gaa="${v.id}" data-lys="1"><b>${esc(v.ref)}</b>${snippet(v, q)}</button>`).join('');
      } else if (!ref) {
        html += `<div class="tomt">${L('Ingen vers funnet. Peisen er likevel svaret.', 'No verses found. Peisen is still the answer.')}</div>`;
      }
    }
    treffBoks.innerHTML = html;
    treffBoks.hidden = !html;
  }

  function velgTreff(btn) {
    if (!btn) return;
    const id = btn.dataset.gaa;
    gotoAnchor(id, { highlight: !!btn.dataset.lys });
    if (VBYID.has(id) || KBYID.has(id)) history.replaceState(null, '', '#' + id);
    treffBoks.hidden = true;
    sok.blur();
  }

  let sokTimer = 0;
  sok.addEventListener('input', () => { clearTimeout(sokTimer); sokTimer = setTimeout(visTreff, 100); });
  sok.addEventListener('focus', () => { if (sok.value.trim()) visTreff(); });
  sok.addEventListener('keydown', e => {
    const items = [...treffBoks.querySelectorAll('.treff')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      treffValg = (treffValg + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach((b, i) => b.classList.toggle('aktiv', i === treffValg));
      items[treffValg].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Escape') {
      treffBoks.hidden = true;
      sok.blur();
    }
  });
  $('#sok-skjema').addEventListener('submit', e => {
    e.preventDefault();
    visTreff();
    const items = treffBoks.querySelectorAll('.treff');
    velgTreff(items[Math.max(0, treffValg)]);
  });
  treffBoks.addEventListener('click', e => velgTreff(e.target.closest('.treff')));
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('#sok-skjema')) treffBoks.hidden = true;
  });

  /* --- innholdsskuff --- */
  const skuff = $('#skuff');
  const innholdKnapp = $('#knapp-innhold');
  function byggSkuff() {
    const nav = $('#skuff-nav');
    let h = `<div class="skuff-nav-lenker">
      <button type="button" data-gaa="omslag">${L('Omslag', 'Cover')}</button>
      <button type="button" data-gaa="tittel">${L('Tittelblad', 'Title page')}</button>
      <button type="button" data-gaa="innhold">${L('Innhold', 'Contents')}</button>
    </div>`;
    S.testamenter.forEach(t => {
      h += `<div class="sk-testament">${esc(t.navn)}</div>`;
      if (!t.boker.length) h += `<div class="sk-kommer">${t.kommer ? L('Skrives nå – kommer snart.', 'Being written – coming soon.') : ''}</div>`;
      t.boker.forEach(b => {
        h += `<div class="sk-bok"><button type="button" data-gaa="${b.id}">${esc(b.navn)}<small>${esc(b.kort)}</small></button>`;
        if (b.kapitler.length > 1) {
          h += `<div class="sk-kap">${b.kapitler.map(k => `<button type="button" data-gaa="${k.id}" title="${esc(b.navn)} ${k.nr}">${k.nr}</button>`).join('')}</div>`;
        }
        h += '</div>';
      });
    });
    nav.innerHTML = h;
  }
  function apneSkuff(apen) {
    skuff.classList.toggle('apen', apen);
    skuff.setAttribute('aria-hidden', String(!apen));
    innholdKnapp.setAttribute('aria-expanded', String(apen));
    if (apen) setTimeout(() => $('#skuff-lukk').focus(), 50);
  }
  innholdKnapp.addEventListener('click', () => {
    if (typeof apnePersoner === 'function') apnePersoner(false);
    apneSkuff(!skuff.classList.contains('apen'));
  });
  $('#skuff-lukk').addEventListener('click', () => apneSkuff(false));
  skuff.addEventListener('click', e => {
    if (e.target === skuff) { apneSkuff(false); return; }
    const b = e.target.closest('[data-gaa]');
    if (b) {
      apneSkuff(false);
      setTimeout(() => {
        gotoAnchor(b.dataset.gaa);
        if (KBYID.has(b.dataset.gaa)) history.replaceState(null, '', '#' + b.dataset.gaa);
      }, 180);
    }
  });


  /* =============================================================
     8b. Et tilfeldig vers på forsiden
     ============================================================= */
  const versHTML = v => wordsHTML(v.words, 0, v.words.length);
  const dagens = $('#dagens');
  const KANDIDATER = VERSES.filter(v => v.plain.length >= 45 && v.plain.length <= 190);
  let dagensVers = null;

  function nyttVers() {
    if (!KANDIDATER.length) return;
    let v;
    do { v = KANDIDATER[Math.floor(Math.random() * KANDIDATER.length)]; }
    while (KANDIDATER.length > 1 && v === dagensVers);
    dagensVers = v;
    const t = $('#dagens-tekst');
    const html = versHTML(v).trim();
    t.innerHTML = /^(<span[^>]*>)?[«“]/.test(html) ? html : Q[0] + html + Q[1];
    $('#dagens-ref').textContent = `${v.bok.navn} ${v.kap.nr}:${v.nr}`;
  }

  // Store skjermer: verset står til venstre og den lukkede boka til høyre,
  // samlet midt på skjermen. Ellers ligger verset som et kort over omslaget.
  function hjemGeom() {
    const W = scene.clientWidth;
    if (!SPREAD() || W < 900) return null;
    const gap = Math.max(48, Math.round(W * 0.05));
    const marg = Math.max(24, Math.round(W * 0.04));
    let cw = Math.min(560, Math.round(W * 0.38));
    if (cw + gap + PW > W - 2 * marg) cw = W - 2 * marg - gap - PW;
    if (cw < 300) return null;
    const venstre = Math.round((W - (cw + gap + PW)) / 2);
    return { cw, venstre, shift: venstre + cw + gap - W / 2 };
  }

  function plasserDagens() {
    const W = scene.clientWidth;
    const H = scene.clientHeight;
    HJEM = hjemGeom();
    dagens.classList.toggle('ved-siden', !!HJEM);
    dagens.classList.toggle('over', !HJEM);
    if (HJEM) {
      dagens.style.width = HJEM.cw + 'px';
      dagens.style.left = HJEM.venstre + 'px';
      dagens.style.bottom = '';
    } else {
      const w = Math.min(PW - 28, 440);
      dagens.style.width = w + 'px';
      dagens.style.left = ((W - w) / 2) + 'px';
      dagens.style.bottom = Math.max(8, (H - PH) / 2 + PH * 0.06) + 'px';
    }
  }

  $('#dagens-ny').addEventListener('click', nyttVers);
  const lesDagens = () => {
    if (!dagensVers) return;
    gotoAnchor(dagensVers.id, { highlight: true });
    history.replaceState(null, '', '#' + dagensVers.id);
  };
  $('#dagens-les').addEventListener('click', lesDagens);
  $('#dagens-ref').addEventListener('click', lesDagens);

  /* =============================================================
     8c. Personene i skriften
     ============================================================= */
  const personerEl = $('#personer');
  const personerKnapp = $('#knapp-personer');
  const personerInnhold = $('#personer-innhold');

  const PERS = (window.PERSONER || []).map(p => {
    const sier = [];
    (p.sier || []).forEach(s => {
      const m = s.match(/^(.+)-(\d+)-(\d+)(?::(\d+))?$/);
      if (!m) return;
      const til = m[4] ? +m[4] : +m[3];
      for (let n = +m[3]; n <= til; n++) {
        const v = VBYID.get(`${m[1]}-${m[2]}-${n}`);
        if (v && !sier.includes(v)) sier.push(v);
      }
    });
    const sierSet = new Set(sier);
    let nevnt = [];
    let antallNevnt = 0;
    if (p.nevnt) {
      const re = new RegExp(p.nevnt);
      const alle = VERSES.filter(v => re.test(v.plain));
      antallNevnt = alle.length;
      nevnt = alle.filter(v => !sierSet.has(v));
    } else {
      const re = new RegExp(p.navn);
      antallNevnt = VERSES.filter(v => re.test(v.plain)).length;
    }
    return Object.assign({}, p, { sierV: sier, nevntV: nevnt, antallNevnt });
  });

  const initial = n => esc(n.trim()[0] || '?');

  function visPersonListe() {
    personerInnhold.innerHTML =
      `<p class="pers-intro">${L('Trykk på en person for å se hva de sier og hvor de er nevnt i skriften.', 'Tap a person to see what they say and where they are mentioned in the scripture.')}</p>
       <div class="pers-liste">${PERS.map(p => {
        const tall = [];
        if (p.sierV.length) tall.push(`${p.sierV.length} ${p.sierV.length === 1 ? L('replikk', 'line') : L('replikker', 'lines')}`);
        if (p.antallNevnt) tall.push(L(`nevnt i ${p.antallNevnt} vers`, `mentioned in ${p.antallNevnt} ${p.antallNevnt === 1 ? 'verse' : 'verses'}`));
        return `<button class="pers-kort" type="button" data-person="${esc(p.id)}">
          <span class="pers-init">${initial(p.navn)}</span>
          <span class="pers-tekst"><b>${esc(p.navn)}</b><small>${esc(p.tittel)}</small><em>${tall.join(' · ')}</em></span>
        </button>`;
      }).join('')}</div>`;
    personerInnhold.parentElement.scrollTop = 0;
  }

  function visPerson(id) {
    const p = PERS.find(x => x.id === id);
    if (!p) return;
    const linje = v => `<button class="pers-vers" type="button" data-gaa="${v.id}">
        <span class="pv-tekst">${versHTML(v)}</span><span class="pv-ref">${esc(v.ref)}</span></button>`;
    let h = `<button class="pers-tilbake" type="button" data-tilbake>‹ ${L('Alle personer', 'All people')}</button>
      <div class="pers-hode"><span class="pers-init stor">${initial(p.navn)}</span>
        <div><h3>${esc(p.navn)}</h3><div class="pers-tittel">${esc(p.tittel)}</div></div></div>
      <p class="pers-om">${esc(p.om)}</p>`;
    if (p.sierV.length) {
      h += `<h4>${L('Ord fra', 'Words of')} ${esc(p.navn)}<span>${p.sierV.length}</span></h4>${p.sierV.map(linje).join('')}`;
    }
    if (p.nevnt) {
      if (p.nevntV.length) h += `<h4>${L('Nevnt i skriften', 'Mentioned in the scripture')}<span>${p.nevntV.length}</span></h4>${p.nevntV.map(linje).join('')}`;
    } else {
      h += `<p class="pers-om"><i>${L(`${esc(p.navn)} er nevnt i ${p.antallNevnt} av skriftens ${VERSES.length} vers, for ${esc(p.navn)} er alt og ingenting.`, `${esc(p.navn)} is mentioned in ${p.antallNevnt} of the scripture's ${VERSES.length} verses, for ${esc(p.navn)} is everything and nothing.`)}</i></p>`;
    }
    personerInnhold.innerHTML = h;
    personerInnhold.parentElement.scrollTop = 0;
  }

  function apnePersoner(apen) {
    personerEl.classList.toggle('apen', apen);
    personerEl.setAttribute('aria-hidden', String(!apen));
    personerKnapp.setAttribute('aria-expanded', String(apen));
    if (apen) setTimeout(() => $('#personer-lukk').focus(), 50);
  }
  personerKnapp.addEventListener('click', () => {
    apneSkuff(false);
    apnePersoner(!personerEl.classList.contains('apen'));
  });
  $('#personer-lukk').addEventListener('click', () => apnePersoner(false));
  personerEl.addEventListener('click', e => {
    if (e.target === personerEl) { apnePersoner(false); return; }
    if (e.target.closest('[data-tilbake]')) { visPersonListe(); return; }
    const kort = e.target.closest('[data-person]');
    if (kort) { visPerson(kort.dataset.person); return; }
    const g = e.target.closest('[data-gaa]');
    if (g) {
      apnePersoner(false);
      setTimeout(() => {
        gotoAnchor(g.dataset.gaa, { highlight: true });
        history.replaceState(null, '', '#' + g.dataset.gaa);
      }, 180);
    }
  });

  $('#merke').addEventListener('click', () => go(0));
  $('#forrige').addEventListener('click', prev);
  $('#neste').addEventListener('click', next);
  glider.addEventListener('input', () => go(+glider.value, { fast: true }));
  fortsettKnapp.addEventListener('click', () => {
    const a = fortsettKnapp.dataset.anker;
    fortsettKnapp.hidden = true;
    if (a) gotoAnchor(a, { highlight: true });
  });

  document.addEventListener('keydown', e => {
    if (versMeny && e.key === 'Escape') { lukkVersMeny(); return; }
    if (e.target.closest('input, textarea')) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') { apneSkuff(false); apnePersoner(false); return; }
    if (skuff.classList.contains('apen') || personerEl.classList.contains('apen')) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': next(); e.preventDefault(); break;
      case 'ArrowLeft': case 'PageUp': prev(); e.preventDefault(); break;
      case 'Home': go(0); e.preventDefault(); break;
      case 'End': go(MAXK); e.preventDefault(); break;
      case '/': sok.focus(); e.preventDefault(); break;
    }
  });

  /* --- klikk inne i boka (lenker og versnummer) --- */
  bokEl.addEventListener('click', e => {
    const nr = e.target.closest('.vers-nr, .kap-nr');
    if (nr) {
      if (versMeny && versMeny.dataset.id === nr.dataset.id) lukkVersMeny();
      else apneVersMeny(nr);
      return;
    }
    const g = e.target.closest('[data-gaa]');
    if (g) {
      gotoAnchor(g.dataset.gaa, { highlight: VBYID.has(g.dataset.gaa) });
      if (VBYID.has(g.dataset.gaa) || KBYID.has(g.dataset.gaa)) history.replaceState(null, '', '#' + g.dataset.gaa);
    }
  });

  /* --- dra og trykk for å bla --- */
  let drag = null;
  bokEl.addEventListener('pointerdown', e => {
    if (e.button !== 0 || !LEAVES.length) return;
    if (e.target.closest('[data-gaa], .vers-nr, .kap-nr')) return;
    const r = bokEl.getBoundingClientRect();
    const x = e.clientX - r.left;
    const spread = SPREAD();
    let dir;
    if (spread) dir = x > PW ? 1 : -1;
    else dir = x > PW / 2 ? 1 : -1;
    const idx = dir > 0 ? K : K - 1;
    const ok = dir > 0 ? K < MAXK : K > 0;
    drag = { dir, idx, ok, x0: e.clientX, y0: e.clientY, xRel: x, started: false, id: e.pointerId, t: performance.now(), lastX: e.clientX, lastT: performance.now(), vx: 0 };
  });

  bokEl.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x0;
    const dy = e.clientY - drag.y0;
    if (!drag.started) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      if (!drag.ok || (drag.dir > 0 && dx > 0) || (drag.dir < 0 && dx < 0)) return;
      drag.started = true;
      try { bokEl.setPointerCapture(e.pointerId); } catch (err) { /* ignorer */ }
      const L = LEAVES[drag.idx];
      stopAnim(L);
      L.flying = true;
      updateVis();
    }
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastT);
    drag.vx = 0.7 * drag.vx + 0.3 * ((e.clientX - drag.lastX) / dt);
    drag.lastX = e.clientX;
    drag.lastT = now;

    const L = LEAVES[drag.idx];
    const spread = SPREAD();
    let a;
    if (spread) {
      const xp = drag.xRel + dx;
      if (drag.dir > 0) {
        const r = clamp((xp - PW) / Math.max(20, drag.xRel - PW), -1, 1);
        a = -Math.acos(r) * 180 / Math.PI;
      } else {
        const r = clamp((PW - xp) / Math.max(20, PW - drag.xRel), -1, 1);
        a = -180 + Math.acos(r) * 180 / Math.PI;
      }
    } else {
      a = drag.dir > 0 ? -clamp(-dx / (PW * 0.9), 0, 1) * 180 : -180 + clamp(dx / (PW * 0.9), 0, 1) * 180;
    }
    setAngle(L, a);
  });

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (!d.started) {
      if (e.type !== 'pointerup') return;
      // et trykk: bla hvis man trykket ytterst på en side
      if (Math.abs(e.clientX - d.x0) > 8 || Math.abs(e.clientY - d.y0) > 8) return;
      const spread = SPREAD();
      const x = d.xRel;
      if (spread) {
        if (K === 0 || K === MAXK) { K === 0 ? next() : prev(); return; }
        if (x > PW * 1.72) next();
        else if (x < PW * 0.28) prev();
      } else {
        if (x > PW * 0.62) next();
        else if (x < PW * 0.38) prev();
      }
      return;
    }
    const L = LEAVES[d.idx];
    const fling = d.dir > 0 ? d.vx < -0.45 : d.vx > 0.45;
    const back = d.dir > 0 ? d.vx > 0.45 : d.vx < -0.45;
    let complete = d.dir > 0 ? L.a < -90 : L.a > -90;
    if (fling) complete = true;
    if (back) complete = false;
    L.flying = false;
    if (complete) {
      const dur = Math.max(250, 600 * (d.dir > 0 ? (180 + L.a) / 180 : -L.a / 180));
      K += d.dir;
      animate(L, d.dir > 0 ? -180 : 0, dur, 0);
      afterMove();
    } else {
      const dur = Math.max(200, 500 * (d.dir > 0 ? -L.a / 180 : (180 + L.a) / 180));
      animate(L, d.dir > 0 ? 0 : -180, dur, 0);
    }
    updateVis();
  }
  bokEl.addEventListener('pointerup', endDrag);
  bokEl.addEventListener('pointercancel', endDrag);

  /* =============================================================
     8. Oppsett og størrelse
     ============================================================= */
  function layout(force) {
    const W = scene.clientWidth;
    const H = scene.clientHeight;
    if (!W || !H) return;
    const R = 0.69; // bredde / høyde for en side
    const mode = (W >= 820 && W / H > 1.12) ? 'oppslag' : 'enkel';
    let pw = mode === 'oppslag'
      ? Math.min((W - 70) / 2, (H - 26) * R)
      : Math.min(W - 30, (H - 18) * R);
    pw = Math.max(230, Math.floor(pw));
    if (!force && mode === MODE && Math.abs(pw - PW) < 3) return;

    const anchor = PAGES.length ? currentAnchor() : null;
    MODE = mode;
    PW = pw;
    PH = Math.floor(pw / R);
    FS = pw * (mode === 'oppslag' ? 0.0375 : 0.044);

    const spread = SPREAD();
    ramme.classList.add('uten-overgang');
    ramme.style.width = (spread ? 2 * PW : PW) + 'px';
    ramme.style.height = PH + 'px';
    bokEl.style.fontSize = FS + 'px';
    baand.style.left = (PW + PW * 0.18) + 'px';
    baand.style.top = (PH - 12) + 'px';
    baand.style.width = Math.max(10, Math.round(PW * 0.03)) + 'px';
    // båndet skal henge litt under boka, men ikke ned i bunnlinjen
    baand.style.height = Math.round(clamp((H - PH) / 2 + 12, 18, PW * 0.15)) + 'px';
    sok.placeholder = innerWidth <= 640 ? L('Søk', 'Search') : L('Søk, f.eks. Dom 16:8', 'Search, e.g. Dom 16:8');

    ANIM.clear();
    plasserDagens();
    PAGES = paginate();
    build();
    maal.innerHTML = '';

    const k = anchor && anchor in PAGEOF ? clamp(kForPage(PAGEOF[anchor]), 0, MAXK) : 0;
    K = k;
    LEAVES.forEach(L => setAngle(L, L.i < k ? -180 : 0));
    afterMove();
    updateVis();
    void ramme.offsetWidth;
    ramme.classList.remove('uten-overgang');
  }

  let rTimer = 0;
  const onResize = () => { clearTimeout(rTimer); rTimer = setTimeout(() => layout(false), 180); };

  function fraHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return false;
    if (id in PAGEOF) {
      gotoAnchor(id, { highlight: VBYID.has(id) });
      return true;
    }
    const r = parseRef(id.replace(/-/g, ' '));
    if (r) { gotoAnchor(r.id, { highlight: !!r.vers }); return true; }
    return false;
  }

  /* --- språkknappen: bytt mellom norsk og engelsk på samme sted i boka --- */
  const sprakKnapp = $('#knapp-sprak');
  if (sprakKnapp) sprakKnapp.addEventListener('click', () => {
    const a = K > 0 ? currentAnchor() : null;
    sprakKnapp.href = sprakKnapp.getAttribute('href').split('#')[0] + (a ? '#' + a : '');
  });

  /* --- oppstart --- */
  async function start() {
    byggSkuff();
    visPersonListe();
    nyttVers();
    const vent = ms => new Promise(r => setTimeout(r, ms));
    if (document.fonts && document.fonts.load) {
      await Promise.race([
        Promise.all([
          document.fonts.load('400 16px "Instrument Sans"'),
          document.fonts.load('600 16px "Instrument Sans"'),
          document.fonts.load('italic 400 16px "Instrument Sans"'),
          document.fonts.load('600 16px "Cormorant Garamond"'),
          document.fonts.load('italic 500 16px "Cormorant Garamond"'),
          document.fonts.load('italic 600 16px "Cormorant Garamond"')
        ]).catch(() => null),
        vent(3000)
      ]);
    }
    layout(true);
    if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(scene);
    else addEventListener('resize', onResize);
    if (document.fonts) document.fonts.addEventListener('loadingdone', () => layout(true));

    if (location.hash) setTimeout(fraHash, 450);
    else {
      let lagret = null;
      try { lagret = localStorage.getItem('peisen.bokmerke'); } catch (e) { /* ignorer */ }
      const v = lagret && VBYID.get(lagret);
      if (v) {
        fortsettKnapp.textContent = `🔖 ${L('Fortsett ved', 'Continue at')} ${v.ref}`;
        fortsettKnapp.dataset.anker = v.id;
        fortsettKnapp.hidden = false;
      }
    }
    addEventListener('hashchange', fraHash);
  }

  start();
})();

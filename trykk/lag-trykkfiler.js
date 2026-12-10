/*
 * PEISEN – TRYKKFILER
 * ---------------------------------------------------------------
 * Lager PDF-ene som trykkeriet trenger for en innbundet bok i A5:
 *
 *   innmat  – sidene i boka (148 × 210 mm), hentet fra ../js/skriften.js
 *   omslag  – ett ark med bakside, rygg og forside, i målene trykkeriet oppgir
 *
 * Bruk (fra mappa trykk/):
 *   npm install
 *   node lag-trykkfiler.js                 lager alt med standardmålene under
 *   node lag-trykkfiler.js --rygg=9        rygg på 9 mm (står i trykkeriets mal)
 *   node lag-trykkfiler.js --hjelp         viser alle valg
 *
 * Krever Playwright med Chromium (require('playwright') må virke).
 * Teksten i boka endres i ../js/skriften.js, ikke her.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const { chromium } = require('playwright');
const { hyphenateSync } = require('hyphen/nb');

const HER = __dirname;
const ROT = path.join(HER, '..');

/* ---------------- valg ----------------
 * Standardmålene følger Lulus «Book Creation Guide» for innbundet bok (Hardcover Casewrap):
 * innmaten leveres i nøyaktig A5 (Lulu legger selv på 3,175 mm utfall når ingenting går ut i kanten),
 * og ryggen er 6 mm for 24–84 sider. Omslaget lages etter Lulus casewrap-modell: pappen er 6,35 mm
 * bredere og 12,7 mm høyere enn sidene, og omslaget brettes 15,875 mm rundt pappen.
 * Lulu (og andre trykkerier) lager en mal med de nøyaktige målene når innmaten er lastet opp.
 * Står det andre mål der, lag omslaget på nytt med --omslag=BREDDExHØYDE og --rygg=MM.
 */
const STANDARD = {
  bredde: 148,          // mm, bokas format (A5)
  hoyde: 210,
  utfall: 0,            // mm utfallende rundt innmaten. 0 = nøyaktig A5 (det Lulu vil ha)
  rygg: null,           // mm. Tomt = Lulus tabell for innbundet bok, ut fra sidetallet
  omslag: null,         // "BREDDExHØYDE" i mm, hele omslaget fra trykkeriets mal. Tomt = regnes ut
  inntrekk: 15.875,     // mm omslag som brettes rundt pappen (inkludert utfall)
  pappbredde: 6.35,     // mm pappen er bredere enn sidene
  papphoyde: 12.7,      // mm pappen er høyere enn sidene
  ut: path.join(HER, 'ut'),
};

function lesValg() {
  const v = { ...STANDARD };
  for (const a of process.argv.slice(2)) {
    if (a === '--hjelp' || a === '-h') {
      console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 17).join('\n'));
      console.log('\nValg (mm):', Object.keys(STANDARD).filter(k => k !== 'ut').map(k => `--${k}=${STANDARD[k] ?? 'auto'}`).join(' '));
      process.exit(0);
    }
    const m = a.match(/^--([a-zæøå]+)=(.+)$/);
    if (!m || !(m[1] in STANDARD)) { console.error('Ukjent valg:', a, '(prøv --hjelp)'); process.exit(1); }
    if (m[1] === 'ut') v.ut = path.resolve(m[2]);
    else if (m[1] === 'omslag') {
      const d = m[2].replace(/,/g, '.').match(/^([\d.]+)\s*[x×]\s*([\d.]+)$/i);
      if (!d) { console.error('Skriv omslaget som BREDDExHØYDE i mm, for eksempel --omslag=346.5x254.5'); process.exit(1); }
      v.omslag = [Number(d[1]), Number(d[2])];
    } else v[m[1]] = Number(m[2].replace(',', '.'));
  }
  return v;
}

/* ---------------- skriften ---------------- */
function lesSkript(fil, navn) {
  const window = {};
  new Function('window', fs.readFileSync(path.join(ROT, 'js', fil), 'utf8'))(window);
  return window[navn];
}
const S = lesSkript('skriften.js', 'SKRIFTEN');
const PERSONER = lesSkript('personer.js', 'PERSONER');
const BOKER = S.testamenter.flatMap(t => t.boker);
const KORT = Object.fromEntries(BOKER.map(b => [b.id, b.kort]));

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const del = s => hyphenateSync(s.replace(/\uFE0F/g, ''), { minWordLength: 6 });   // orddeling; FE0F (ber om farge-emoji) fjernes
const tekst = s => esc(del(s));
function vers(s) {
  return tekst(s)
    .replace(/\{\{([\s\S]+?)\}\}/g, '<span class="rod">$1</span>')
    .replace(/__/g, '<span class="linje"></span>');
}
// "dom-6-2:10" -> "Dom 6:2–10"
function ref(id) {
  const m = id.match(/^(.+?)-(\d+)-(\d+)(?::(\d+))?$/);
  if (!m) return id;
  return `${KORT[m[1]] || m[1]} ${m[2]}:${m[3]}${m[4] ? '–' + m[4] : ''}`;
}

/* ---------------- fonter ----------------
 * Faste (ikke variable) TTF-filer fra Google Fonts, alle med fri lisens (SIL OFL).
 * Variable fonter havner som «Type 3» i PDF-en, og det godtar ikke alle trykkerier.
 */
const FONTER = {
  'EB Garamond': ['0,400', '0,500', '0,600', '1,400', '1,500'],
  'Cormorant Garamond': ['0,600', '0,700', '1,500', '1,600'],
  'Instrument Sans': ['0,400', '0,500', '0,600'],
  'Noto Emoji': ['0,400'],   // svart-hvitt emoji (💀 👑 …), så de ikke blir en fargefont i PDF-en
};
const FONTDIR = path.join(HER, 'fonter');
const fontFil = (familie, stil, vekt) => `${familie.replace(/ /g, '')}-${stil}-${vekt}.ttf`;

function hent(url, { tekst = false, ua = 'Mozilla/4.0' } = {}) {
  return new Promise((ok, feil) => {
    https.get(url, { headers: { 'User-Agent': ua } }, r => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) return hent(r.headers.location, { tekst, ua }).then(ok, feil);
      if (r.statusCode !== 200) return feil(new Error(`${url}: ${r.statusCode}`));
      const biter = []; r.on('data', b => biter.push(b)); r.on('end', () => ok(tekst ? Buffer.concat(biter).toString('utf8') : Buffer.concat(biter)));
    }).on('error', feil);
  });
}
async function sikreFonter() {
  fs.mkdirSync(FONTDIR, { recursive: true });
  const mangler = Object.entries(FONTER).some(([f, v]) => v.some(s => {
    const [i, w] = s.split(','); return !fs.existsSync(path.join(FONTDIR, fontFil(f, i === '1' ? 'italic' : 'normal', w)));
  }));
  if (!mangler) return;
  console.log('Henter fonter fra Google Fonts …');
  const q = Object.entries(FONTER).map(([f, v]) => `family=${f.replace(/ /g, '+')}:ital,wght@${v.join(';')}`).join('&');
  // en gammel nettleser-signatur gir lenker til vanlige TTF-filer i stedet for WOFF2
  const css = await hent(`https://fonts.googleapis.com/css2?${q}`, { tekst: true });
  for (const blokk of css.split('@font-face').slice(1)) {
    const familie = blokk.match(/font-family:\s*'([^']+)'/)[1];
    const stil = blokk.match(/font-style:\s*(\w+)/)[1];
    const vekt = blokk.match(/font-weight:\s*(\d+)/)[1];
    const url = blokk.match(/url\(([^)]+)\)/)[1];
    fs.writeFileSync(path.join(FONTDIR, fontFil(familie, stil, vekt)), await hent(url));
  }
}
const fontCss = () => Object.entries(FONTER).flatMap(([familie, varianter]) => varianter.map(s => {
  const [i, vekt] = s.split(','); const stil = i === '1' ? 'italic' : 'normal';
  return `@font-face { font-family: '${familie}'; src: url('file://${path.join(FONTDIR, fontFil(familie, stil, vekt))}'); font-weight: ${vekt}; font-style: ${stil}; }`;
})).join('\n');

/* ---------------- emblemet fra nettsiden ---------------- */
function emblem(farge, cls = '') {
  const id = 'g' + Math.random().toString(36).slice(2, 8);
  const fyll = farge === 'gull' ? `url(#${id})` : farge;
  return `<svg class="emblem ${cls}" viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f6e4a6"/><stop offset=".45" stop-color="#dcb862"/>
      <stop offset=".7" stop-color="#b88a3a"/><stop offset="1" stop-color="#eccf86"/></linearGradient></defs>
    <g fill="none" stroke="${fyll}" stroke-width="2.4" stroke-linejoin="round">
      <rect x="8" y="14" width="84" height="9" rx="1.5"/><path d="M14 23 V90 M86 23 V90"/>
      <path d="M26 90 V55 Q26 34 50 34 Q74 34 74 55 V90"/><path d="M6 92 H94"/></g>
    <path fill="${fyll}" d="M50 86 C38 84 33 74 37 64 C39 59 43 56 43 50 C48 54 49 59 48 63 C52 58 53 50 51 42 C60 48 66 58 64 70 C63 79 57 85 50 86 Z"/>
  </svg>`;
}

// «Det Gamle og Det Nye Testamente med Flammens Lov», som på nettsiden
function omslagTekst() {
  const deler = S.testamenter.filter(t => t.boker.length);
  const test = deler.filter(t => / Testamente$/.test(t.navn)).map(t => t.navn.replace(/ Testamente$/, ''));
  const andre = deler.filter(t => !/ Testamente$/.test(t.navn)).flatMap(t => t.boker.map(b => b.navn));
  let s = test.length ? test.join(' og ') + ' Testamente' : '';
  if (andre.length) s += (s ? ' med ' : '') + andre.join(' og ');
  return s;
}

/* =================================================================
   INNMATEN
   ================================================================= */
function innmatHtml(v, farge) {
  const F = farge; // true = røde bokstaver og rødt i trykket, false = bare svart
  const rod = F ? '#9b2a17' : '#000';
  const ord = s => esc(s);

  let h = '';
  // s. 1: ex libris
  h += `<section class="forside midt" id="exlibris">
    <div class="exlibris"><div class="el-topp">Denne skrift tilhører</div><div class="el-linje"></div>
    <div class="el-sub">en trofast tjener av Peisen</div></div></section>`;
  // s. 3: tittelblad
  h += `<section class="forside midt tittelblad">
    <div class="ts-liten">Den Hellige Skrift</div><div class="ts-strek"></div>
    <div class="ts-stor">Peisen</div><div class="ts-kursiv">som inneholder</div>
    ${S.testamenter.filter(t => t.boker.length).map(t => `<div class="ts-mellom">${ord(t.navn)}</div><div class="ts-boker">${t.boker.map(b => ord(b.navn)).join(' · ')}</div>`).join('<div class="ts-kursiv">og</div>')}
    ${emblem(F ? 'gull' : '#000', 'ts-emblem')}
    <div class="ts-fot">«Did you pray today?»</div></section>`;
  // s. 4: kolofon
  const mnd = new Date().toLocaleDateString('nb-NO', { month: 'long', year: 'numeric' });
  h += `<section class="forside kolofon">
    <p><em>Peisen – Den Hellige Skrift</em></p>
    <p>Trykt utgave, ${esc(mnd)}.</p>
    <p>Det Gamle Testamente ble nedtegnet av Peisens første disipler i VG1, Det Nye Testamente i VG3.</p>
    <p>Versene er nummerert som på nettsiden, så Krøn 3:5 i denne boka er Krøn 3:5 på peisen.online.</p>
    <p>${F ? 'Ord sagt av den utvalgte disippel står med <span class="rod">røde bokstaver</span>.' : 'Ord sagt av den utvalgte disippel står i <span class="rod">kursiv</span>.'}</p>
    <p class="kol-sats">Satt med EB Garamond og Cormorant Garamond.</p></section>`;
  // s. 5: motto
  h += `<section class="forside midt motto">${emblem(F ? 'gull' : '#000', 'liten')}
    <blockquote>«Strikket hører hjemme i Peisen.»</blockquote><cite>Krøn 1:5</cite></section>`;
  // s. 7: innhold
  h += `<section class="forside innhold"><h2 class="ih-tittel">Innhold</h2>
    ${S.testamenter.filter(t => t.boker.length).map(t => `<div class="ih-test"><a href="#t-${t.id}">${ord(t.navn)}</a></div>
      ${t.boker.map(b => `<div class="ih-bok"><a href="#b-${b.id}"><span class="ih-navn">${ord(b.navn)}</span><span class="ih-kort">${ord(b.kort)}</span></a></div>`).join('')}`).join('')}
    <div class="ih-test"><a href="#personer">Personene i Skriften</a></div></section>`;

  // skriften
  S.testamenter.filter(t => t.boker.length).forEach(t => {
    h += `<section class="forside midt testament" id="t-${t.id}">
      <div class="tst-liten">Her begynner</div><div class="tst-navn">${ord(t.navn)}</div>
      ${t.undertittel ? `<div class="tst-sub">${ord(t.undertittel)}</div>` : ''}${emblem(F ? 'gull' : '#000', 'liten')}</section>`;
    t.boker.forEach((b, bi) => {
      h += `<section class="bok${bi === 0 ? ' forst' : ''}" id="b-${b.id}">
        <header class="bokhode"><h2 class="boknavn">${ord(b.navn)}</h2>
        ${b.undertittel ? `<div class="boksub">${tekst(b.undertittel)}</div>` : ''}<div class="bokstrek"></div></header>`;
      b.kapitler.forEach((k, ki) => {
        h += `<h3 class="kap"><span class="kap-nr">Kapittel ${ki + 1}</span><span class="kap-tittel">${tekst(k.tittel)}</span></h3>`;
        let n = 0, forste = true;
        for (const el of k.innhold) {
          if (Array.isArray(el)) {
            h += `<p${forste ? ' class="forste"' : ''}>` + el.map(s => `<span class="v"><sup class="vn">${++n}</sup>${vers(s)}</span>`).join(' ') + '</p>';
            forste = false;
          } else if (el && el.overskrift) {
            h += `<h4 class="mellom">${tekst(el.overskrift)}</h4>`; forste = true;
          }
        }
      });
      h += `</section>`;
    });
  });

  // personene
  h += `<section class="personer" id="personer"><header class="bokhode"><h2 class="boknavn">Personene i Skriften</h2>
    <div class="boksub">Hvem de er, og hvor de taler</div><div class="bokstrek"></div></header>
    ${PERSONER.map(p => `<div class="person"><div class="p-navn">${ord(p.navn)}</div><div class="p-tittel">${ord(p.tittel)}</div>
      <p>${tekst(p.om)}</p>${p.sier && p.sier.length ? `<div class="p-sier"><span>Taler i</span> ${p.sier.map(ref).map(esc).join(', ')}</div>` : ''}</div>`).join('')}
    </section>`;
  // siste side
  h += `<section class="forside midt slutt">${emblem(F ? 'gull' : '#000', 'liten')}<div class="slutt-tekst">Peisen er svaret.</div><cite>Lov 8:10</cite></section>`;

  const css = `${fontCss()}
  @page {
    size: ${v.bredde}mm ${v.hoyde}mm;
    ${v.utfall ? `bleed: ${v.utfall}mm;` : ''}
    margin: 16mm 15mm 19mm 19mm;
    @top-center { content: string(bok, first-except); font-family: 'EB Garamond', 'Noto Emoji'; font-size: 7.5pt; letter-spacing: .18em; text-transform: uppercase; color: #333; vertical-align: bottom; padding-bottom: 5mm; }
    @bottom-center { content: counter(page); font-family: 'EB Garamond', 'Noto Emoji'; font-size: 9pt; font-variant-numeric: oldstyle-nums; color: #222; vertical-align: top; padding-top: 6mm; }
  }
  @page :left  { margin-left: 15mm; margin-right: 19mm; }
  @page :right { margin-left: 19mm; margin-right: 15mm; }
  @page :blank { @top-center { content: none; } @bottom-center { content: none; } }
  @page forside { @top-center { content: none; } @bottom-center { content: none; } }

  html { font-family: 'EB Garamond', 'Noto Emoji', serif; font-size: 10.6pt; line-height: 13.9pt; color: #000;
         font-variant-numeric: oldstyle-nums; font-kerning: normal; font-feature-settings: "liga", "kern"; }
  body { margin: 0; }
  p { margin: 0; text-align: justify; hyphens: manual; orphans: 2; widows: 2; }
  p + p { text-indent: 1.1em; }
  em { font-style: italic; }
  .rod { color: ${rod}; ${F ? '' : 'font-style: italic;'} }
  .linje { display: inline-block; width: 3.2em; border-bottom: .5pt solid #000; transform: translateY(-.15em); }
  .vn { font-size: 6.2pt; line-height: 0; vertical-align: .55em; color: ${rod}; margin-right: .18em; font-variant-numeric: lining-nums; font-weight: 500; }
  .v:first-child .vn { margin-left: 0; }
  .emblem { display: block; margin: 0 auto; }

  section { break-before: page; }
  section.forside { page: forside; break-before: right; }
  section.kolofon { break-before: left; }
  section.bok.forst, section.personer { break-before: right; }
  .midt { height: 170mm; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }

  /* ex libris */
  .exlibris { border: .6pt solid #000; padding: 7mm 9mm 6mm; width: 78mm; }
  .el-topp { font-family: 'Instrument Sans', 'Noto Emoji'; font-weight: 600; font-size: 6.5pt; letter-spacing: .28em; text-transform: uppercase; color: ${rod}; }
  .el-linje { border-bottom: .5pt solid #555; height: 11mm; }
  .el-sub { font-style: italic; font-size: 10pt; margin-top: 3mm; color: #333; }

  /* tittelblad */
  .ts-liten, .tst-liten { font-family: 'Instrument Sans', 'Noto Emoji'; font-weight: 500; font-size: 6.8pt; letter-spacing: .38em; margin-right: -.38em; text-transform: uppercase; color: #444; }
  .ts-strek { width: 11mm; margin: 4mm auto 3mm; border-top: .7pt solid ${rod}; }
  .ts-stor { font-family: 'Cormorant Garamond', 'Noto Emoji'; font-weight: 600; font-style: italic; font-size: 50pt; line-height: 1; margin-bottom: 4mm; }
  .ts-kursiv { font-style: italic; color: #444; margin: 2.5mm 0; }
  .ts-mellom { font-family: 'Cormorant Garamond', 'Noto Emoji'; font-weight: 600; font-size: 14pt; letter-spacing: .02em; }
  .ts-boker { font-size: 9.5pt; color: #333; margin-top: 1mm; max-width: 95mm; }
  .ts-emblem { width: 17mm; margin-top: 9mm; }
  .ts-fot { font-style: italic; color: #444; margin-top: 6mm; font-size: 10pt; }
  .emblem.liten { width: 13mm; }

  /* kolofon */
  .kolofon { display: flex; flex-direction: column; justify-content: flex-end; height: 170mm; font-size: 8.5pt; line-height: 11.5pt; color: #222; }
  .kolofon p { text-align: left; text-indent: 0; margin-top: 2.2mm; }
  .kol-sats { color: #555; }

  /* motto og slutt */
  .motto blockquote, .slutt-tekst { font-family: 'Cormorant Garamond', 'Noto Emoji'; font-style: italic; font-weight: 500; font-size: 19pt; line-height: 1.2; margin: 8mm 0 3mm; }
  .motto cite, .slutt cite { font-style: normal; font-family: 'Instrument Sans', 'Noto Emoji'; font-size: 7pt; letter-spacing: .25em; text-transform: uppercase; color: #444; }

  /* innhold */
  .ih-tittel { font-family: 'Cormorant Garamond', 'Noto Emoji'; font-style: italic; font-weight: 600; font-size: 24pt; text-align: center; margin: 6mm 0 9mm; }
  .ih-test { margin: 6mm 0 2mm; font-family: 'Instrument Sans', 'Noto Emoji'; font-weight: 600; font-size: 7pt; letter-spacing: .24em; text-transform: uppercase; }
  .ih-test a::after { content: target-counter(attr(href), page); float: right; font-family: 'EB Garamond', 'Noto Emoji'; font-weight: 400; font-size: 10.6pt; letter-spacing: 0; }
  .ih-bok a { display: flex; align-items: baseline; padding: .7mm 0; }
  .ih-navn { flex: none; }
  .ih-kort { flex: none; color: #666; font-style: italic; font-size: 9pt; margin-left: 2mm; }
  .ih-bok a::after { content: target-counter(attr(href), page); flex: 1; text-align: right; }
  a { color: inherit; text-decoration: none; }

  /* testamenter */
  .tst-navn { font-family: 'Cormorant Garamond', 'Noto Emoji'; font-weight: 600; font-style: italic; font-size: 30pt; line-height: 1.05; margin: 5mm 0 4mm; }
  .tst-sub { font-style: italic; color: #333; max-width: 90mm; margin-bottom: 9mm; }

  /* bøkene */
  .bokhode { text-align: center; margin: 4mm 0 7mm; }
  .boknavn { string-set: bok content(text); font-family: 'Cormorant Garamond', 'Noto Emoji'; font-weight: 600; font-style: italic; font-size: 25pt; line-height: 1.05; margin: 0 0 3mm; }
  .boksub { font-style: italic; font-size: 9.6pt; line-height: 12.5pt; color: #333; margin: 0 8mm; text-align: center; hyphens: manual; }
  .bokstrek { width: 11mm; margin: 5mm auto 0; border-top: .7pt solid ${rod}; }
  .kap { text-align: center; margin: 6.5mm 0 2.8mm; break-after: avoid; font-weight: normal; }
  .bokhode + .kap { margin-top: 0; }
  .kap-nr { display: block; font-family: 'Instrument Sans', 'Noto Emoji'; font-weight: 600; font-size: 6.4pt; letter-spacing: .3em; margin-right: -.3em; text-transform: uppercase; color: ${rod}; margin-bottom: 1.2mm; }
  .kap-tittel { display: block; font-style: italic; font-size: 11.6pt; line-height: 14pt; padding: 0 4mm; }
  .mellom { font-weight: normal; font-style: italic; text-align: center; font-size: 10.6pt; margin: 4mm 0 1.5mm; break-after: avoid; color: #222; }
  .kap + p, .mellom + p { text-indent: 0; }

  /* personene */
  .person { margin: 0 0 4.2mm; break-inside: avoid; }
  .p-navn { font-family: 'Cormorant Garamond', 'Noto Emoji'; font-weight: 700; font-size: 13pt; line-height: 1.1; }
  .p-tittel { font-style: italic; color: #333; font-size: 9.6pt; margin-bottom: .8mm; }
  .person p { font-size: 9.8pt; line-height: 12.8pt; }
  .p-sier { font-size: 8.4pt; line-height: 11pt; color: #333; margin-top: .8mm; }
  .p-sier span { font-family: 'Instrument Sans', 'Noto Emoji'; font-size: 6pt; letter-spacing: .2em; text-transform: uppercase; color: ${rod}; margin-right: .4em; }
  ${F ? '' : '/* svart-hvitt: grå småtekst blir prikkete i trykk, så alt blir helt svart */ * { color: #000 !important; border-color: #000 !important; }'}
  `;
  return `<!DOCTYPE html><html lang="nb"><head><meta charset="utf-8"><title>Peisen – innmat</title>
  <style>${css}</style>
  <script>window.PagedConfig = { auto: true, after: () => { window.__ferdig = true; } };</script>
  <script src="${'file://' + path.join(HER, 'node_modules/pagedjs/dist/paged.polyfill.js')}"></script>
  </head><body>${h}</body></html>`;
}

/* =================================================================
   OMSLAGET (bakside – rygg – forside på ett ark)
   ================================================================= */
// Hvor ting ligger på omslagsarket (mm fra øvre venstre hjørne), med bakside – rygg – forside.
function omslagMal(v, rygg) {
  const pappH = v.hoyde + v.papphoyde;
  let W, H, inntrekk, pappB;
  if (v.omslag) {
    // målene fra trykkeriets mal: alt som ikke er rygg, er delt likt på de to permene
    [W, H] = v.omslag;
    inntrekk = (H - pappH) / 2;
    pappB = (W - rygg) / 2 - inntrekk;
  } else {
    inntrekk = v.inntrekk;
    pappB = v.bredde + v.pappbredde;
    W = 2 * (inntrekk + pappB) + rygg;
    H = pappH + 2 * inntrekk;
  }
  const ryggX = W / 2 - rygg / 2;
  return { W, H, inntrekk, pappB, pappH, ryggX, baksideX: ryggX - pappB, forsideX: ryggX + rygg, toppY: inntrekk };
}

function omslagHtml(v, rygg) {
  const m = omslagMal(v, rygg);
  const gull = '#e6c77f';
  const ryggTekst = rygg >= 10;   // Lulu: ingen tekst på ryggen når boka har 80 sider eller færre
  // trygg sone: 16 mm innenfor kanten av pappen og ryggen (Lulu ber om 15,9 mm)
  const panel = (x, innhold, cls) => `<div class="panel ${cls}" style="left:${x}mm; top:${m.toppY}mm; width:${m.pappB}mm; height:${m.pappH}mm">${innhold}</div>`;
  const forside = `<div class="innhold-om">
      <div class="om-topp">Den Hellige Skrift</div>
      <div class="om-tittel">Peisen</div>
      ${emblem('gull', 'om-emblem')}
      <div class="om-bunn">${esc(omslagTekst())}</div></div>`;
  const bakside = `<div class="innhold-om bak">
      ${emblem('gull', 'bak-emblem')}
      <blockquote>«Lev fullt, angre ingenting<br>og lær av alt.<br>Nyt øyeblikket,<br>og følg flammen.»</blockquote>
      <cite>Flammens bekjennelse</cite>
      <div class="bak-bunn">peisen.online</div></div>`;
  const ryggen = `<div class="rygg" style="left:${m.ryggX}mm; top:0; width:${rygg}mm; height:${m.H}mm">
      ${ryggTekst ? `<div class="rygg-tekst">Peisen</div>` : ''}</div>`;
  // hjelpelinjer (bare i prøvefila): kanten av pappen (blå), ryggen (grønn) og trygg sone (rosa)
  const linje = (x, y, w, h, farge, stil = 'solid') => `<div class="hl" style="left:${x}mm; top:${y}mm; width:${w}mm; height:${h}mm; border:.3mm ${stil} ${farge}"></div>`;
  const hjelp = linje(m.baksideX, m.toppY, m.pappB, m.pappH, '#00d0ff') + linje(m.forsideX, m.toppY, m.pappB, m.pappH, '#00d0ff')
    + linje(m.ryggX, 0, rygg, m.H, '#3f3', 'dashed')
    + linje(m.baksideX + 16, m.toppY + 16, m.pappB - 32, m.pappH - 32, '#ff4fd8', 'dashed')
    + linje(m.forsideX + 16, m.toppY + 16, m.pappB - 32, m.pappH - 32, '#ff4fd8', 'dashed');

  const css = `${fontCss()}
  @page { size: ${m.W}mm ${m.H}mm; margin: 0; }
  html, body { margin: 0; padding: 0; }
  .ark { position: relative; width: ${m.W}mm; height: ${m.H}mm; overflow: hidden; background: #6f1c14;
    background-image:
      radial-gradient(ellipse at 72% 32%, rgba(255,255,255,.07), transparent 55%),
      repeating-linear-gradient(0deg, rgba(255,255,255,.035) 0 .25mm, transparent .25mm .75mm),
      repeating-linear-gradient(90deg, rgba(0,0,0,.06) 0 .25mm, transparent .25mm .75mm); }
  .panel { position: absolute; box-sizing: border-box; padding: 16mm; display: flex; }
  .innhold-om { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    padding: 8mm 0 4mm; color: ${gull}; text-align: center; position: relative; }
  .innhold-om.bak { justify-content: center; padding: 0; }
  .om-topp { font-family: 'Instrument Sans', 'Noto Emoji'; font-weight: 500; font-size: 7.8pt; letter-spacing: .42em; margin-right: -.42em; text-transform: uppercase; }
  .om-tittel { font-family: 'Cormorant Garamond', 'Noto Emoji'; font-style: italic; font-weight: 600; font-size: 72pt; line-height: 1; margin-top: -4mm; }
  .om-emblem { width: 30mm; }
  .bak-emblem { width: 15mm; margin-bottom: 10mm; }
  .om-bunn { font-family: 'Instrument Sans', 'Noto Emoji'; font-weight: 500; font-size: 6.8pt; line-height: 2; letter-spacing: .3em; margin-right: -.3em; text-transform: uppercase; max-width: 92mm; }
  blockquote { font-family: 'Cormorant Garamond', 'Noto Emoji'; font-style: italic; font-weight: 500; font-size: 16pt; line-height: 1.3; margin: 0 0 5mm; }
  cite { font-family: 'Instrument Sans', 'Noto Emoji'; font-style: normal; font-size: 6.4pt; letter-spacing: .3em; margin-right: -.3em; text-transform: uppercase; }
  .bak-bunn { position: absolute; bottom: 0; left: 0; right: 0; text-align: center; font-family: 'Instrument Sans', 'Noto Emoji'; font-size: 6.4pt; letter-spacing: .3em; text-transform: uppercase; opacity: .85; }
  .rygg { position: absolute; display: flex; align-items: center; justify-content: center; }
  .rygg-tekst { transform: rotate(90deg); white-space: nowrap; font-family: 'Cormorant Garamond', 'Noto Emoji'; font-style: italic; font-weight: 600;
    font-size: ${Math.min(16, rygg * 1.4).toFixed(1)}pt; color: ${gull}; letter-spacing: .04em; }
  .hl { position: absolute; box-sizing: border-box; }
  `;
  const doc = (indre, ekstraCss = '') => `<!DOCTYPE html><html lang="nb"><head><meta charset="utf-8"><style>${css}${ekstraCss}</style></head><body>${indre}</body></html>`;
  const ark = hjelpelinjer => `<div class="ark">${panel(m.baksideX, bakside, 'bak')}${ryggen}${panel(m.forsideX, forside, 'for')}${hjelpelinjer ? hjelp : ''}</div>`;
  return {
    mal: m,
    trykk: doc(ark(false)),
    prove: doc(ark(true)),
    // bare forsiden, til forhåndsvisning og deling
    forside: doc(`<div class="ark" style="width:${m.pappB + 1}mm;height:${m.pappH + 1}mm">${panel(0, forside, 'for').replace(`top:${m.toppY}mm`, 'top:0')}</div>`,
      `@page { size: ${m.pappB}mm ${m.pappH}mm; }`),
  };
}

// Lulus tabell for ryggen på innbundet bok (Hardcover Casewrap), i mm
function ryggBredde(v, sider) {
  if (v.rygg) return v.rygg;
  const tabell = [[84, 6], [140, 13], [168, 16], [194, 17], [222, 19], [250, 21], [278, 22], [306, 24], [334, 25], [360, 27], [388, 29], [416, 30], [444, 32]];
  for (const [maks, mm] of tabell) if (sider <= maks) return mm;
  throw new Error('Boka er for tykk for tabellen. Bruk --rygg=MM fra trykkeriets mal.');
}

/* =================================================================
   KJØRING
   ================================================================= */
async function pdfFraHtml(br, html, fil, { paged = false } = {}) {
  const tmp = path.join(HER, '.tmp-' + path.basename(fil, '.pdf') + '.html');
  fs.writeFileSync(tmp, html);
  const pg = await br.newPage();
  pg.on('pageerror', e => console.error('Feil i siden:', e.message));
  await pg.goto('file://' + tmp);
  if (paged) await pg.waitForFunction(() => window.__ferdig === true, null, { timeout: 180000 });
  await pg.evaluate(() => document.fonts.ready);
  const sider = paged ? await pg.evaluate(() => document.querySelectorAll('.pagedjs_page').length) : 1;
  await pg.pdf({ path: fil, preferCSSPageSize: true, printBackground: true });
  await pg.close();
  fs.unlinkSync(tmp);
  return sider;
}

// Fyller på med blanke sider bakerst til sidetallet er delelig med 4 (ark brettes i fire sider).
async function fyllTilFire(fil) {
  const { PDFDocument } = require('pdf-lib');
  const doc = await PDFDocument.load(fs.readFileSync(fil));
  const { width, height } = doc.getPage(0).getSize();
  while (doc.getPageCount() % 4) doc.addPage([width, height]);
  fs.writeFileSync(fil, await doc.save());
  return doc.getPageCount();
}

(async () => {
  const v = lesValg();
  await sikreFonter();
  fs.mkdirSync(v.ut, { recursive: true });
  const br = await chromium.launch();

  const sider = {};
  for (const [navn, farge] of [['svart-hvitt', false], ['farge', true]]) {
    const fil = path.join(v.ut, `peisen-innmat-${navn}.pdf`);
    await pdfFraHtml(br, innmatHtml(v, farge), fil, { paged: true });
    sider[navn] = await fyllTilFire(fil);
    console.log(`Innmat (${navn}): ${sider[navn]} sider -> ${path.relative(process.cwd(), fil)}`);
  }
  if (sider['svart-hvitt'] !== sider.farge) console.warn('OBS: svart-hvitt og farge har ulikt sidetall.');
  const antall = sider['svart-hvitt'];

  const rygg = ryggBredde(v, antall);
  const o = omslagHtml(v, rygg);
  await pdfFraHtml(br, o.trykk, path.join(v.ut, 'peisen-omslag.pdf'));
  await pdfFraHtml(br, o.prove, path.join(v.ut, 'peisen-omslag-med-hjelpelinjer.pdf'));
  await pdfFraHtml(br, o.forside, path.join(v.ut, 'peisen-forside.pdf'));
  await br.close();

  const r = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
  const info = {
    innmat: { sider: antall, sidestørrelse: `${r(v.bredde + 2 * v.utfall)} × ${r(v.hoyde + 2 * v.utfall)} mm`, utfall: `${r(v.utfall)} mm` },
    omslag: { størrelse: `${r(o.mal.W)} × ${r(o.mal.H)} mm`, rygg: `${r(rygg)} mm`, perm: `${r(o.mal.pappB)} × ${r(o.mal.pappH)} mm`,
      inntrekk: `${r(o.mal.inntrekk)} mm`, kilde: v.omslag ? 'trykkeriets mal (--omslag)' : 'Lulus casewrap-modell' },
  };
  fs.writeFileSync(path.join(v.ut, 'mål.json'), JSON.stringify(info, null, 2) + '\n');
  console.log(JSON.stringify(info, null, 2));
})().catch(e => { console.error(e); process.exit(1); });

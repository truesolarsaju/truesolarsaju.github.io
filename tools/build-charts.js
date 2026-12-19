#!/usr/bin/env node
/* Build the celebrity chart pages under /charts/ from tools/charts-data.json.
 *
 *   node tools/build-charts.js         -> charts/index.html, charts/{slug}/index.html, sitemap.xml entries
 *   node tools/build-charts.js --og    -> also redraws charts/og.png and charts/{slug}/og.png (Playwright)
 *
 * Pillars are computed with the calculator's own CORE engine (the CORE <script> block of index.html):
 * true solar time, 23:00 day boundary, solar terms. The build stops if a computed pillar differs from
 * the `expect` value in the data file, or if a time-unknown chart would change pillar anywhere
 * between 00:00 and 22:59 clock time (so "?" is the only honest hour).
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://truesolarsaju.github.io';
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'charts-data.json'), 'utf8'));

/* ---------- engine ---------- */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const coreSrc = html.match(/<script>\s*\/\* =+\s*\n\s*CORE[\s\S]*?<\/script>/)[0].replace(/^<script>|<\/script>$/g, '');
const mod = { exports: {} };
new Function('module', coreSrc + ';')(mod);
const C = mod.exports;
const { STEMS, BRANCHES } = C;

const ELEM_KEY = { Wood: 'wood', Fire: 'fire', Earth: 'earth', Metal: 'metal', Water: 'water' };
const ELEM_IDX = { Wood: 0, Fire: 1, Earth: 2, Metal: 3, Water: 4 };
const ELEM_HAN = { Wood: '木', Fire: '火', Earth: '土', Metal: '金', Water: '水' };
const HIDDEN_MAIN = [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8]; // 子癸 丑己 寅甲 卯乙 辰戊 巳丙 午丁 未己 申庚 酉辛 戌戊 亥壬
const GODS = {
  companion: ['Companion', '比肩'], rob: ['Rob Wealth', '劫財'],
  eating: ['Eating God', '食神'], hurting: ['Hurting Officer', '傷官'],
  iwealth: ['Indirect Wealth', '偏財'], dwealth: ['Direct Wealth', '正財'],
  killings: ['Seven Killings', '七殺'], officer: ['Direct Officer', '正官'],
  iresource: ['Indirect Resource', '偏印'], dresource: ['Direct Resource', '正印']
};
const REL = [['companion', 'rob'], ['eating', 'hurting'], ['iwealth', 'dwealth'], ['killings', 'officer'], ['iresource', 'dresource']];
function tenGod(dmStem, otherStem) {
  const ed = ELEM_IDX[STEMS[dmStem].elem], eo = ELEM_IDX[STEMS[otherStem].elem];
  const same = (dmStem % 2) === (otherStem % 2);
  return REL[(eo - ed + 5) % 5][same ? 0 : 1];
}
const gz = (s, b) => STEMS[s].han + BRANCHES[b].han;
const stemIdx = ch => STEMS.findIndex(s => s.han === ch);
const branchIdx = ch => BRANCHES.findIndex(b => b.han === ch);

function computeAt(b, y, m, d, hh, mm) {
  const dst = C.dstActive(b.dst, y, m, d);
  return C.compute({ y, m, d, hh, mm, lon: b.lon, mer: b.mer, dst });
}
function chart(p) {
  const [y, m, d] = p.birth.date.split('-').map(Number);
  const b = p.birth;
  const known = !!b.time;
  const [hh, mm] = known ? b.time.split(':').map(Number) : [12, 0];
  const r = computeAt(b, y, m, d, hh, mm);
  const got = {
    year: gz(r.year.stem, r.year.branch), month: gz(r.month.stem, r.month.branch),
    day: gz(r.day.stem, r.day.branch), hour: known ? gz(r.hour.stem, r.hour.branch) : null
  };
  for (const k of ['year', 'month', 'day', 'hour']) {
    if (got[k] !== p.expect[k]) throw new Error(`${p.slug}: ${k} pillar ${got[k]} != expected ${p.expect[k]}`);
  }
  if (!known) { // the three pillars must hold for any clock time before 23:00
    for (let h = 0; h < 23; h++) for (const mi of [0, 59]) {
      const q = computeAt(b, y, m, d, h, mi);
      if (q.dayShift !== 0 || q.tstH >= 23) continue; // past 23:00 solar the classical day rule moves the day on purpose
      const t = [gz(q.year.stem, q.year.branch), gz(q.month.stem, q.month.branch), gz(q.day.stem, q.day.branch)].join('');
      if (t !== got.year + got.month + got.day) throw new Error(`${p.slug}: pillars change at ${h}:${mi} (${t})`);
    }
  }
  return { r, got, known };
}
function eventPillars(p) {
  const [y, m, d] = p.section.date.split('-').map(Number);
  const e = p.section.eventPlace;
  const at = (hh) => computeAt(e, y, m, d, hh, 0);
  const a = at(1), z = at(22), mid = at(12);
  const Y = gz(mid.year.stem, mid.year.branch), M = gz(mid.month.stem, mid.month.branch);
  if (gz(a.year.stem, a.year.branch) !== Y || gz(z.year.stem, z.year.branch) !== Y ||
      gz(a.month.stem, a.month.branch) !== M || gz(z.month.stem, z.month.branch) !== M) {
    throw new Error(`${p.slug}: event date ${p.section.date} sits on a year/month boundary`);
  }
  return { year: Y, month: M };
}

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, '');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const niceDate = iso => { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
const yinYang = i => (i % 2 === 0 ? 'Yang' : 'Yin');
/* the two Hanja characters stay on one line, so a narrow mobile cell never breaks them apart */
const godLabel = g => `${g[0]} · <span class="zh">${g[1]}</span>`;

function pillarCells(p, c) {
  const dm = c.r.day.stem;
  const col = (key, label, s, br) => {
    const st = STEMS[s], bb = BRANCHES[br];
    const gS = key === 'day' ? null : GODS[tenGod(dm, s)];
    const gB = GODS[tenGod(dm, HIDDEN_MAIN[br])];
    const hl = p.highlight.includes(key) ? ' hl' : '';
    const kS = p.keyChars.includes(st.han) ? ' key' : '';
    const kB = p.keyChars.includes(bb.han) ? ' key' : '';
    return {
      label, cls: hl,
      stem: `<td class="g ${ELEM_KEY[st.elem]}${kS}"><span class="h">${st.han}</span><span class="e">${yinYang(s)} ${st.elem} ${ELEM_HAN[st.elem]}</span>` +
        (gS ? `<span class="t">${godLabel(gS)}</span>` : `<span class="t dmt">Day Master</span>`) + `</td>`,
      branch: `<td class="g ${ELEM_KEY[bb.elem]}${kB}"><span class="h">${bb.han}</span><span class="e">${bb.animal} · ${bb.elem} ${ELEM_HAN[bb.elem]}</span>` +
        `<span class="t">${godLabel(gB)}</span></td>`
    };
  };
  const cols = [];
  if (c.known) cols.push(col('hour', 'Hour', c.r.hour.stem, c.r.hour.branch));
  else cols.push({ label: 'Hour', cls: '', unknown: true });
  cols.push(col('day', 'Day', c.r.day.stem, c.r.day.branch));
  cols.push(col('month', 'Month', c.r.month.stem, c.r.month.branch));
  cols.push(col('year', 'Year', c.r.year.stem, c.r.year.branch));
  return cols;
}
function pillarTable(p, c) {
  const cols = pillarCells(p, c);
  const pill = [c.got.hour || '?', c.got.day, c.got.month, c.got.year].join(' ');
  let h = `<table class="pillars" data-pillars="${pill}" aria-label="${esc(p.name)} four pillars: hour, day, month, year">\n`;
  h += `<thead><tr><th scope="col" class="rh"></th>${cols.map(x => `<th scope="col" class="${x.cls.trim()}">${x.label}</th>`).join('')}</tr></thead>\n<tbody>\n`;
  h += `<tr><th scope="row" class="rh">Stem</th>${cols.map(x => x.unknown ? `<td class="g unk" rowspan="2"><span class="h">?</span></td>` : x.stem.replace('<td class="g', `<td class="g${x.cls}`)).join('')}</tr>\n`;
  h += `<tr><th scope="row" class="rh">Branch</th>${cols.filter(x => !x.unknown).map(x => x.branch.replace('<td class="g', `<td class="g${x.cls}`)).join('')}</tr>\n`;
  h += `</tbody></table>`;
  return h;
}
function counts(c) {
  const n = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  const ps = [[c.r.year.stem, c.r.year.branch], [c.r.month.stem, c.r.month.branch], [c.r.day.stem, c.r.day.branch]];
  if (c.known) ps.push([c.r.hour.stem, c.r.hour.branch]);
  for (const [s, b] of ps) { n[STEMS[s].elem]++; n[BRANCHES[b].elem]++; }
  return { n, total: ps.length * 2 };
}

/* ---------- shared page parts ---------- */
const FONT_CSS = `
  @font-face{font-family:'Bodoni Moda';font-style:normal;font-weight:400;font-display:swap;
    src:url('/fonts/bodoni-moda-latin-400-normal.woff2') format('woff2')}
  @font-face{font-family:'Bodoni Moda';font-style:italic;font-weight:400;font-display:swap;
    src:url('/fonts/bodoni-moda-latin-400-italic.woff2') format('woff2')}
  @font-face{font-family:'TSS Sans Latin';font-style:normal;font-weight:45 930;font-display:swap;
    src:url('/fonts/tss-sans-latin-var.woff2') format('woff2-variations'),
        url('/fonts/tss-sans-latin-var.woff2') format('woff2')}`;
const CSS = `${FONT_CSS}
  :root{
    --navy:#0D1526; --gold:#D4AF37; --gold-2:#E9D29A; --line:rgba(212,175,55,.22);
    --ink:#EDF1F8; --muted:#95A2B9; --muted-2:#8A97AE;
    --wood:#3F9C5E; --fire:#C8402F; --earth:#BE8C15; --metal:#66788F; --water:#2E6FD0;
    --display:'Bodoni Moda', Georgia, serif;
    --sans:'TSS Sans Latin', 'Pretendard', system-ui, -apple-system, 'Segoe UI', sans-serif;
    color-scheme:dark;
  }
  *{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{
    background:
      radial-gradient(1000px 600px at 50% -12%, rgba(212,175,55,.13), transparent 62%),
      radial-gradient(900px 620px at 106% 108%, rgba(46,111,208,.10), transparent 62%),
      var(--navy);
    color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.6;
    -webkit-font-smoothing:antialiased;overflow-x:hidden;
  }
  a{color:var(--gold-2)}

  /* top announcement strip · Launch offer (ends Dec 31) — temporary */
  .launch-strip{position:relative;z-index:2;display:block;width:100%;
    padding:calc(9px + env(safe-area-inset-top)) 16px 9px;text-align:center;text-decoration:none;
    font-size:12.5px;line-height:1.55;letter-spacing:.015em;color:var(--ink);text-wrap:balance;
    background:linear-gradient(180deg,rgba(212,175,55,.20),rgba(212,175,55,.07)),#0A101C;
    border-bottom:1px solid rgba(212,175,55,.4);box-shadow:0 10px 24px rgba(0,0,0,.22)}
  .launch-strip:hover{background:linear-gradient(180deg,rgba(212,175,55,.27),rgba(212,175,55,.10)),#0A101C}
  .launch-strip:focus-visible{outline:2px solid var(--gold-2);outline-offset:-2px}
  .launch-strip s{color:var(--muted-2);text-decoration-thickness:1px;margin:0 1px}
  .launch-strip b{font-weight:600;color:var(--gold-2)}
  .launch-strip .ls-sep{color:var(--gold);margin:0 3px}

  .wrap{max-width:720px;margin:0 auto;padding:22px 18px calc(40px + env(safe-area-inset-bottom))}
  .crumbs{font-size:12px;color:var(--muted-2);margin:0 0 14px}
  .crumbs a{color:var(--muted);text-decoration:none}
  .crumbs a:hover{color:var(--gold-2);text-decoration:underline}
  .hero{text-align:center;padding:6px 0 18px}
  .eyebrow{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--gold);font-weight:600;margin:0 0 12px}
  h1{font-family:var(--display);font-weight:400;font-size:clamp(30px,8vw,48px);line-height:1.1;margin:0 0 12px}
  h1 em{font-style:italic;color:var(--gold-2)}
  .lede{margin:0 auto;max-width:44ch;color:var(--muted);font-size:15px}
  .lede b{color:var(--ink);font-weight:600}
  .card{position:relative;background:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,.012));
    border:1px solid var(--line);border-radius:18px;padding:20px 18px;margin:0 0 16px}
  .card::before{content:"";position:absolute;left:16px;right:16px;top:0;height:1px;
    background:linear-gradient(90deg,transparent,rgba(212,175,55,.55),transparent)}
  .k{font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold);font-weight:600;margin:0 0 10px}
  h2{font-family:var(--display);font-weight:400;font-size:clamp(23px,6vw,30px);line-height:1.2;margin:0 0 12px}
  h3{font-family:var(--display);font-weight:400;font-size:20px;line-height:1.3;color:var(--gold-2);margin:16px 0 8px}
  p{margin:0 0 10px}
  .muted{color:var(--muted)}
  .small{font-size:13px}

  /* pillar table */
  .pillars{width:100%;border-collapse:separate;border-spacing:5px;table-layout:fixed;margin:0 -5px;width:calc(100% + 10px)}
  .pillars th{font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted-2);font-weight:600;padding:0 0 2px}
  .pillars th.hl{color:var(--gold)}
  .pillars th.rh{width:0;padding:0;overflow:hidden;font-size:0}
  .pillars td.g{position:relative;text-align:center;vertical-align:top;padding:10px 3px 9px;border-radius:12px;
    background:rgba(10,16,28,.5);border:1px solid rgba(255,255,255,.08)}
  .pillars td.g::after{content:"";position:absolute;left:22%;right:22%;top:0;height:2px;border-radius:2px;background:var(--c,transparent);opacity:.9}
  .pillars td.wood{--c:var(--wood)} .pillars td.fire{--c:var(--fire)} .pillars td.earth{--c:var(--earth)}
  .pillars td.metal{--c:var(--metal)} .pillars td.water{--c:var(--water)}
  .pillars td.hl{border-color:rgba(212,175,55,.45);background:rgba(212,175,55,.07)}
  .pillars td.key{box-shadow:0 0 0 2px rgba(233,210,154,.85) inset}
  .pillars .h{display:block;font-family:var(--display);font-size:clamp(30px,8.5vw,40px);line-height:1.05;color:var(--ink)}
  .pillars td.key .h{color:var(--gold-2)}
  .pillars .e{display:block;font-size:11px;line-height:1.3;color:var(--muted);margin-top:5px}
  .pillars .t{display:block;font-size:10.5px;line-height:1.3;color:var(--gold-2);margin-top:3px;word-break:keep-all}
  .pillars .t .zh{white-space:nowrap}
  .pillars .t.dmt{color:var(--gold);letter-spacing:.06em;text-transform:uppercase;font-size:9.5px;font-weight:600}
  .pillars td.unk{vertical-align:middle;background:rgba(10,16,28,.3);border-style:dashed}
  .pillars td.unk .h{color:var(--muted-2)}
  .bal{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}
  .bal span{font-size:12px;padding:3px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.1);color:var(--muted)}
  .bal span b{font-weight:600}
  .bal .wood b{color:#7FCB98} .bal .fire b{color:#F08A78} .bal .earth b{color:#E0B54B} .bal .metal b{color:#AEBBD0} .bal .water b{color:#7FA9F0}
  .src{margin:10px 0 0;font-size:12px;color:var(--muted-2)}

  /* core section */
  .core{border-color:rgba(212,175,55,.45);background:linear-gradient(160deg,rgba(212,175,55,.11),rgba(200,64,47,.06) 60%,rgba(255,255,255,.01))}
  .fact{display:flex;gap:12px;align-items:flex-start;margin:0 0 6px}
  .fact .when{flex:none;min-width:74px;text-align:center;padding:8px 6px;border-radius:12px;background:rgba(10,16,28,.55);border:1px solid rgba(233,210,154,.4)}
  .fact .when b{display:block;font-family:var(--display);font-weight:400;font-size:22px;line-height:1.05;color:var(--gold-2)}
  .fact .when > span{display:block;font-size:10.5px;color:var(--muted);margin-top:3px}
  .fact p{margin:0;font-size:15px}
  .rel{margin:14px 0 0;padding:14px;border-radius:13px;background:rgba(10,16,28,.45);border:1px solid rgba(255,255,255,.09)}
  .rel .rt{font-family:var(--display);font-size:19px;line-height:1.3;color:var(--gold-2);margin:0 0 6px}
  .rel p{margin:0;font-size:14.5px}

  .three{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}
  .three li{position:relative;padding-left:20px;font-size:14.5px;line-height:1.55}
  .three li::before{content:"✦";position:absolute;left:0;top:0;color:var(--gold);font-size:11px;line-height:2.1}
  .three b{color:var(--gold-2);font-weight:600}

  /* CTA */
  .cta{text-align:center}
  .cta h2{margin-bottom:8px}
  .cta > p{margin:0 auto 16px;max-width:40ch;font-size:14px;color:var(--muted)}
  .btn{display:block;width:100%;border:0;cursor:pointer;text-align:center;text-decoration:none;border-radius:12px;
    padding:16px 18px;font-family:var(--sans);font-weight:650;font-size:15.5px;letter-spacing:.01em;line-height:1.3;
    background:linear-gradient(180deg,#E6C973,#C9A02F);color:#0B1220;
    box-shadow:0 8px 26px rgba(212,175,55,.22), inset 0 1px 0 rgba(255,255,255,.5)}
  .btn:active{transform:translateY(1px)}
  .ladder{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 0;text-align:left}
  .prod{display:flex;flex-direction:column;min-width:0;padding:13px 13px 12px;border-radius:13px;text-decoration:none;color:var(--ink);
    border:1px solid rgba(255,255,255,.12);background:rgba(10,16,28,.45)}
  .prod.main{border-color:rgba(212,175,55,.6);background:rgba(212,175,55,.08)}
  .prod:hover{border-color:rgba(212,175,55,.7)}
  .prod .pp{font-family:var(--display);font-size:22px;line-height:1;color:var(--gold-2)}
  .prod .pp-was{display:block;margin-top:5px;font-family:var(--sans);font-size:10.5px;font-weight:500;line-height:1.35;color:var(--muted-2);letter-spacing:0}
  .prod .pn{font-size:13px;font-weight:600;line-height:1.3;margin-top:6px}
  .prod .pm{font-size:11.5px;color:var(--muted-2);margin-top:4px;line-height:1.4}
  .prod .pg{margin-top:auto;padding-top:9px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--gold)}
  .cta .offer-k{margin:18px auto 0;max-width:none;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);font-weight:600;line-height:1.55}
  .cta .ladder{margin-top:10px}
  .ladder .prod:last-child:nth-child(3){grid-column:1 / -1}
  .tiny{margin:12px 0 0;font-size:11.5px;color:var(--muted-2)}
  .nw{white-space:nowrap}

  /* more charts */
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .person{display:flex;align-items:center;gap:11px;min-width:0;padding:11px 12px;border-radius:13px;text-decoration:none;color:var(--ink);
    border:1px solid rgba(255,255,255,.1);background:rgba(10,16,28,.42)}
  .person:hover{border-color:rgba(212,175,55,.6)}
  .person .s{flex:none;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;
    font-family:var(--display);font-size:22px;color:var(--gold-2);border:1px solid rgba(233,210,154,.55);background:rgba(212,175,55,.06)}
  .person .n{display:block;font-size:14px;font-weight:600;line-height:1.25}
  .person .m{display:block;font-size:11.5px;color:var(--muted);line-height:1.35;margin-top:2px}
  .more-all{display:block;text-align:center;margin:12px 0 0;font-size:13.5px}

  /* source & disclaimer: kept in the body (not only in <footer>) so text extractors keep it */
  .notice .k{margin-bottom:6px}
  .notice h2{font-size:22px;margin-bottom:10px}
  .notice p{font-size:12.5px;line-height:1.65;color:var(--muted)}
  footer{text-align:center;color:var(--muted-2);font-size:11.5px;line-height:1.6;margin-top:14px}
  footer .mark{font-family:var(--display);letter-spacing:.2em;color:var(--gold);font-size:12px}
  footer p{margin:6px auto 0;max-width:60ch}
  @media (max-width:560px){ .grid{grid-template-columns:1fr} }
  @media (max-width:360px){ .ladder{grid-template-columns:1fr} .pillars .e{font-size:10px} .pillars .t{font-size:9.5px} }
  @media (min-width:900px){ .wrap{padding-top:34px} .grid.big{grid-template-columns:1fr 1fr 1fr} }`;

const GC = `<!-- Visitor statistics: GoatCounter (same snippet as the calculator). No cookies, no personal data. -->
<script data-goatcounter="https://truesolarsaju.goatcounter.com/count"
        async src="//gc.zgo.at/count.js"></script>
<script>
/* GoatCounter events (cookieless). Links carry data-gc="<event>" and data-gc-title="<detail>". */
(function(){
  window.gcEvent = function(name, title){
    try{
      if (window.goatcounter && typeof window.goatcounter.count === 'function'){
        window.goatcounter.count({ path: name, title: title || name, event: true });
      }
    }catch(e){}
  };
  document.addEventListener('click', function(e){
    var el = e.target;
    while (el && el.nodeType === 1){
      var name = el.getAttribute && el.getAttribute('data-gc');
      if (name){ window.gcEvent(name, el.getAttribute('data-gc-title')); return; }
      el = el.parentNode;
    }
  }, true);
})();
</script>`;

function head({ title, description, url, image, imageAlt, type, jsonld }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0D1526">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="True Solar Saju">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/tss-sans-latin-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/bodoni-moda-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>${CSS}
</style>
${jsonld.map(j => `<script type="application/ld+json">\n${JSON.stringify(j, null, 1).replace(/</g, '\\u003c')}\n</script>`).join('\n')}
${GC}
</head>`;
}

const TRUST = `For entertainment and self-reflection only; not financial, medical, legal, or psychological advice. A reading does not predict guaranteed events. Charts are computed in code; the text is drafted with AI writing tools under the studio's direction and reviewed before it is published.`;
/* Launch offer (ends Dec 31) — temporary: delete this banner and the .launch-strip CSS block to retire it */
const LAUNCH_URL = 'https://truesolarsaju.gumroad.com/l/2027-saju-mini/FIRST10?utm_source=charts&amp;utm_medium=banner&amp;utm_campaign=launch2026';
function launchStrip(title) {
  return `<a class="launch-strip" data-gc="cta_click_mini_1_launch" data-gc-title="charts · ${title}"
     href="${LAUNCH_URL}" target="_blank" rel="noopener">2027 Mini Report — <s>$9</s> → <b>$1</b> <span class="nw">launch price <span class="ls-sep" aria-hidden="true">·</span></span> <span class="nw">Ends Dec 31 <span class="ls-sep" aria-hidden="true">·</span></span> <span class="nw">code <b>FIRST10</b></span></a>`;
}
const FOOT_GC = `Visits are counted with GoatCounter, which sets no cookies and keeps no personal data.`;

function utm(base, slug, campaign) {
  return `${base}?utm_source=charts&amp;utm_medium=${slug}&amp;utm_campaign=${campaign}`;
}
function ctaBlock(p) {
  const s = p.slug;
  return `<section class="card cta" id="cta" aria-labelledby="ctaTitle">
    <p class="k">Your chart</p>
    <h2 id="ctaTitle">Do the same characters show up in your chart?</h2>
    <p>Enter your birth date, time and city. The free calculator corrects to true solar time and shows your four pillars, Day Master and ten gods in seconds.</p>
    <a class="btn" data-gc="chart_to_calc" data-gc-title="${s}" href="/?utm_source=charts&amp;utm_medium=${s}&amp;utm_campaign=celebrity_charts">Check My Chart Free — True Solar Calculator</a>
    <p class="offer-k">Launch offer · Ends Dec 31 · codes applied automatically</p>
    <div class="ladder">
      <a class="prod main" data-gc="cta_click_mini_9" data-gc-title="charts · ${s}"
         href="${utm('https://truesolarsaju.gumroad.com/l/2027-saju-mini/FIRST10', s, 'first10')}"
         target="_blank" rel="noopener" aria-label="2027 Red Goat Year Mini Report, $1 with launch code FIRST10 (was $9), 8 to 10 page PDF">
        <span class="pp">$1 <span class="pp-was">with FIRST10 · was $9</span></span><span class="pn">2027 Red Goat Year Mini Report</span>
        <span class="pm">8–10p PDF · your 2027, month by month</span><span class="pg">Get my 2027 →</span>
      </a>
      <a class="prod" data-gc="cta_click_full_19" data-gc-title="charts · ${s}"
         href="${utm('https://truesolarsaju.gumroad.com/l/true-solar-saju/LAUNCH75', s, 'launch75')}"
         target="_blank" rel="noopener" aria-label="Full Personalized Saju Strategy Report, $4.75 with launch code LAUNCH75 (was $19), 15 to 23 page PDF">
        <span class="pp">$4.75 <span class="pp-was">with LAUNCH75 · was $19</span></span><span class="pn">Full Saju Strategy Report</span>
        <span class="pm">15–23p PDF · your whole chart, read in full</span><span class="pg">Get the full report →</span>
      </a>
      <a class="prod" data-gc="cta_click_couple_24" data-gc-title="charts · ${s}"
         href="${utm('https://truesolarsaju.gumroad.com/l/couple-compatibility-saju/LAUNCH75', s, 'launch75')}"
         target="_blank" rel="noopener" aria-label="Couple Compatibility Saju Report, $6 with launch code LAUNCH75 (was $24), 12 to 16 page PDF">
        <span class="pp">$6 <span class="pp-was">with LAUNCH75 · was $24</span></span><span class="pn">Couple Compatibility Report</span>
        <span class="pm">12–16p PDF · two charts, money &amp; love</span><span class="pg">Get the couple report →</span>
      </a>
    </div>
    <p class="tiny">Personalized PDF emailed <span class="nw">usually within 10 min</span> (up to 24h).</p>
  </section>`;
}
function personCard(q, cq) {
  const dm = STEMS[cq.r.day.stem];
  return `<a class="person" href="/charts/${q.slug}/"><span class="s">${dm.han}</span><span><span class="n">${esc(q.name)}</span>` +
    `<span class="m">${dm.en} ${dm.elem} · ${esc(q.keyword)}</span></span></a>`;
}

/* ---------- build ---------- */
const people = DATA.people.map(p => ({ p, c: chart(p), ev: eventPillars(p) }));
const published = DATA.published;

function personPage({ p, c, ev }) {
  const url = `${SITE}/charts/${p.slug}/`;
  const dm = STEMS[c.r.day.stem];
  const title = `${p.name} Birth Chart (Saju / BaZi) — ${p.keyword} | True Solar Saju`;
  const image = `${SITE}/charts/${p.slug}/og.png`;
  const isEvent = p.type === 'event';
  const sectionTitle = isEvent ? 'Why This Chart Matches Their Turning Point' : 'What Stands Out in This Chart';
  const fill = s => s.replace('{eventYearGZ}', ev.year).replace('{eventMonthGZ}', ev.month);
  const { n, total } = counts(c);
  const others = people.filter(o => o.p.slug !== p.slug);
  const pillarsText = `${c.got.year} year · ${c.got.month} month · ${c.got.day} day${c.known ? ' · ' + c.got.hour + ' hour' : ''}`;
  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: `${p.name} Birth Chart (Saju / BaZi) — ${p.keyword}`,
      description: p.metaDescription,
      image: [image],
      datePublished: published, dateModified: published,
      inLanguage: 'en',
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Organization', name: 'True Solar Saju', url: SITE + '/' },
      publisher: { '@type': 'Organization', name: 'True Solar Saju', url: SITE + '/',
        logo: { '@type': 'ImageObject', url: SITE + '/apple-touch-icon.png' } },
      about: { '@type': 'Person', name: p.name, birthDate: p.birth.date },
      keywords: [`${p.name} birth chart`, `${p.name} BaZi`, `${p.name} Saju`, `${p.name} Four Pillars`].join(', ')
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'True Solar Saju', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Celebrity Charts', item: SITE + '/charts/' },
        { '@type': 'ListItem', position: 3, name: `${p.name} Birth Chart`, item: url }
      ]
    }
  ];
  const eyear = p.section.date.slice(0, 4);
  const emon = MONTHS[Number(p.section.date.slice(5, 7)) - 1].slice(0, 3);
  return `${head({ title, description: p.metaDescription, url, image, imageAlt: `${p.name} Saju chart: ${pillarsText}`, type: 'article', jsonld })}
<body>
${launchStrip(p.slug)}
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">True Solar Saju</a> › <a href="/charts/">Celebrity Charts</a> › ${esc(p.name)}</nav>

  <header class="hero">
    <p class="eyebrow">Celebrity Saju · Four Pillars · BaZi</p>
    <h1>${esc(p.name)} <em>Birth Chart</em></h1>
    <p class="lede">${p.lede}</p>
  </header>

  <section class="card" aria-labelledby="chartTitle">
    <p class="k">The four pillars</p>
    <h2 id="chartTitle">${esc(p.name)}'s Saju chart</h2>
    ${pillarTable(p, c)}
    <div class="bal" aria-label="Element count">${Object.keys(n).map(e => `<span class="${ELEM_KEY[e]}"><b>${e} ${n[e]}</b></span>`).join('')}<span>of ${total} characters</span></div>
    <p class="src">Day Master: <b>${dm.en} ${dm.elem} ${dm.han}</b> · Born ${niceDate(p.birth.date)}${c.known ? ', ' + p.birth.time : ''}, ${esc(p.birth.place)}${c.known ? ` · true solar time ${c.r.tstLabel}` : ''}</p>
  </section>

  <section class="card core" aria-labelledby="coreTitle">
    <p class="k">${isEvent ? 'The turning point' : 'The standout'}</p>
    <h2 id="coreTitle">${sectionTitle}</h2>
    <div class="fact">
      <div class="when"><b>${eyear}</b>${isEvent ? `<span>${emon} · <span lang="zh-Hant">${ev.year}年</span></span><span lang="zh-Hant">${ev.month}月</span>` : `<span lang="zh-Hant">${ev.year}年</span>`}</div>
      <p>${p.section.fact}</p>
    </div>
    <div class="rel">
      <p class="rt">${p.section.relationTitle}</p>
      <p>${fill(p.section.relation)}</p>
    </div>
  </section>

  <section class="card" aria-labelledby="sumTitle">
    <p class="k">Key takeaways</p>
    <h2 id="sumTitle">The chart in three lines</h2>
    <ul class="three">
      ${p.summary.map(s => `<li>${s}</li>`).join('\n      ')}
    </ul>
  </section>

  ${ctaBlock(p)}

  <section class="card" aria-labelledby="moreTitle">
    <p class="k">More charts</p>
    <h2 id="moreTitle">Other celebrity birth charts</h2>
    <div class="grid">
      ${others.map(o => personCard(o.p, o.c)).join('\n      ')}
    </div>
    <a class="more-all" href="/charts/">All celebrity charts →</a>
  </section>

  <section class="card notice" aria-labelledby="noticeTitle">
    <p class="k">Disclosure</p>
    <h2 id="noticeTitle">Chart source &amp; disclaimer</h2>
    <p>Chart based on ${esc(p.name)}'s ${esc(p.birth.source)}: ${niceDate(p.birth.date)}${c.known ? ' ' + p.birth.time : ''}, ${esc(p.birth.place)}. Pillars computed with the same true-solar-time engine as the <a href="/">free calculator</a>. Not affiliated with or endorsed by ${esc(p.name)}. ${TRUST}</p>
    <p>Image credit: chart graphics and share image by True Solar Saju, generated from the public birth data above. No photographs are used.</p>
  </section>

  <footer>
    <div class="mark">TRUE SOLAR SAJU</div>
    <p>${FOOT_GC}</p>
  </footer>
</div>
</body>
</html>
`;
}

function indexPage() {
  const url = `${SITE}/charts/`;
  const title = 'Celebrity Birth Charts (Saju / BaZi Four Pillars) | True Solar Saju';
  const description = 'Korean Saju (BaZi, Four Pillars) birth charts of public figures, computed with true solar time: Jung Kook, Zendaya, Taylor Swift, Elon Musk, Sam Altman and more.';
  const jsonld = [{
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Celebrity Birth Charts', url, description,
    publisher: { '@type': 'Organization', name: 'True Solar Saju', url: SITE + '/' },
    mainEntity: { '@type': 'ItemList', itemListElement: people.map((x, i) => ({
      '@type': 'ListItem', position: i + 1, url: `${SITE}/charts/${x.p.slug}/`, name: `${x.p.name} Birth Chart` })) }
  }];
  const card = ({ p, c }) => {
    const dm = STEMS[c.r.day.stem];
    const pl = [c.got.hour || '?', c.got.day, c.got.month, c.got.year].join(' ');
    return `<a class="person" href="/charts/${p.slug}/"><span class="s">${dm.han}</span><span><span class="n">${esc(p.name)}</span>` +
      `<span class="m">${dm.en} ${dm.elem} Day Master · ${esc(p.keyword)}</span><span class="m" lang="zh-Hant">${pl}</span></span></a>`;
  };
  return `${head({ title, description, url, image: `${SITE}/charts/og.png`, imageAlt: 'Celebrity Saju birth charts — True Solar Saju', type: 'website', jsonld })}
<body>
${launchStrip('index')}
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">True Solar Saju</a> › Celebrity Charts</nav>
  <header class="hero">
    <p class="eyebrow">Celebrity Saju · Four Pillars · BaZi</p>
    <h1>Celebrity <em>Birth Charts</em></h1>
    <p class="lede">Public figures' four pillars, computed from their public birth dates with the same true-solar-time engine as our calculator. One turning point or one standout star per chart.</p>
  </header>

  <section class="card" aria-label="Charts">
    <div class="grid big">
      ${people.map(card).join('\n      ')}
    </div>
  </section>

  <section class="card cta" aria-labelledby="ctaTitle">
    <p class="k">Your chart</p>
    <h2 id="ctaTitle">Which of these stars are in your chart?</h2>
    <p>Enter your birth date, time and city. Your four pillars, Day Master and ten gods, corrected to true solar time.</p>
    <a class="btn" data-gc="chart_to_calc" data-gc-title="charts_index" href="/?utm_source=charts&amp;utm_medium=index&amp;utm_campaign=celebrity_charts">Check My Chart Free — True Solar Calculator</a>
  </section>

  <section class="card notice" aria-labelledby="noticeTitle">
    <p class="k">Disclosure</p>
    <h2 id="noticeTitle">Chart source &amp; disclaimer</h2>
    <p>Charts use publicly reported birth dates (and a birth time only where one is on public record). Not affiliated with or endorsed by the people shown. ${TRUST}</p>
  </section>

  <footer>
    <div class="mark">TRUE SOLAR SAJU</div>
    <p>${FOOT_GC}</p>
  </footer>
</div>
</body>
</html>
`;
}

for (const x of people) {
  const dir = path.join(ROOT, 'charts', x.p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), personPage(x));
}
fs.writeFileSync(path.join(ROOT, 'charts', 'index.html'), indexPage());

/* sitemap: replace the generated block */
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8').replace(/\s*<!-- charts:start -->[\s\S]*?<!-- charts:end -->/, '');
const urls = ['/charts/', ...people.map(x => `/charts/${x.p.slug}/`)]
  .map(u => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${published}</lastmod>\n  </url>`).join('\n');
sm = sm.replace('</urlset>', `  <!-- charts:start -->\n${urls}\n  <!-- charts:end -->\n</urlset>`);
fs.writeFileSync(smPath, sm);

for (const { p, c, ev } of people) {
  console.log(`${p.slug.padEnd(18)} ${[c.got.hour || '?', c.got.day, c.got.month, c.got.year].join(' ')}  DM ${STEMS[c.r.day.stem].han}` +
    `  event ${p.section.date} = ${ev.year}年 ${ev.month}月${c.known ? '  TST ' + c.r.tstLabel : ''}`);
}

/* ---------- share images ---------- */
if (process.argv.includes('--og')) {
  const { chromium } = require('playwright');
  const font = f => 'file://' + path.join(ROOT, 'fonts', f);
  const ogHtml = (inner) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:BM;src:url('${font('bodoni-moda-latin-400-normal.woff2')}')}
@font-face{font-family:BM;font-style:italic;src:url('${font('bodoni-moda-latin-400-italic.woff2')}')}
@font-face{font-family:SS;font-weight:45 930;src:url('${font('tss-sans-latin-var.woff2')}')}
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{background:radial-gradient(900px 520px at 25% -10%,rgba(212,175,55,.2),transparent 62%),radial-gradient(700px 500px at 105% 110%,rgba(46,111,208,.16),transparent 62%),#0D1526;
 color:#EDF1F8;font-family:SS,sans-serif;display:flex;align-items:center;padding:0 70px;box-sizing:border-box;gap:46px}
.l{flex:1;min-width:0}.k{font-size:17px;letter-spacing:.24em;text-transform:uppercase;color:#D4AF37;font-weight:600;margin:0 0 18px}
h1{font-family:BM,serif;font-weight:400;font-size:62px;line-height:1.05;margin:0 0 16px}h1 em{color:#E9D29A}
p{font-size:25px;line-height:1.4;color:#B4BFD2;margin:0}
.pl{display:grid;grid-template-columns:repeat(4,96px);gap:10px}
.c{height:226px;border-radius:16px;border:1.5px solid rgba(233,210,154,.35);background:rgba(10,16,28,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.c.hl{border-color:rgba(233,210,154,.85);background:rgba(212,175,55,.12)}
.c b{font-family:"Noto Serif CJK KR","Noto Serif CJK SC",serif;font-weight:500;font-size:54px;line-height:1.15;color:#EDF1F8}
.c.hl b{color:#E9D29A}.c.q b{color:#8A97AE;font-family:BM,serif}
.c span{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:#95A2B9;margin-top:6px}
.f{margin-top:26px;font-size:18px;color:#D4AF37;letter-spacing:.04em}
</style></head><body>${inner}</body></html>`;
  (async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    const shoot = async (inner, out) => {
      const tmp = path.join(require('os').tmpdir(), 'tss-chart-og.html');
      fs.writeFileSync(tmp, ogHtml(inner));
      await page.goto('file://' + tmp, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(150);
      await page.screenshot({ path: out });
    };
    for (const { p, c } of people) {
      const dm = STEMS[c.r.day.stem];
      const cols = [['Hour', c.got.hour, 'hour'], ['Day', c.got.day, 'day'], ['Month', c.got.month, 'month'], ['Year', c.got.year, 'year']];
      const cells = cols.map(([lbl, v, key]) => v
        ? `<div class="c${p.highlight.includes(key) ? ' hl' : ''}"><b>${v[0]}</b><b>${v[1]}</b><span>${lbl}</span></div>`
        : `<div class="c q"><b>?</b><span>${lbl}</span></div>`).join('');
      await shoot(`<div class="l"><div class="k">Saju · BaZi · Four Pillars</div><h1>${esc(p.name)}<br><em>Birth Chart</em></h1>` +
        `<p>${dm.en} ${dm.elem} Day Master · ${esc(p.keyword)}</p><div class="f">truesolarsaju.github.io/charts</div></div><div class="pl">${cells}</div>`,
        path.join(ROOT, 'charts', p.slug, 'og.png'));
    }
    const seals = people.slice(0, 8).map(({ p, c }) => `<div class="c" style="height:108px"><b style="font-size:46px">${STEMS[c.r.day.stem].han}</b></div>`).join('');
    await shoot(`<div class="l"><div class="k">True Solar Saju</div><h1>Celebrity<br><em>Birth Charts</em></h1>` +
      `<p>Four pillars from public birth dates, corrected to true solar time.</p><div class="f">truesolarsaju.github.io/charts</div></div>` +
      `<div class="pl" style="grid-template-columns:repeat(4,96px)">${seals}</div>`, path.join(ROOT, 'charts', 'og.png'));
    await browser.close();
    console.log('og images written');
  })().catch(e => { console.error(e); process.exit(1); });
}

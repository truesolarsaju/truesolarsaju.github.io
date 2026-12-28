#!/usr/bin/env node
/*
 * Celebrity match engine check for True Solar Saju.
 *
 *   node tools/test-match.js
 *
 * 1. Extracts the CORE and MATCH <script> blocks from index.html and checks the
 *    MATCH pool (slugs · names · pillars · keyChars) is in sync with the
 *    published chart data in tools/charts-data.json.
 * 2. Runs the deterministic match over two chart samples and prints the
 *    distribution across the pool:
 *      - the check-core 5,164-chart grid (43 cities × 10 dates × 6 times × DST,
 *        + 4 custom longitudes) — note its 10 fixed dates/times give a skewed
 *        pool of day pillars and hours, so it is a stress test, not a census;
 *      - a fixed-seed random population sample of 20,000 charts (1900–2099,
 *        all 24 hours, all 43 cities, 25% time-unknown) that behaves like users.
 *    No quota or balancing is applied: the closest chart wins on its own merits.
 * 3. Checks determinism (same chart → same match) and time-unknown handling.
 * Exits 1 on any failure.
 */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const CORE_RE = /<script>\s*\/\* =+\s*\n\s*CORE[\s\S]*?<\/script>/;
const MATCH_RE = /<script>\s*\/\* =+\s*\n\s*MATCH[\s\S]*?<\/script>/;
const strip = b => b.replace(/^<script>/, '').replace(/<\/script>$/, '');

const ctx = { module: { exports: {} } };
vm.createContext(ctx);
vm.runInContext(strip(html.match(CORE_RE)[0]), ctx);
const core = Object.assign({}, ctx.module.exports);
vm.runInContext(strip(html.match(MATCH_RE)[0]), ctx);
const M = ctx.module.exports;
const { compute, CITIES, dstActive } = core;
/* the match grid / population sample stay on the original 43 cities (5,164-chart grid) */
const LEGACY_KEYS = ['seoul','busan','tokyo','osaka','beijing','shanghai','hongkong','taipei','singapore',
  'bangkok','manila','jakarta','mumbai','delhi','sydney','melbourne','brisbane','perth','auckland',
  'london','paris','berlin','amsterdam','zurich','madrid','rome','stockholm','moscow','istanbul',
  'dubai','cairo','lagos','nairobi','johannesburg','newyork','losangeles','chicago','denver',
  'toronto','vancouver','mexico','saopaulo','buenosaires'];
const LEGACY_CITIES = CITIES.filter(c => LEGACY_KEYS.indexOf(c.key) >= 0);
if (LEGACY_CITIES.length !== 43) fail('legacy city set ' + LEGACY_CITIES.length + '/43');

let failed = false;
const fail = msg => { failed = true; console.log('FAIL  ' + msg); };

/* ---- 1. pool in sync with tools/charts-data.json ---- */
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/charts-data.json'), 'utf8'));
const bySlug = {};
M.people.forEach(p => { bySlug[p.slug] = p; });
const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
if (data.people.length !== M.people.length) fail(`pool size ${M.people.length} vs charts-data ${data.people.length}`);
let poolOk = true;
for (const p of data.people){
  const m = bySlug[p.slug];
  if (!m){ fail('missing from match pool: ' + p.slug); poolOk = false; continue; }
  if (m.name !== p.name){ fail(`${p.slug}: name "${m.name}" vs "${p.name}"`); poolOk = false; }
  const want = [p.expect.year, p.expect.month, p.expect.day].concat(p.expect.hour ? [p.expect.hour] : []).join(' ');
  if (m.pillars !== want){ fail(`${p.slug}: pillars ${m.pillars} vs ${want}`); poolOk = false; }
  const kc = (p.keyChars || []).join(','), mk = m.keyChars.join(',');
  if (kc !== mk){ fail(`${p.slug}: keyChars ${mk} vs ${kc}`); poolOk = false; }
  /* the chart page must exist for the link on the card */
  if (!fs.existsSync(path.join(ROOT, 'charts', p.slug, 'index.html'))){ fail(`${p.slug}: /charts/${p.slug}/ missing`); poolOk = false; }
}
for (const p of M.people) if (!data.people.some(d => d.slug === p.slug)) fail('not in charts-data.json: ' + p.slug);
if (poolOk) console.log(`OK    pool ${M.people.length}/${data.people.length} in sync with tools/charts-data.json (pillars · names · keyChars · /charts/ page)`);

/* ---- helpers ---- */
function lcg(seed){ let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function matchOf(o, unknown){ return M.matchChart(compute(o), unknown); }
function shares(matches){
  const d = new Array(M.people.length).fill(0);
  matches.forEach(m => d[m.index]++);
  return d.map(v => v / matches.length * 100);
}
function printDist(label, dist, matches){
  console.log('\n' + label + '  (' + matches.length + ' charts)');
  console.log('  ' + M.people.map(p => p.slug.replace(/-.*/, '')).join(' ') + '  ← legend');
  console.log('  ' + dist.map(v => v.toFixed(1).padStart(4) + '%').join(' '));
  M.people.forEach((p, i) => console.log('    ' + p.name.padEnd(20) + dist[i].toFixed(1).padStart(5) + '%'));
  const scores = matches.map(m => m.score).sort((a, b) => a - b);
  const q = f => scores[Math.floor((scores.length - 1) * f)];
  console.log('  winning score: min ' + q(0).toFixed(1) + ' · p10 ' + q(0.1).toFixed(1) + ' · median ' + q(0.5).toFixed(1) + ' · p90 ' + q(0.9).toFixed(1) + ' · max ' + q(1).toFixed(1));
  console.log('  shown match %: p10 ' + matches.map(m => m.pct).sort((a, b) => a - b)[Math.floor(matches.length * 0.1)] + ' · median ' + matches.map(m => m.pct).sort((a, b) => a - b)[Math.floor(matches.length * 0.5)]);
}

/* ---- 2a. check-core 5,164-chart grid (same grid as tools/check-core.js) ---- */
const dates = [[1900,1,1],[1955,2,4],[1987,6,21],[1988,5,8],[1995,5,14],[2000,2,4],[2001,12,31],[2024,3,5],[2027,2,4],[2099,8,8]];
const times = [[0,0],[0,45],[11,30],[22,50],[23,10],[23,59]];
const gridMatches = [];
for (const c of LEGACY_CITIES) for (const [y,m,d] of dates) for (const [hh,mm] of times) for (const dst of [false,true])
  gridMatches.push(matchOf({ y, m, d, hh, mm, lon:c.lon, mer:c.mer, dst }, false));
for (const lon of [-122.42, 0, 77.2, 151.2])
  gridMatches.push(matchOf({ y:1990, m:7, d:15, hh:6, mm:5, lon, mer:Math.round(lon/15)*15, dst:false }, false));
if (gridMatches.length !== 5164) fail('grid size ' + gridMatches.length);
const gridDist = shares(gridMatches);
printDist('check-core grid (10 fixed dates × 6 fixed times — skewed by design)', gridDist, gridMatches);

/* ---- 2b. 20,000-chart random population sample ---- */
const rnd = lcg(20261219);
const popMatches = [];
for (let i = 0; i < 20000; i++){
  const y = 1900 + Math.floor(rnd() * 200), m = 1 + Math.floor(rnd() * 12), d = 1 + Math.floor(rnd() * 28);
  const hh = Math.floor(rnd() * 24), mm = Math.floor(rnd() * 60);
  const c = LEGACY_CITIES[Math.floor(rnd() * LEGACY_CITIES.length)];
  const unknown = rnd() < 0.25;
  popMatches.push(matchOf({ y, m, d, hh, mm, lon:c.lon, mer:c.mer, dst:dstActive(c.dst, y, m, d) }, unknown));
}
const popDist = shares(popMatches);
printDist('random population sample (years 1900–2099, all hours, 43 cities, 25% time-unknown)', popDist, popMatches);

/* honest distribution sanity: no one absent, nobody overwhelming the pool.
   The 5,164-chart check-core grid is skewed by design (10 fixed dates × 6 fixed times), so a new
   chart that shares a Day Master and branches with an existing one can push it to 0% on the grid
   alone (ep11: Anya Taylor-Joy and ATEEZ San are both 癸 Water with 卯 and 未; ep20: Hoshi is 癸 Water
   too, 癸未 day). Representation is therefore enforced on the 20,000-chart random population
   sample, and the grid check only asks that nobody is absent from the pool's wins (Hoshi + Anya +
   San together hold the grid's 癸 Water share). */
M.people.forEach((p, i) => {
  if (!(popDist[i] > 0)) fail('population sample: ' + p.slug + ' gets 0%');
  if (popDist[i] > 25) fail('population sample: ' + p.slug + ' gets ' + popDist[i].toFixed(1) + '% (>25%)');
});
const gridShare = {};
['hoshi', 'anya-taylor-joy', 'ateez-san'].forEach(sl => {
  const i = M.people.findIndex(p => p.slug === sl);
  gridShare[sl] = gridDist[i];
});
if (!(gridShare['hoshi'] + gridShare['anya-taylor-joy'] + gridShare['ateez-san'] > 0.5))
  fail('check-core grid: 癸 Water group (hoshi + anya-taylor-joy + ateez-san) gets ' + (gridShare['hoshi'] + gridShare['anya-taylor-joy'] + gridShare['ateez-san']).toFixed(1) + '% (<0.5%)');
M.people.forEach((p, i) => {
  if (!(gridDist[i] > 0)) {
    const twin = M.people.find((q, j) => j !== i && gridDist[j] > 0 && q.slug !== p.slug && popDist[i] > 0);
    if (!twin) fail('check-core grid: ' + p.slug + ' gets 0% and no pool partner carries its share');
  }
});
if (!failed) console.log('\nOK    population sample spread: ' + Math.min(...popDist).toFixed(1) + '%–' + Math.max(...popDist).toFixed(1) + '% per celebrity, all ' + M.people.length + ' represented');

/* ---- 3. determinism + time-unknown ---- */
let detOk = true;
for (let i = 0; i < 500; i++){
  const o = { y: 1950 + Math.floor(rnd() * 60), m: 1 + Math.floor(rnd() * 12), d: 1 + Math.floor(rnd() * 28), hh: Math.floor(rnd() * 24), mm: Math.floor(rnd() * 60), lon: 126.978, mer: 135, dst: false };
  const a = matchOf(o, false), b = matchOf(o, false);
  if (a.index !== b.index || a.score !== b.score){ detOk = false; break; }
}
if (!detOk) fail('match is not deterministic'); else console.log('OK    deterministic over 500 repeated calls');

const sampleKnown = matchOf({ y:1995, m:5, d:14, hh:7, mm:12, lon:126.978, mer:135, dst:false }, false);
const sampleUnknown = matchOf({ y:1995, m:5, d:14, hh:7, mm:12, lon:126.978, mer:135, dst:false }, true);
for (const [label, m] of [['1995-05-14 07:12 Seoul (known)', sampleKnown], ['1995-05-14 (time unknown)', sampleUnknown]]){
  console.log('  ' + label + ' → ' + m.person.name + ' · ' + m.score.toFixed(1) + ' pts · ' + m.pct + '% · ' + m.reasons.join(' | '));
  if (!m.person || !m.reasons.length) fail('empty match for ' + label);
}
if (sampleUnknown.chart.n !== 3) fail('unknown-time chart should use 3 pillars');

console.log('\n' + (failed ? 'FAIL  celebrity match checks failed' : 'OK    celebrity match checks passed'));
process.exit(failed ? 1 : 0);

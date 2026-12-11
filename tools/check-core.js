#!/usr/bin/env node
/*
 * Calculator-engine guard for True Solar Saju.
 *
 *   node tools/check-core.js            # compare index.html and wealth-test/index.html
 *   node tools/check-core.js <git-ref>  # …and compare both against index.html at <git-ref>
 *
 * 1. Extracts the CORE <script> block (true solar time, 23:00 day rule, solar terms,
 *    four pillars) from each page and checks the SHA-256 hashes are identical.
 * 2. Runs compute() over a fixed grid of 5,164 charts (43 cities × 10 dates × 6 times ×
 *    DST on/off, plus 4 custom longitudes) and checks every result is identical.
 *    With <git-ref>, a differing CORE text there is only noted; results must still match.
 * 3. Runs the wealth test's wealthRead() over the same grid to make sure it is
 *    deterministic and never throws.
 * Exits with code 1 on any mismatch.
 */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path'), crypto = require('crypto');
const { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const CORE_RE = /<script>\s*\/\* =+\s*\n\s*CORE[\s\S]*?<\/script>/;
const WEALTH_RE = /<script>\s*\/\* =+\s*\n\s*WEALTH[\s\S]*?<\/script>/;

function strip(block){ return block.replace(/^<script>/, '').replace(/<\/script>$/, ''); }
function coreOf(html, label){
  const m = html.match(CORE_RE);
  if (!m) throw new Error('CORE block not found in ' + label);
  return m[0];
}
function load(code, extra){
  const ctx = { module: { exports: {} } };
  vm.createContext(ctx);
  vm.runInContext(strip(code), ctx);
  if (extra) vm.runInContext(strip(extra), ctx);
  return ctx.module.exports;
}
const sha = s => crypto.createHash('sha256').update(s).digest('hex');

function grid(E, cities){
  const out = [];
  const dates = [[1900,1,1],[1955,2,4],[1987,6,21],[1988,5,8],[1995,5,14],[2000,2,4],[2001,12,31],[2024,3,5],[2027,2,4],[2099,8,8]];
  const times = [[0,0],[0,45],[11,30],[22,50],[23,10],[23,59]];
  for (const c of cities) for (const [y,m,d] of dates) for (const [hh,mm] of times) for (const dst of [false,true]){
    const r = E.compute({ y, m, d, hh, mm, lon:c.lon, mer:c.mer, dst });
    out.push([c.key,y,m,d,hh,mm,dst,r.tstLabel,r.year.idx,r.month.stem,r.month.branch,r.day.idx,r.hour.stem,r.hour.branch,JSON.stringify(r.counts)].join('|'));
  }
  for (const lon of [-122.42, 0, 77.2, 151.2])
    out.push(JSON.stringify(E.compute({ y:1990, m:7, d:15, hh:6, mm:5, lon, mer:Math.round(lon/15)*15, dst:false })));
  return out;
}

let failed = false;
const pages = {
  'index.html': fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'),
  'wealth-test/index.html': fs.readFileSync(path.join(ROOT, 'wealth-test', 'index.html'), 'utf8')
};
const ref = process.argv[2];
if (ref){
  pages['index.html@' + ref] = execFileSync('git', ['show', ref + ':index.html'], { cwd: ROOT, encoding: 'utf8' });
}

const cores = {}, outs = {};
/* every engine is run over the current calculator's city list, so an older
   commit that still had an extra city is compared on the same charts */
const CITY_LIST = load(coreOf(pages['index.html'], 'index.html')).CITIES;
for (const [label, html] of Object.entries(pages)){
  cores[label] = coreOf(html, label);
  outs[label] = grid(load(cores[label]), CITY_LIST);
  console.log('CORE sha256  ' + sha(cores[label]) + '  ' + label + '  (' + outs[label].length + ' charts)');
}
const labels = Object.keys(pages), base = labels[0];
for (const l of labels.slice(1)){
  const isRef = l.indexOf('@') >= 0;
  if (cores[l] !== cores[base]){
    /* the two live pages must carry the very same block; an older commit may differ in data only */
    if (!isRef){ failed = true; console.log('FAIL  CORE block differs: ' + l + ' vs ' + base); }
    else console.log('NOTE  CORE text differs from ' + l + ' (e.g. city data); comparing results instead');
  } else console.log('OK    CORE block byte-identical: ' + l + ' vs ' + base);
  const diff = outs[l].filter((row, i) => row !== outs[base][i]).length;
  if (diff){ failed = true; console.log('FAIL  ' + diff + ' chart results differ: ' + l + ' vs ' + base); }
  else console.log('OK    ' + outs[l].length + '/' + outs[base].length + ' chart results identical: ' + l + ' vs ' + base);
}

/* wealth test: deterministic and total over the grid */
const wm = pages['wealth-test/index.html'].match(WEALTH_RE);
if (!wm){ failed = true; console.log('FAIL  WEALTH block not found'); }
else {
  const E = load(cores['wealth-test/index.html'], wm[0]);
  const run = () => {
    const rows = [];
    for (const c of E.CITIES) for (const [y,m,d] of [[1960,3,9],[1984,7,1],[1995,5,14],[2003,11,23]])
      for (const hh of [1, 13, 23]) for (const known of [true, false]){
        const r = E.compute({ y, m, d, hh, mm:15, lon:c.lon, mer:c.mer, dst:false });
        const w = E.wealthRead(r, known);
        rows.push([c.key, y, m, d, hh, known, w.archetype.key, w.peak.order, w.peak.score, w.strong].join('|'));
      }
    return rows;
  };
  const a = run(), b = run();
  if (a.join('\n') !== b.join('\n')){ failed = true; console.log('FAIL  wealthRead is not deterministic'); }
  else console.log('OK    wealthRead deterministic over ' + a.length + ' charts');
}

process.exit(failed ? 1 : 0);

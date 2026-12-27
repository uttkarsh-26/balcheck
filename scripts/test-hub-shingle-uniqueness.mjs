#!/usr/bin/env node
/**
 * Wave 9 deterministic anti-spam regression gate for BalCheck.in.
 *
 * Verifies against dist/:
 *   1. All 10 service hubs (incl. the 9 core hubs + /toll-free-number/): 0 pairs > 0.15 (max <= 0.15)
 *   2. All 12 verified /mini-statement/* guides: 0 pairs > 0.15
 *   3. All 14 /merged-banks/* pages: 0 pairs > 0.18
 *   4. All 75 /bank/* pages: 0 pairs > 0.20
 *   5. 0 occurrences of stale hardcoded "79 बैंक" across all generated HTML in dist/
 *   6. 0 self-contradiction on /mini-statement/canara/ (verified English/Hindi numbers present, no "verified नहीं है")
 *   7. /net-banking/odisha-grameen/ upgraded from 226w stub to verified .bank.in guide (>= 400 words + official citations)
 *   8. Wave 10: all 7 /banks/<category>/ pages: >= 350 visible words each, 0 pairs > 0.15
 *   9. Wave 11: 0 occurrences of defunct/hijacked "brkgb.com" across all generated HTML in dist/
 */

import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { indexPolicy } from '../src/data/index-policy.mjs';

const DIST_DIR = join(process.cwd(), 'dist');

const SERVICE_HUBS = [
  'aadhaar-link',
  'atm-pin',
  'mini-statement',
  'net-banking',
  'mobile-number-registration',
  'sms-banking',
  'balance-enquiry',
  'customer-care',
  'missed-call',
  'toll-free-number',
];

function extractMainVisibleText(html) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const body = mainMatch ? mainMatch[1] : html;
  return body
    .replace(/<(script|style|svg|noscript|video)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#?\w+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text) {
  return (text.match(/[A-Za-z0-9\u0900-\u097F]+/g) ?? []).map((t) => t.toLowerCase());
}

function shingles8(tokens) {
  const set = new Set();
  for (let i = 0; i <= tokens.length - 8; i++) {
    set.add(tokens.slice(i, i + 8).join('\u0001'));
  }
  return set;
}

function jaccard(a, b) {
  if (a.size === 0 && b.size === 0) return 0;
  let inter = 0;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  for (const s of small) {
    if (large.has(s)) inter++;
  }
  if (inter === 0) return 0;
  return inter / (a.size + b.size - inter);
}

function checkGroup(label, paths, maxAllowed, minWords = 0) {
  const entries = paths.map((relPath) => {
    const file = join(DIST_DIR, relPath, 'index.html');
    const html = readFileSync(file, 'utf8');
    const tokens = tokenize(extractMainVisibleText(html));
    return { path: `/${relPath}/`, words: tokens.length, shingles: shingles8(tokens) };
  });

  const thin = entries.filter((e) => e.words < minWords).map((e) => `${e.path} (${e.words}w)`);
  assert.equal(thin.length, 0, `${label}: ${thin.length} page(s) under ${minWords} words: ${thin.join(', ')}`);

  let maxScore = 0;
  let maxPair = '';
  const violations = [];

  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      const score = jaccard(entries[i].shingles, entries[j].shingles);
      if (score > maxScore) {
        maxScore = score;
        maxPair = `${entries[i].path} <-> ${entries[j].path}`;
      }
      if (score > maxAllowed) {
        violations.push(`${score.toFixed(4)}  ${entries[i].path} <-> ${entries[j].path}`);
      }
    }
  }

  assert.equal(
    violations.length,
    0,
    `${label}: ${violations.length} pair(s) exceeded ${maxAllowed}:\n${violations.slice(0, 10).join('\n')}`,
  );
  const minSeen = Math.min(...entries.map((e) => e.words));
  console.log(
    `PASS ${label}: ${entries.length} pages, max=${maxScore.toFixed(4)} <= ${maxAllowed} (${maxPair})` +
      (minWords ? `, min words=${minSeen} >= ${minWords}` : ''),
  );
}

function walkHtmlFiles(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walkHtmlFiles(full, out);
    else if (entry.endsWith('.html')) out.push(full);
  }
  return out;
}

// 1. All 10 service hubs
checkGroup('Service hubs (10)', SERVICE_HUBS, 0.15);

// 2. All 12 verified /mini-statement/* guides
const miniSlugs = indexPolicy.verifiedGuides['mini-statement'];
checkGroup(
  `Verified /mini-statement/* (${miniSlugs.length})`,
  miniSlugs.map((s) => `mini-statement/${s}`),
  0.15,
);

// 3. All 14 /merged-banks/* pages
const mergedDirs = readdirSync(join(DIST_DIR, 'merged-banks')).filter((d) =>
  statSync(join(DIST_DIR, 'merged-banks', d)).isDirectory(),
);
checkGroup(
  `/merged-banks/* (${mergedDirs.length})`,
  mergedDirs.map((s) => `merged-banks/${s}`),
  0.18,
);

// 4. All 75 /bank/* pages
const bankDirs = readdirSync(join(DIST_DIR, 'bank')).filter((d) =>
  statSync(join(DIST_DIR, 'bank', d)).isDirectory(),
);
checkGroup(
  `/bank/* (${bankDirs.length})`,
  bankDirs.map((s) => `bank/${s}`),
  0.20,
);

// 4c. Cross-route anti-spam gate: every /balance-enquiry/<slug>/ body vs its /bank/<slug>/ body
const enquiryDirs = readdirSync(join(DIST_DIR, 'balance-enquiry')).filter((d) =>
  statSync(join(DIST_DIR, 'balance-enquiry', d)).isDirectory(),
);
assert.equal(
  enquiryDirs.length,
  bankDirs.length,
  `expected ${bankDirs.length} /balance-enquiry/* pages to match /bank/*, found ${enquiryDirs.length}`,
);
let crossMax = 0;
let crossMaxPair = '';
const crossViolations = [];
for (const slug of bankDirs) {
  const readShingles = (family) =>
    shingles8(
      tokenize(
        extractMainVisibleText(readFileSync(join(DIST_DIR, family, slug, 'index.html'), 'utf8')),
      ),
    );
  const score = jaccard(readShingles('balance-enquiry'), readShingles('bank'));
  if (score > crossMax) {
    crossMax = score;
    crossMaxPair = `/balance-enquiry/${slug}/ <-> /bank/${slug}/`;
  }
  if (score > 0.18) {
    crossViolations.push(`${score.toFixed(4)}  /balance-enquiry/${slug}/ <-> /bank/${slug}/`);
  }
}
assert.equal(
  crossViolations.length,
  0,
  `Cross-route /balance-enquiry/* <-> /bank/*: ${crossViolations.length} pair(s) exceeded 0.18:\n${crossViolations.slice(0, 10).join('\n')}`,
);
console.log(
  `PASS Cross-route /balance-enquiry/* <-> /bank/* (${bankDirs.length} pairs): max=${crossMax.toFixed(4)} <= 0.18 (${crossMaxPair})`,
);

// 4b. Wave 10: all 7 /banks/<category>/ pages (deepened from 159-499w, pairwise max 0.3874)
const categoryDirs = readdirSync(join(DIST_DIR, 'banks')).filter((d) =>
  statSync(join(DIST_DIR, 'banks', d)).isDirectory(),
);
assert.equal(categoryDirs.length, 7, `expected 7 /banks/* category pages, found ${categoryDirs.length}`);
checkGroup(
  `/banks/* categories (${categoryDirs.length})`,
  categoryDirs.map((s) => `banks/${s}`),
  0.15,
  350,
);

// 5. Zero stale hardcoded "79 बैंक" across entire dist/
const allHtml = walkHtmlFiles(DIST_DIR);
const stale79 = allHtml.filter((fp) => readFileSync(fp, 'utf8').includes('79 बैंक'));
assert.equal(
  stale79.length,
  0,
  `Found stale hardcoded "79 बैंक" in ${stale79.length} file(s): ${stale79.slice(0, 5).join(', ')}`,
);
console.log(`PASS Stale '79 बैंक' scan: 0 / ${allHtml.length} HTML files`);

// 6. Zero self-contradiction on /mini-statement/canara/
const canaraHtml = readFileSync(join(DIST_DIR, 'mini-statement', 'canara', 'index.html'), 'utf8');
assert.ok(canaraHtml.includes('09015734734'), '/mini-statement/canara/ missing verified English number');
assert.ok(canaraHtml.includes('09015613613'), '/mini-statement/canara/ missing verified Hindi number');
assert.ok(!canaraHtml.includes('verified नहीं है'), '/mini-statement/canara/ still contains self-contradiction');
console.log('PASS /mini-statement/canara/ self-contradiction check');

// 7. /net-banking/odisha-grameen/ verified upgrade
const odishaHtml = readFileSync(join(DIST_DIR, 'net-banking', 'odisha-grameen', 'index.html'), 'utf8');
const odishaWords = tokenize(extractMainVisibleText(odishaHtml)).length;
assert.ok(odishaWords >= 400, `/net-banking/odisha-grameen/ too thin: ${odishaWords} words`);
assert.ok(odishaHtml.includes('https://odishabank.bank.in/net-banking'), 'odisha-grameen missing official net-banking citation');
assert.ok(odishaHtml.includes('https://ebank.ogb.bank.in/RetailBanking/'), 'odisha-grameen missing official retail portal');
assert.ok(odishaHtml.includes('18002022505'), 'odisha-grameen missing official toll-free helpline');
assert.ok(odishaHtml.includes('Card Services portal को retail net banking login न मानें'), 'odisha-grameen missing Card Services distinction');
console.log(`PASS /net-banking/odisha-grameen/ verified guide (${odishaWords} words)`);

// 8. Wave 11: Zero occurrences of defunct/hijacked "brkgb.com" across entire dist/
const brkgbHits = allHtml.filter((fp) => readFileSync(fp, 'utf8').toLowerCase().includes('brkgb.com'));
assert.equal(
  brkgbHits.length,
  0,
  `Found defunct/hijacked "brkgb.com" in ${brkgbHits.length} file(s): ${brkgbHits.slice(0, 5).join(', ')}`,
);
console.log(`PASS Defunct 'brkgb.com' scan: 0 / ${allHtml.length} HTML files`);

console.log('All Wave 9 + Wave 10 + Wave 11 anti-spam uniqueness and factual integrity checks passed.');

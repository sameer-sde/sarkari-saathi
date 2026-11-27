#!/usr/bin/env node
// Measures the rule-based extractor against a labelled set of realistic utterances.
// Usage: node scripts/accuracy.js [--verbose] [--heldout]
//   default   : development set (test/utterances.json) – used while fixing the extractor
//   --heldout : held-out set (test/heldout.json) – written after the fixes and never tuned against
//
// Scoring, per utterance:
//   - every expected field must be extracted with the right value
//   - any extra field that was NOT said counts as a false positive
// An utterance is "fully correct" only if all expected fields are right and there are no false positives.
// Fields scored: age, maritalStatus, rationCard, bpl, ownsLand, occupation, disability.

const path = require('node:path');
const { extractProfile } = require('../server/extract');

const SCORED = ['age', 'maritalStatus', 'rationCard', 'bpl', 'ownsLand', 'occupation', 'disability'];
const verbose = process.argv.includes('--verbose');
const heldout = process.argv.includes('--heldout');
const cases = require(path.join(__dirname, '..', 'test', heldout ? 'heldout.json' : 'utterances.json'));

let fieldsExpected = 0;
let fieldsCorrect = 0;
let fieldsMissed = 0;
let fieldsWrong = 0;
let falsePositives = 0;
let fullyCorrect = 0;
const byStyle = {};
const failures = [];

for (const c of cases) {
  const got = extractProfile(c.text).profile;
  const problems = [];
  for (const f of SCORED) {
    const want = c.expect[f];
    const have = got[f];
    if (want !== undefined) {
      fieldsExpected += 1;
      if (have === want) fieldsCorrect += 1;
      else if (have === undefined) { fieldsMissed += 1; problems.push(`missed ${f} (expected ${want})`); }
      else { fieldsWrong += 1; problems.push(`wrong ${f}: got ${have}, expected ${want}`); }
    } else if (have !== undefined) {
      falsePositives += 1;
      problems.push(`false positive ${f}=${have}`);
    }
  }
  const ok = problems.length === 0;
  if (ok) fullyCorrect += 1; else failures.push({ id: c.id, style: c.style, text: c.text, problems });
  byStyle[c.style] = byStyle[c.style] || { n: 0, ok: 0 };
  byStyle[c.style].n += 1;
  if (ok) byStyle[c.style].ok += 1;
}

const pct = (a, b) => `${((100 * a) / b).toFixed(1)}%`;
console.log(`\nSarkari Saathi – extractor accuracy, ${heldout ? 'HELD-OUT' : 'development'} set (rule-based mode, no API key)`);
console.log(`Utterances: ${cases.length}\n`);
console.log(`Fully correct utterances : ${fullyCorrect}/${cases.length} (${pct(fullyCorrect, cases.length)})`);
console.log(`Field accuracy           : ${fieldsCorrect}/${fieldsExpected} (${pct(fieldsCorrect, fieldsExpected)})`);
console.log(`  missed (not extracted) : ${fieldsMissed}`);
console.log(`  wrong value            : ${fieldsWrong}`);
console.log(`False positives          : ${falsePositives} (facts extracted that were never said)\n`);
console.log('By language style:');
for (const [style, s] of Object.entries(byStyle)) console.log(`  ${style.padEnd(20)} ${s.ok}/${s.n}`);
if (failures.length) {
  console.log(`\nFailures (${failures.length}):`);
  for (const f of failures) console.log(`  #${f.id} [${f.style}] ${verbose ? f.text + ' → ' : ''}${f.problems.join('; ')}`);
}
console.log('');

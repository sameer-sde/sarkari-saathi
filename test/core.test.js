// Run with: npm test   (Node's built-in test runner, no dependencies)
const test = require('node:test');
const assert = require('node:assert/strict');

const { extractProfile, answerFollowUp } = require('../server/extract');
const { evaluate } = require('../server/rules');
const { draftApplication, BLANK } = require('../server/draft');
const { validate } = require('../server/llm');
const { createServer } = require('../server/index');

const statusOf = (profile, id) => evaluate(profile).results.find((r) => r.id === id).status;

// ---- extraction across languages ----

const CASES = [
  ['English', 'My husband died last year, I am 52, we have a white ration card'],
  ['Telugu script', 'నా భర్త గత సంవత్సరం చనిపోయారు, నా వయస్సు 52 సంవత్సరాలు, తెల్ల రేషన్ కార్డు ఉంది'],
  ['Hindi script', 'मेरे पति पिछले साल गुजर गए, मेरी उम्र 52 साल है, सफेद राशन कार्ड है'],
  ['Telugu-English mix', 'naa husband last year chanipoyaru, naaku 52 yellu, tella ration card undi'],
  ['Hinglish', 'mere pati pichle saal guzar gaye, meri umar 52 saal hai, safed ration card hai'],
];

for (const [label, text] of CASES) {
  test(`extracts widow, age 52, white card from ${label}`, () => {
    const { profile } = extractProfile(text);
    assert.equal(profile.age, 52);
    assert.equal(profile.maritalStatus, 'widow');
    assert.equal(profile.gender, 'female');
    assert.equal(profile.bpl, true);
  });
}

test('native digits are understood', () => {
  assert.equal(extractProfile('मेरी उम्र ५२ साल है').profile.age, 52);
  assert.equal(extractProfile('నా వయస్సు ౬౭').profile.age, 67);
});

test('english number words are understood', () => {
  assert.equal(extractProfile('I am sixty seven years old').profile.age, 67);
});

test('acres and rupees are not mistaken for age', () => {
  const { profile } = extractProfile('I own 3 acres and earn 8000 rupees');
  assert.equal(profile.age, undefined);
  assert.equal(profile.ownsLand, true);
});

test('negated land is detected in three languages', () => {
  assert.equal(extractProfile('we do not have any land').profile.ownsLand, false);
  assert.equal(extractProfile('hamare paas zameen nahi hai').profile.ownsLand, false);
  assert.equal(extractProfile('మాకు పొలం లేదు').profile.ownsLand, false);
});

test('age is always marked low confidence so the UI reads it back', () => {
  assert.equal(extractProfile('I am 52 years old').confidence.age, 'low');
});

test('short follow-up answers: yes / avunu / nahi', () => {
  assert.deepEqual(answerFollowUp('ownsLand', 'avunu'), { ownsLand: true });
  assert.deepEqual(answerFollowUp('ownsLand', 'nahi'), { ownsLand: false });
  assert.deepEqual(answerFollowUp('bpl', 'yes'), { bpl: true, rationCard: 'white' });
  assert.deepEqual(answerFollowUp('age', 'నా వయస్సు 61'), { age: 61 });
});

test('gibberish extracts nothing', () => {
  assert.deepEqual(extractProfile('hello hello testing').profile, {});
});

// ---- rules engine ----

test('52-year-old BPL widow: likely for NSAP and Cheyutha widow pensions', () => {
  const p = { age: 52, maritalStatus: 'widow', gender: 'female', bpl: true };
  assert.equal(statusOf(p, 'nsap-widow'), 'likely');
  assert.equal(statusOf(p, 'cheyutha-widow'), 'likely');
  assert.equal(statusOf(p, 'nsap-oldage'), 'no');
});

test('NSAP widow pension has an upper age limit of 79', () => {
  assert.equal(statusOf({ age: 82, maritalStatus: 'widow', bpl: true }, 'nsap-widow'), 'no');
});

test('Cheyutha old age is never more than "maybe" (enrolment caveat)', () => {
  assert.equal(statusOf({ age: 65, bpl: true }, 'cheyutha-oldage'), 'maybe');
});

test('NSAP disability pension is at most "maybe" (80% can\'t be confirmed by voice)', () => {
  assert.equal(statusOf({ disability: true, age: 52, bpl: true }, 'nsap-disability'), 'maybe');
  assert.equal(statusOf({ disability: true, age: 52, bpl: true }, 'cheyutha-disability'), 'likely');
});

test('PM-JAY: age 70+ qualifies regardless of income', () => {
  assert.equal(statusOf({ age: 72, bpl: false }, 'pmjay'), 'likely');
  assert.equal(statusOf({ age: 40, bpl: false }, 'pmjay'), 'no');
});

test('PM-JAY: a white ration card alone is only "maybe" (beneficiary list check)', () => {
  assert.equal(statusOf({ age: 52, bpl: true }, 'pmjay'), 'maybe');
});

test('PM-KISAN: landless farmer is not eligible, income-tax payer excluded', () => {
  assert.equal(statusOf({ occupation: 'farmer', ownsLand: false }, 'pm-kisan'), 'no');
  assert.equal(statusOf({ occupation: 'farmer', ownsLand: true, incomeTaxPayer: true }, 'pm-kisan'), 'no');
  assert.equal(statusOf({ occupation: 'farmer', ownsLand: true }, 'pm-kisan'), 'likely');
});

test('missing facts give "maybe", never "likely"', () => {
  assert.equal(statusOf({ maritalStatus: 'widow' }, 'nsap-widow'), 'maybe');
});

test('next question targets the fact that unblocks the most schemes', () => {
  // For a widow, age and BPL status each block several pension schemes.
  const { nextQuestion } = evaluate({ maritalStatus: 'widow', gender: 'female' });
  assert.ok(['age', 'bpl'].includes(nextQuestion));
  // Once age and BPL are known, the remaining blocker is asked about.
  assert.equal(evaluate({ maritalStatus: 'widow', age: 52, bpl: true }).nextQuestion, 'disability');
});

test('already-asked fields are not asked again', () => {
  const { nextQuestion } = evaluate({ maritalStatus: 'widow' }, ['age', 'bpl']);
  assert.notEqual(nextQuestion, 'age');
  assert.notEqual(nextQuestion, 'bpl');
});

test('white ration card: likely entitled to free monthly ration', () => {
  assert.equal(statusOf({ bpl: true, rationCard: 'white' }, 'nfsa-ration'), 'likely');
});

test('no ration card: suggest applying for a food security card, and do not rule out pensions', () => {
  const { profile } = extractProfile('naaku ration card ledu, I am 65, my husband died');
  assert.equal(profile.rationCard, 'none');
  assert.equal(profile.bpl, undefined);
  assert.equal(statusOf(profile, 'ts-food-security-card'), 'maybe');
  assert.equal(statusOf(profile, 'nsap-widow'), 'maybe'); // BPL still to confirm, not "no"
});

test('food security card suggestion is hidden when the card status is unknown', () => {
  assert.equal(statusOf({ age: 52 }, 'ts-food-security-card'), 'no');
  assert.equal(statusOf({ rationCard: 'white', bpl: true }, 'ts-food-security-card'), 'no');
});

test('no white-card question after "I have no ration card"', () => {
  assert.notEqual(evaluate({ rationCard: 'none', maritalStatus: 'widow' }).nextQuestion, 'bpl');
});

test('"white ration card and no land" is a white card, not "no card"', () => {
  const { profile } = extractProfile('My husband died last year, I am 52, we have a white ration card and no land');
  assert.equal(profile.rationCard, 'white');
  assert.equal(profile.bpl, true);
  assert.equal(profile.ownsLand, false);
});

test('a pink card is recorded but BPL is asked, not assumed', () => {
  const { profile } = extractProfile('we have a pink card');
  assert.equal(profile.rationCard, 'pink');
  assert.equal(profile.bpl, undefined);
});

test('every rule reason and document has Telugu and Hindi translations', () => {
  const { schemes } = require('../server/schemes');
  const { WHY, DOCS } = require('../server/i18n');
  for (const sc of schemes) {
    const rules = sc.rules || sc.anyOf.flatMap((b) => b.rules);
    for (const r of rules) assert.ok(WHY[r.why]?.te && WHY[r.why]?.hi, `missing translation: ${r.why}`);
    for (const d of sc.documents) assert.ok(DOCS[d]?.te && DOCS[d]?.hi, `missing translation: ${d}`);
  }
});

// ---- drafting and LLM validation ----

test('draft leaves unknown details blank instead of inventing them', () => {
  const text = draftApplication('nsap-widow', { age: 52, maritalStatus: 'widow' }, 'en');
  assert.match(text, /aged 52/);
  assert.ok(text.includes(BLANK));
  assert.ok(text.includes("Husband's death certificate"));
});

test('LLM output is validated against an allow-list', () => {
  assert.deepEqual(validate({ age: 52, bpl: true, maritalStatus: 'divorced', hack: 'x', age2: 1 }), { age: 52, bpl: true });
  assert.deepEqual(validate({ age: 500 }), {});
});

// ---- HTTP API ----

test('API: health, understand and evaluate work without any keys', async () => {
  delete process.env.GEMINI_API_KEY;
  const server = createServer().listen(0);
  const base = `http://localhost:${server.address().port}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.equal(health.ok, true);
    assert.match(health.llm, /key not set/);

    const u = await (await fetch(`${base}/api/understand`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'naa husband chanipoyaru, naaku 52 yellu, tella ration card undi', lang: 'te' }),
    })).json();
    assert.equal(u.understood, true);
    assert.ok(u.ageCheck.includes('52'));

    const e = await (await fetch(`${base}/api/evaluate`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile: u.profile, lang: 'te', asked: ['disability', 'ownsLand', 'occupation'] }),
    })).json();
    assert.equal(e.nextQuestion, null);
    assert.ok(e.summary.length > 0);
    assert.equal(e.results[0].status, 'likely');
    assert.equal(e.results.find((r) => r.id === 'pmjay').status, 'maybe');

    const hello = await (await fetch(`${base}/api/understand`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'कैसे हो', lang: 'hi' }),
    })).json();
    assert.equal(hello.understood, false);
    assert.match(hello.message, /मदद/);

    const home = await fetch(`${base}/`);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /Sarkari Saathi/);

    const traversal = await fetch(`${base}/..%2fserver%2findex.js`);
    assert.notEqual(traversal.status, 200);
  } finally {
    server.close();
  }
});

test('regression guard: every development-set utterance is extracted correctly', () => {
  const cases = require('./utterances.json');
  const SCORED = ['age', 'maritalStatus', 'rationCard', 'bpl', 'ownsLand', 'occupation', 'disability'];
  for (const c of cases) {
    const got = extractProfile(c.text).profile;
    for (const f of SCORED) assert.equal(got[f], c.expect[f], `#${c.id} ${f}: "${c.text}"`);
  }
});

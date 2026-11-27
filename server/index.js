// Sarkari Saathi server: zero dependencies, Node.js built-ins only.
// Serves the web app and a small JSON API. Stores nothing: no database,
// no logs of what people say.

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const { extractProfile, answerFollowUp } = require('./extract');
const { evaluate } = require('./rules');
const { schemes, CHECKED_ON } = require('./schemes');
const { QUESTIONS, STATUS, GRIEVANCE, pick, phrase, readback, summarise, why, doc } = require('./i18n');
const { draftApplication } = require('./draft');
const llm = require('./llm');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const LANGS = ['te', 'hi', 'en'];
const MAX_BODY = 16 * 1024;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

const langOf = (l) => (LANGS.includes(l) ? l : 'en');

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(Object.assign(new Error('body too large'), { status: 413 })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); }
      catch { reject(Object.assign(new Error('invalid JSON'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

// Only known profile fields are accepted from the client.
const PROFILE_FIELDS = ['age', 'gender', 'maritalStatus', 'rationCard', 'bpl', 'ownsLand', 'occupation', 'disability', 'incomeTaxPayer', 'govtEmployee', 'ownsHouse', 'daughterMarriage', 'community', 'mgnrega', 'state', 'name', 'village', 'district'];
function cleanProfile(p) {
  const out = {};
  for (const f of PROFILE_FIELDS) if (p && p[f] !== undefined && p[f] !== null) out[f] = typeof p[f] === 'string' ? p[f].slice(0, 80) : p[f];
  if (out.age !== undefined) out.age = Number(out.age);
  return out;
}

// --- API handlers ------------------------------------------------------------

async function understand(body) {
  const lang = langOf(body.lang);
  const text = String(body.text || '').slice(0, 2000).trim();
  const current = cleanProfile(body.profile);
  if (!text) return { understood: false, message: phrase('nothingHeard', lang), profile: current };

  let found;
  let confidence = {};
  let engine = 'rules';
  if (body.field) {
    // Answer to a specific follow-up question.
    found = answerFollowUp(body.field, text);
    if (found.age !== undefined) confidence.age = 'low';
  } else {
    const r = extractProfile(text);
    found = r.profile;
    confidence = r.confidence;
    if (llm.enabled()) {
      const ai = await llm.llmExtract(text);
      if (ai.ok) {
        engine = 'rules+llm';
        for (const [k, v] of Object.entries(ai.profile)) {
          if (found[k] === undefined) { found[k] = v; confidence[k] = k === 'age' ? 'low' : 'medium'; }
        }
      }
    }
  }
  if (found.maritalStatus === 'widow') found.gender = 'female';

  const understood = Object.keys(found).length > 0;
  const GREETING = /^(hi|hello|hey|namaste|namaskar|namaskaram|kaise ho|kaise hain|kya haal|ela unnaru|ela unnav|bagunnara|नमस्ते|कैसे हो|कैसे हैं|నమస్కారం|నమస్తే|ఎలా ఉన్నారు|బాగున్నారా)(?=$|[\s!?.,।])/iu;
  if (!understood && GREETING.test(text.trim())) {
    return { understood: false, engine, found, confidence, profile: { ...current }, message: phrase('greeting', lang), ageCheck: null };
  }
  const profile = { ...current, ...found };
  return {
    understood,
    engine,
    found,
    confidence,
    profile,
    message: understood ? readback(profile, lang) : phrase('notUnderstood', lang),
    // Numbers are always read back for confirmation before they are used.
    ageCheck: found.age !== undefined ? phrase('ageReadback', lang, { age: found.age }) : null,
  };
}

function evaluateHandler(body) {
  const lang = langOf(body.lang);
  const profile = cleanProfile(body.profile);
  const asked = Array.isArray(body.asked) ? body.asked.slice(0, 10) : [];
  const maxQuestions = 3;
  const { results, nextQuestion } = evaluate(profile, asked);
  const byId = Object.fromEntries(schemes.map((s) => [s.id, s]));
  const statusOf = Object.fromEntries(results.map((r) => [r.id, r.status]));
  const enriched = results.map((r) => {
    const s = byId[r.id];
    return {
      ...r,
      met: r.met.map((w) => why(w, lang)),
      failed: r.failed.map((w) => why(w, lang)),
      missing: r.missing.map((w) => why(w, lang)),
      assumed: r.assumed.map((w) => why(w, lang)),
      statusLabel: pick(STATUS[r.status], lang),
      name: pick(s.name, lang),
      benefit: pick(s.benefit, lang),
      note: s.note ? pick(s.note, lang) : null,
      ruleText: s.ruleText,
      documents: s.documents.map((d) => doc(d, lang)),
      whereToApply: pick(s.whereToApply, lang),
      source: s.source,
      checkedOn: s.checkedOn,
      level: s.level,
      letter: s.letter !== false,
      hidden: !!r.hidden,
      // Depth: what you get, how to apply, how to follow up.
      amount: s.amount ? pick(s.amount, lang) : null,
      steps: s.steps ? (s.steps[lang] || s.steps.en) : [],
      statusCheck: s.status ? pick(s.status, lang) : null,
      helplines: (s.helplines || []).map((h) => ({ number: h.n, label: pick(h.label, lang) })),
      checks: s.checks ? (s.checks[lang] || s.checks.en) : [],
      grievance: pick(GRIEVANCE[s.level === 'central' ? 'central' : 'state'], lang),
      linked: (s.linked || []).filter((id) => byId[id]).map((id) => ({ id, name: pick(byId[id].name, lang), status: statusOf[id] })),
    };
  });
  const ask = asked.length < maxQuestions && nextQuestion ? { field: nextQuestion, text: pick(QUESTIONS[nextQuestion], lang) } : null;
  return { results: enriched, nextQuestion: ask, summary: ask ? null : summarise(results, lang) };
}

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;

  if (req.method === 'GET' && p === '/api/health') {
    return send(res, 200, { ok: true, llm: llm.enabled() ? 'enabled' : 'key not set (rule-based mode)', schemes: schemes.length, dataCheckedOn: CHECKED_ON });
  }
  if (req.method === 'GET' && p === '/api/schemes') {
    // With ?lang=, also return what the application tracker shows: how to check status,
    // helplines and where to complain, in that language.
    const lang = url.searchParams.get('lang');
    return send(res, 200, schemes.map((s) => ({
      id: s.id, name: s.name, level: s.level, source: s.source, checkedOn: s.checkedOn,
      ...(lang ? {
        local: {
          name: pick(s.name, langOf(lang)),
          statusCheck: s.status ? pick(s.status, langOf(lang)) : null,
          helplines: (s.helplines || []).map((h) => ({ number: h.n, label: pick(h.label, langOf(lang)) })),
          grievance: pick(GRIEVANCE[s.level === 'central' ? 'central' : 'state'], langOf(lang)),
        },
      } : {}),
    })));
  }
  if (req.method === 'POST' && p.startsWith('/api/')) {
    const body = await readJson(req);
    if (p === '/api/understand') return send(res, 200, await understand(body));
    if (p === '/api/evaluate') return send(res, 200, evaluateHandler(body));
    if (p === '/api/draft') {
      if (!schemes.some((s) => s.id === body.schemeId)) return send(res, 404, { error: 'unknown scheme' });
      return send(res, 200, { text: draftApplication(body.schemeId, cleanProfile(body.profile), langOf(body.lang)) });
    }
  }
  if (req.method === 'GET') return serveStatic(p, res);
  return send(res, 404, { error: 'not found' });
}

function serveStatic(urlPath, res) {
  const rel = urlPath === '/' ? 'index.html' : decodeURIComponent(urlPath).replace(/^\/+/, '');
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) return send(res, 403, 'forbidden', 'text/plain');
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, 'not found', 'text/plain');
    send(res, 200, data, TYPES[path.extname(file)] || 'application/octet-stream');
  });
}

function createServer() {
  return http.createServer((req, res) => {
    route(req, res).catch((err) => send(res, err.status || 500, { error: err.status ? err.message : 'server error' }));
  });
}

if (require.main === module) {
  createServer().listen(PORT, '0.0.0.0', () => {
    console.log(`Sarkari Saathi running on http://localhost:${PORT}`);
    console.log(`LLM extraction: ${llm.enabled() ? 'enabled' : 'key not set, using rule-based extractor'}`);
  });
}

module.exports = { createServer, understand, evaluateHandler };

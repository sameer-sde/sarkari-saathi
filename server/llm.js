// Optional LLM extraction. Used ONLY when GEMINI_API_KEY is set.
// The model extracts facts into a fixed schema; it never decides eligibility.
// Every value it returns is validated against an allow-list before use, and
// any failure (no key, timeout, bad JSON) falls back to the rule-based extractor.

const ALLOWED = {
  age: (v) => Number.isInteger(v) && v > 0 && v <= 110,
  gender: (v) => ['female', 'male', 'transgender'].includes(v),
  maritalStatus: (v) => ['widow', 'married', 'not-widow'].includes(v),
  rationCard: (v) => ['white', 'pink', 'none'].includes(v),
  bpl: (v) => typeof v === 'boolean',
  ownsLand: (v) => typeof v === 'boolean',
  occupation: (v) => ['farmer', 'daily-wage', 'weaver', 'other'].includes(v),
  disability: (v) => typeof v === 'boolean',
  incomeTaxPayer: (v) => typeof v === 'boolean',
  govtEmployee: (v) => typeof v === 'boolean',
  ownsHouse: (v) => typeof v === 'boolean',
  daughterMarriage: (v) => v === true,
  community: (v) => ['sc', 'st', 'bc', 'minority', 'oc'].includes(v),
  mgnrega: (v) => typeof v === 'boolean',
};

const PROMPT = `You extract facts from a person's spoken description (Telugu, Hindi, English or mixed) for a welfare-scheme eligibility check in Telangana, India.
Return ONLY a JSON object. Include a key only if the speaker clearly stated it. Never guess.
Keys and allowed values:
age (integer years), gender ("female"|"male"|"transgender"), maritalStatus ("widow"|"married"|"not-widow"),
rationCard ("white"|"pink"|"none"), bpl (true if white/BPL/Antyodaya card or clearly below poverty line),
ownsLand (boolean), occupation ("farmer"|"daily-wage"|"weaver"|"other"), disability (boolean),
incomeTaxPayer (boolean), govtEmployee (boolean), ownsHouse (true if the family owns a pucca house, false if renting or in a hut),
daughterMarriage (true only if a daughter's marriage is mentioned), community ("sc"|"st"|"bc"|"minority"|"oc", only if stated),
mgnrega (true if a family member works under MGNREGA / Upadhi Hami / has a job card).
Transcript: `;

const enabled = () => Boolean(process.env.GEMINI_API_KEY);

function validate(raw) {
  const out = {};
  for (const [k, check] of Object.entries(ALLOWED)) {
    if (raw && raw[k] !== undefined && check(raw[k])) out[k] = raw[k];
  }
  return out;
}

async function llmExtract(transcript, { timeoutMs = 8000, fetchImpl = globalThis.fetch } = {}) {
  if (!enabled()) return { ok: false, reason: 'key-not-set', profile: {} };
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: PROMPT + JSON.stringify(String(transcript).slice(0, 2000)) }] }],
        generationConfig: { temperature: 0, responseMimeType: 'application/json' },
      }),
    });
    if (!res.ok) return { ok: false, reason: `http-${res.status}`, profile: {} };
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    return { ok: true, profile: validate(JSON.parse(text)) };
  } catch (err) {
    return { ok: false, reason: err.name === 'AbortError' ? 'timeout' : 'error', profile: {} };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { llmExtract, validate, enabled };

// Deterministic eligibility engine. The LLM (if any) only extracts facts;
// every eligibility decision is made here, from rules in schemes.js.
//
// Status per scheme:
//   likely - every rule is satisfied by known facts
//   maybe  - nothing contradicts, but some facts are missing (or the scheme has a known caveat)
//   no     - at least one known fact contradicts a rule

const { schemes } = require('./schemes');

// Fields we can ask about, in tie-break order.
const ASKABLE = ['age', 'bpl', 'maritalStatus', 'ownsLand', 'occupation', 'disability', 'ownsHouse', 'mgnrega'];

function checkRule(rule, profile) {
  const v = profile[rule.field];
  if (v === undefined || v === null || v === 'unknown') {
    // Exclusion rules ("not an income-tax payer") are assumed satisfied when unknown,
    // and reported as assumptions rather than blocking the answer.
    if (rule.op === 'neq') return { state: 'assumed', rule };
    return { state: 'unknown', rule };
  }
  let ok;
  switch (rule.op) {
    case 'eq': ok = v === rule.value; break;
    case 'neq': ok = v !== rule.value; break;
    case 'gte': ok = Number(v) >= rule.value; break;
    case 'between': ok = Number(v) >= rule.value[0] && Number(v) <= rule.value[1]; break;
    case 'in': ok = rule.value.includes(v); break;
    default: throw new Error(`unknown operator ${rule.op}`);
  }
  return { state: ok ? 'pass' : 'fail', rule };
}

function checkAll(rules, profile) {
  const checks = rules.map((r) => checkRule(r, profile));
  const failed = checks.filter((c) => c.state === 'fail');
  const unknown = checks.filter((c) => c.state === 'unknown');
  let status = 'likely';
  if (failed.length) status = 'no';
  else if (unknown.length) status = 'maybe';
  return { status, checks };
}

const RANK = { likely: 2, maybe: 1, no: 0 };

function evaluateScheme(scheme, profile) {
  let result;
  if (scheme.anyOf) {
    // Several independent routes to eligibility: take the best one.
    const branches = scheme.anyOf.map((branch) => {
      const r = checkAll(branch.rules, profile);
      if (branch.cap && r.status === 'likely') r.status = branch.cap;
      return r;
    });
    branches.sort((a, b) => RANK[b.status] - RANK[a.status]);
    const best = branches[0];
    const allChecks = branches.flatMap((b) => b.checks);
    result = {
      status: best.status,
      checks: best.status === 'no' ? allChecks : best.checks,
      unknownFields: best.status === 'maybe' ? [...new Set(allChecks.filter((c) => c.state === 'unknown').map((c) => c.rule.field))] : [],
    };
  } else {
    const r = checkAll(scheme.rules, profile);
    result = { status: r.status, checks: r.checks, unknownFields: r.checks.filter((c) => c.state === 'unknown').map((c) => c.rule.field) };
  }
  // Some entries only make sense when a fact was actually said (e.g. "no ration card",
  // "my daughter's wedding"). Until then they are hidden, not offered as a guess.
  const hidden = (scheme.onlyIfKnown || []).some((f) => profile[f] === undefined || profile[f] === null || profile[f] === 'unknown');
  if (hidden) result.status = 'no';
  if (scheme.capStatus && result.status === 'likely') result.status = scheme.capStatus;

  return {
    id: scheme.id,
    status: result.status,
    met: result.checks.filter((c) => c.state === 'pass').map((c) => c.rule.why),
    failed: result.checks.filter((c) => c.state === 'fail').map((c) => c.rule.why),
    missing: result.checks.filter((c) => c.state === 'unknown').map((c) => c.rule.why),
    assumed: result.checks.filter((c) => c.state === 'assumed').map((c) => c.rule.why),
    unknownFields: hidden ? [] : result.unknownFields,
    hidden,
  };
}

// Pick the single most useful follow-up question: the unknown field that
// blocks the most schemes which are still possible.
function nextQuestion(results, profile, alreadyAsked = []) {
  const counts = {};
  for (const r of results) {
    if (r.status === 'no') continue;
    for (const f of r.unknownFields) counts[f] = (counts[f] || 0) + 1;
  }
  // Marital status only matters for widow schemes; skip if clearly male.
  if (profile.gender === 'male') delete counts.maritalStatus;
  // Don't ask about a white card right after they said they have no card.
  if (profile.rationCard === 'none') delete counts.bpl;
  // Occupation only matters if they own land.
  if (profile.ownsLand === false) delete counts.occupation;
  // MGNREGA work only matters for landless families.
  if (profile.ownsLand !== false) delete counts.mgnrega;
  const candidates = ASKABLE.filter((f) => counts[f] && !alreadyAsked.includes(f));
  if (!candidates.length) return null;
  candidates.sort((a, b) => counts[b] - counts[a] || ASKABLE.indexOf(a) - ASKABLE.indexOf(b));
  return candidates[0];
}

function evaluate(profile, alreadyAsked = []) {
  const p = { state: 'telangana', ...profile }; // prototype is scoped to Telangana
  const results = schemes.map((s) => evaluateScheme(s, p));
  results.sort((a, b) => RANK[b.status] - RANK[a.status]);
  return { results, nextQuestion: nextQuestion(results, p, alreadyAsked) };
}

module.exports = { evaluate, evaluateScheme, checkRule };

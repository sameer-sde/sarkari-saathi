// Rule-based profile extractor for Telugu, Hindi, English and code-mixed speech.
//
// Works with zero API keys. Input is a speech transcript (native script,
// romanised, or mixed). Output is a partial profile plus a confidence for each
// field. Numbers are always marked low-confidence so the UI reads them back
// ("Did you say 52?") before they are used.

const NATIVE_DIGITS = {
  '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9',
  '౦': '0', '౧': '1', '౨': '2', '౩': '3', '౪': '4', '౫': '5', '౬': '6', '౭': '7', '౮': '8', '౯': '9',
};

const EN_UNITS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
const EN_TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const EN_TEENS = { ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 };

const TE_TENS = { 'ఇరవై': 20, 'ముప్పై': 30, 'నలభై': 40, 'యాభై': 50, 'అరవై': 60, 'డెబ్బై': 70, 'ఎనభై': 80, 'తొంభై': 90 };
const TE_UNITS = { 'ఒకటి': 1, 'రెండు': 2, 'మూడు': 3, 'నాలుగు': 4, 'ఐదు': 5, 'ఆరు': 6, 'ఏడు': 7, 'ఎనిమిది': 8, 'తొమ్మిది': 9 };
const TE_TENS_RE = Object.keys(TE_TENS).join('|');
const TE_UNITS_RE = Object.keys(TE_UNITS).join('|');

function normalise(text) {
  // Drop the Devanagari nukta so "गुज़र" and "गुजर", "ज़मीन" and "जमीन" match the same patterns.
  let t = String(text || '').normalize('NFC').replace(/\u093C/g, '').toLowerCase();
  // Telugu number words -> digits ("అరవై ఐదు" -> "65", "అరవై" -> "60").
  t = t.replace(new RegExp(`(${TE_TENS_RE})\\s*(${TE_UNITS_RE})`, 'g'), (_, a, b) => String(TE_TENS[a] + TE_UNITS[b]));
  t = t.replace(new RegExp(`(${TE_TENS_RE})`, 'g'), (w) => String(TE_TENS[w]));
  t = t.replace(/[०-९౦-౯]/g, (d) => NATIVE_DIGITS[d] || d);
  // English number words -> digits ("fifty two" -> "52", "fifty-two" -> "52")
  t = t.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[\s-]+(one|two|three|four|five|six|seven|eight|nine)\b/g,
    (_, a, b) => String(EN_TENS[a] + EN_UNITS[b]));
  t = t.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b/g, (w) => String(EN_TENS[w]));
  t = t.replace(/\b(ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)\b/g, (w) => String(EN_TEENS[w]));
  return t.replace(/\s+/g, ' ').trim();
}

const any = (t, patterns) => patterns.some((p) => (p instanceof RegExp ? p.test(t) : t.includes(p)));

// --- keyword banks -----------------------------------------------------------

const AGE_WORDS = [
  'age', 'aged', 'years', 'year old', 'yrs', 'yr',
  'saal', 'sal ', 'baras', 'varsh', 'umar', 'umr', 'उम्र', 'साल', 'वर्ष', 'बरस',
  'ఏళ్ళు', 'ఏళ్లు', 'ఏండ్లు', 'సంవత్సరాలు', 'వయస్సు', 'వయసు', 'vayasu', 'yellu', 'endlu', 'samvatsaralu',
];
const NON_AGE_UNITS = /^\s*(acre|acres|ఎకరా|ఎకరాలు|एकड़|ekar|ekaram|rs|rupees|रुपये|రూపాయలు|thousand|hazaar|hazar|हजार|వేలు|lakh|लाख|లక్ష|percent|%|kg|kilo)/;

const WIDOW = [
  'widow', 'husband died', 'husband passed', 'husband is no more', 'husband expired', 'lost my husband', 'husband death',
  'vidhwa', 'vidhva', 'विधवा', 'pati ki maut', 'pati guzar', 'pati gujar', 'पति गुजर', 'पति की मौत', 'पति का देहांत', 'pati nahi rahe', 'पति नहीं रहे',
  'వితంతువు', 'భర్త చనిపోయారు', 'భర్త చనిపోయాడు', 'భర్త మరణించారు', 'భర్త లేరు', 'bharta chanipoyaru', 'bharta chanipoyadu', 'husband chanipoyaru', 'husband chanipoyadu', 'aayana chanipoyaru',
  // Code-mixed: "naa husband last year chanipoyaru", "mere pati pichle saal guzar gaye"
  /(husband|bharta|భర్త|aayana|ayana|ఆయన|maa vaaru|maa varu|మా వారు|pati|पति).{0,40}(chanipoy|చనిపోయ|పోయారు|poyaru|died|passed away|expired|guzar|gujar|गुजर|मौत|मृत्यु|देहांत|maut|mrityu|dehant|nahi rahe|नहीं रहे|మరణ|no more)/,
];
const MARRIED = ['married', 'my husband is alive', 'husband is alive', 'shaadi', 'शादीशुदा', 'పెళ్లి అయింది', 'pelli ayindi'];
const FEMALE = ['woman', 'female', 'lady', 'mahila', 'महिला', 'aurat', 'stree', 'మహిళ', 'ఆడ', 'my husband', 'mera pati', 'mere pati', 'మా ఆయన', 'naa bharta', 'నా భర్త'];
const MALE = ['i am a man', 'male', 'purush', 'पुरुष', 'my wife', 'meri patni', 'मेरी पत्नी', 'నా భార్య', 'naa bharya', 'magavadu'];

const WHITE_CARD = [
  'white ration', 'white card', 'bpl', 'below poverty', 'antyodaya', 'aay card', 'food security card',
  'safed ration', 'safed card', 'सफेद राशन', 'सफेद कार्ड', 'बीपीएल', 'अंत्योदय', 'गरीबी रेखा',
  'తెల్ల రేషన్', 'తెల్ల కార్డు', 'తెల్ల కార్డ్', 'tella ration', 'tella card', 'ఆహార భద్రత కార్డు', 'అంత్యోదయ',
];
const NOT_BPL = ['pink ration', 'pink card', 'apl', 'above poverty', 'गुलाबी कार्ड', 'పింక్ కార్డు', 'గులాబీ కార్డు'];
const NO_RATION = [
  'no ration card', "don't have ration card", "don't have a ration card", 'do not have a ration card', 'without ration card',
  'ration card nahi', 'ration card nahin', 'राशन कार्ड नहीं', 'రేషన్ కార్డు లేదు', 'రేషన్ కార్డ్ లేదు', 'ration card ledu', 'ration card ledhu',
  // Negation must follow the card directly ("ration card ledu"), so "white ration card and no land" is not misread.
  /(ration card|राशन कार्ड|రేషన్ కార్డు?)\s*(hi |bhi )?(nahi|nahin|नहीं|ledu|ledhu|లేదు)/,
];

const LAND_NO = [
  'no land', "don't own land", 'do not own land', 'landless', 'no farm', 'not own any land', "don't have land", 'do not have land', 'no own land',
  'zameen nahi', 'jameen nahi', 'zamin nahi', 'khet nahi', 'जमीन नहीं', 'ज़मीन नहीं', 'खेत नहीं', 'भूमिहीन',
  'భూమి లేదు', 'పొలం లేదు', 'బూమి లేదు', 'bhoomi ledu', 'polam ledu', 'land ledu', 'land ledhu',
  /\b(no|don't have|do not have|dont have|not have|without)\s+(any\s+)?(land|farm|field)/,
  /(zameen|jameen|zamin|khet|bhoomi|polam|భూమి|పొలం|జమీన్|जमीन|ज़मीन|खेत|land).{0,15}(nahi|नहीं|ledu|ledhu|లేదు)/,
];
const LAND_YES = [
  'own land', 'have land', 'farm land', 'my land', 'my farm', 'acre', 'pattadar',
  'zameen hai', 'jameen hai', 'khet hai', 'जमीन है', 'ज़मीन है', 'खेत है', 'एकड़',
  'భూమి ఉంది', 'పొలం ఉంది', 'ఎకరా', 'ఎకరాలు', 'bhoomi undi', 'polam undi', 'land undi', 'ekaram',
];

const FARMER = ['farmer', 'farming', 'agriculture', 'cultivat', 'kisan', 'kheti', 'किसान', 'खेती', 'రైతు', 'వ్యవసాయం', 'raithu', 'rythu', 'vyavasayam'];
const DAILY_WAGE = ['daily wage', 'daily-wage', 'labour', 'labor', 'coolie', 'mazdoor', 'majdoor', 'मजदूर', 'मज़दूर', 'दिहाड़ी', 'కూలీ', 'కూలి', 'kooli', 'cooli pani'];
const WEAVER = ['weaver', 'handloom', 'bunkar', 'बुनकर', 'చేనేత', 'chenetha'];

const DISABILITY_YES = [
  'disabled', 'disability', 'handicap', 'differently abled', 'blind', 'deaf', 'cannot walk', "can't walk", 'sadarem',
  'viklang', 'divyang', 'विकलांग', 'दिव्यांग', 'अंधा', 'नेत्रहीन',
  'వికలాంగ', 'దివ్యాంగ', 'అంధ', 'గుడ్డి', 'vikalanga', 'guddi', 'sadaram', 'సదరం', 'చెవిటి', 'కుంటి',
];
const DISABILITY_NO = [
  'no disability', 'not disabled', 'विकलांग नहीं', 'వైకల్యం లేదు',
  /\b(don't|do not|dont|doesn't|does not)\s+have\s+(a\s+|any\s+)?(disability|handicap)/,
  /(viklang|divyang|विकलांग|दिव्यांग)\s*(nahi|नहीं)/,
];

// Housing: a family that rents or lives in a hut does not own a pucca house.
const HOUSE_NO = [
  'rented house', 'rent house', 'on rent', 'live on rent', 'rented', 'tenant', 'no house', "don't have a house", 'do not have a house', 'no own house', /\bhut\b/,
  'kiraya', 'kiraye', 'किराये', 'किराए', 'किरायेदार', 'ghar nahi', 'घर नहीं', 'jhopdi', 'झोपडी', 'kachcha ghar', 'कच्चा घर',
  'అద్దె ఇల్లు', 'అద్దెకు', 'adde illu', 'addeku', 'ఇల్లు లేదు', 'illu ledu', 'sontha illu ledu', 'సొంత ఇల్లు లేదు', 'గుడిసె', 'gudise', 'పూరి గుడిసె',
];
const HOUSE_YES = ['own house', 'my own house', 'pucca house', 'apna ghar', 'अपना घर', 'pakka ghar', 'पक्का घर', 'సొంత ఇల్లు', 'sontha illu', 'pakka illu', 'పక్కా ఇల్లు'];

// A daughter's marriage, said in any of the three languages.
const DAUGHTER_MARRIAGE = [
  'kalyana lakshmi', 'kalyana laxmi', 'shaadi mubarak', 'shadi mubarak', 'కళ్యాణ లక్ష్మి', 'షాదీ ముబారక్', 'कल्याण लक्ष्मी', 'शादी मुबारक',
  /(daughter|beti|बेटी|ladki|लडकी|కూతురు|కూతురి|kuthuru|kuturu|ammayi|అమ్మాయి).{0,30}(marriage|wedding|shaadi|shadi|शादी|vivah|विवाह|pelli|పెళ్లి|పెళ్ళి)/,
];

// Community, only ever used for the scheme it decides (Kalyana Lakshmi / Shaadi Mubarak).
const COMMUNITY = [
  ['minority', ['muslim', 'christian', 'minority', 'मुस्लिम', 'मुसलमान', 'ईसाई', 'अल्पसंख्यक', 'ముస్లిం', 'క్రైస్తవ', 'మైనారిటీ']],
  ['st', [/\bst\b/, 'scheduled tribe', 'tribal', 'adivasi', 'lambada', 'banjara', 'koya', 'gond', 'आदिवासी', 'अनुसूचित जनजाति', 'గిరిజన', 'లంబాడ', 'బంజారా', 'కోయ']],
  ['sc', [/\bsc\b/, 'scheduled caste', 'dalit', 'madiga', 'दलित', 'अनुसूचित जाति', 'ఎస్సీ', 'మాదిగ', 'దళిత']],
  ['bc', [/\b(bc|obc|ebc)\b/, 'backward class', 'pichda', 'पिछड', 'బీసీ', 'వెనుకబడిన']],
  ['oc', [/\boc\b/, 'general category', 'forward caste', 'ఓసీ']],
];

// MGNREGA (Upadhi Hami) work.
const MGNREGA_NO = [/(job card|जॉब कार्ड|జాబ్ కార్డు?).{0,10}(nahi|नहीं|ledu|లేదు)/, /\bno job card\b/];
const MGNREGA_YES = ['nrega', 'mgnrega', 'manrega', 'narega', 'job card', 'upadhi hami', 'upadi hami', 'ఉపాధి హామీ', 'ఉపాధి పని', 'मनरेगा', 'नरेगा', 'जॉब कार्ड', '100 days work'];

const TRANSGENDER = ['transgender', 'third gender', 'kinnar', 'किन्नर', 'hijra', 'ట్రాన్స్‌జెండర్', 'హిజ్రా'];

const INCOME_TAX_YES = ['pay income tax', 'paid income tax', 'income tax payer', 'file itr', 'आयकर देते', 'ఇన్‌కమ్ ట్యాక్స్ కడతాం'];
const GOVT_JOB_YES = ['government job', 'govt job', 'government employee', 'govt employee', 'sarkari naukri', 'सरकारी नौकरी', 'ప్రభుత్వ ఉద్యోగం'];
const GOVT_JOB_NO = ['no government job', 'no govt job', 'not a government employee', 'sarkari naukri nahi', 'सरकारी नौकरी नहीं', 'ప్రభుత్వ ఉద్యోగం లేదు'];

const TELANGANA = [
  'telangana', 'तेलंगाना', 'తెలంగాణ', 'hyderabad', 'हैदराबाद', 'హైదరాబాద్', 'warangal', 'వరంగల్', 'karimnagar', 'కరీంనగర్',
  'nizamabad', 'నిజామాబాద్', 'khammam', 'ఖమ్మం', 'nalgonda', 'నల్గొండ', 'mahabubnagar', 'మహబూబ్‌నగర్', 'adilabad', 'ఆదిలాబాద్',
  'medak', 'మెదక్', 'rangareddy', 'రంగారెడ్డి', 'siddipet', 'సిద్దిపేట', 'jagtial', 'జగిత్యాల', 'mulugu', 'ములుగు', 'vikarabad', 'వికారాబాద్',
];

// Short spoken answers to a follow-up question ("yes", "haan", "avunu").
const YES = /^(yes|yeah|yep|haan|han|ha|haa|ji haan|हाँ|हां|जी हाँ|avunu|avnu|aunu|అవును|ఔను|undi|ఉంది|hai|है)\b/;
const NO = /^(no|nope|nahi|nahin|na|नहीं|nahi hai|ledu|ledhu|లేదు|kaadu|కాదు)\b/;

// --- field extractors --------------------------------------------------------

// Words that mark a number as someone else's age ("mera beta 25 saal ka").
const OTHER_PERSON = /(son|daughter|child|children|kid|grandson|granddaughter|beta|beti|bachcha|bachche|बेटा|बेटी|बच्चा|బాబు|పాప|కొడుకు|కూతురు|koduku|kuthuru|pillalu|పిల్లలు)\s*(is|ki|ka|ke|की|का|के|ki umar|ku|కి)?\s*$/;
// Words after a number that make it a duration, not an age ("2 years ago", "2 years ayindi").
const DURATION_AFTER = /^\s*(years?|yrs?|saal|sal|yellu|endlu|ఏళ్ళు|ఏళ్లు|సంవత్సరాలు|साल|वर्ष)?\s*(ago|back|before|ayindi|aindi|అయింది|pehle|पहले|se|से|kritam|క్రితం)/;

function extractAge(t) {
  const nums = [...t.matchAll(/\d{1,3}/g)].map((m) => ({ value: Number(m[0]), index: m.index, end: m.index + m[0].length }));
  const plausible = nums.filter((n) => {
    if (n.value < 1 || n.value > 110) return false;
    const after = t.slice(n.end, n.end + 16);
    const before = t.slice(Math.max(0, n.index - 18), n.index);
    if (NON_AGE_UNITS.test(after)) return false;     // 3 acres, 8000 rupees
    if (DURATION_AFTER.test(after)) return false;    // 2 years ago
    if (OTHER_PERSON.test(before)) return false;     // my son 25
    return true;
  });
  // 1. The speaker's own age: "I am 52", "main 59 ki hoon", "naaku 52", "meri umar 52", "naa vayasu 52".
  const own = t.match(/(?:^|[\s,.;:!?])(?:i am|i'm|im|i’m|main|मैं|naaku|నాకు|nenu|నేను|meri umar|meri umr|मेरी उम्र|naa vayasu|నా వయస్సు|నా వయసు|vayasu|వయస్సు|age|umar|उम्र)\s*(?:is\s*|hai\s*|:\s*)?(\d{1,3})\b/);
  if (own && Number(own[1]) >= 1 && Number(own[1]) <= 110 && plausible.some((n) => n.value === Number(own[1]))) return Number(own[1]);
  // 2. A number sitting next to an age word.
  for (const n of plausible) {
    const window = t.slice(Math.max(0, n.index - 25), n.end + 25);
    if (any(window, AGE_WORDS)) return n.value;
  }
  // 3. A lone plausible number is probably the age, but stays low-confidence.
  if (plausible.length === 1 && plausible[0].value >= 15) return plausible[0].value;
  return undefined;
}

function extractProfile(text) {
  const t = normalise(text);
  const profile = {};
  const confidence = {};
  const set = (field, value, conf = 'high') => { profile[field] = value; confidence[field] = conf; };

  const age = extractAge(t);
  if (age !== undefined) set('age', age, 'low'); // numbers are always confirmed

  // "My daughter's marriage" is about the daughter, not the speaker's own marital status.
  const daughterWedding = any(t, DAUGHTER_MARRIAGE);
  if (daughterWedding) set('daughterMarriage', true);

  if (any(t, WIDOW)) {
    set('maritalStatus', 'widow');
    set('gender', 'female');
  } else if (!daughterWedding && any(t, MARRIED)) {
    set('maritalStatus', 'married', 'low');
  }
  if (profile.gender === undefined) {
    if (any(t, TRANSGENDER)) set('gender', 'transgender');
    else if (any(t, FEMALE)) set('gender', 'female', 'low');
    else if (any(t, MALE)) set('gender', 'male', 'low');
  }

  // Having no card does not mean the family is not poor, so BPL stays unknown.
  // Card colours are used inconsistently, so a "pink" card is recorded but BPL is asked.
  // An explicit white/BPL card wins over any negation elsewhere in the sentence.
  if (any(t, WHITE_CARD)) {
    set('rationCard', 'white'); set('bpl', true);
  } else if (any(t, NO_RATION)) {
    set('rationCard', 'none');
  } else if (any(t, NOT_BPL)) {
    set('rationCard', 'pink', 'low');
  }

  if (any(t, LAND_NO)) set('ownsLand', false);
  else if (any(t, LAND_YES)) set('ownsLand', true);

  if (any(t, FARMER)) set('occupation', 'farmer');
  else if (any(t, DAILY_WAGE)) set('occupation', 'daily-wage');
  else if (any(t, WEAVER)) set('occupation', 'weaver');

  if (any(t, DISABILITY_NO)) set('disability', false);
  else if (any(t, DISABILITY_YES)) set('disability', true);

  if (any(t, INCOME_TAX_YES)) set('incomeTaxPayer', true);
  if (any(t, GOVT_JOB_NO)) set('govtEmployee', false);
  else if (any(t, GOVT_JOB_YES)) set('govtEmployee', true);

  if (any(t, HOUSE_NO)) set('ownsHouse', false);
  else if (any(t, HOUSE_YES)) set('ownsHouse', true);

  for (const [value, words] of COMMUNITY) {
    if (any(t, words)) { set('community', value); break; }
  }

  if (any(t, MGNREGA_NO)) set('mgnrega', false);
  else if (any(t, MGNREGA_YES)) set('mgnrega', true);

  if (any(t, TELANGANA)) set('state', 'telangana');

  return { profile, confidence, normalised: t };
}

// Interprets a short spoken answer to a specific yes/no question.
function parseYesNo(text) {
  const t = normalise(text);
  if (NO.test(t)) return false;
  if (YES.test(t)) return true;
  return undefined;
}

// Answer to a follow-up question about one field: try yes/no first, then full extraction.
function answerFollowUp(field, text) {
  const t = normalise(text);
  if (field === 'age') {
    const age = extractAge(t);
    return age === undefined ? {} : { age };
  }
  const full = extractProfile(t).profile;
  if (full[field] !== undefined) {
    const out = { [field]: full[field] };
    if (field === 'bpl' && full.rationCard) out.rationCard = full.rationCard;
    return out;
  }
  const yn = parseYesNo(t);
  if (yn === undefined) return {};
  switch (field) {
    case 'bpl': return { bpl: yn, rationCard: yn ? 'white' : 'unknown' };
    case 'maritalStatus': return { maritalStatus: yn ? 'widow' : 'not-widow' };
    case 'occupation': return { occupation: yn ? 'farmer' : 'other' };
    default: return { [field]: yn };
  }
}

module.exports = { extractProfile, answerFollowUp, parseYesNo, normalise };

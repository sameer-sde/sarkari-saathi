// Spoken and displayed phrases in Telugu, Hindi and English.
// Sentences are kept short (well under 25 words) so they are easy to hear.

const { schemes } = require('./schemes');

const QUESTIONS = {
  age: {
    en: 'How old are you?',
    hi: 'आपकी उम्र कितनी है?',
    te: 'మీ వయస్సు ఎంత?',
  },
  bpl: {
    en: 'Do you have a white ration card?',
    hi: 'क्या आपके पास सफेद राशन कार्ड है?',
    te: 'మీ దగ్గర తెల్ల రేషన్ కార్డు ఉందా?',
  },
  maritalStatus: {
    en: 'Are you a widow?',
    hi: 'क्या आप विधवा हैं?',
    te: 'మీరు వితంతువా?',
  },
  ownsLand: {
    en: 'Do you or your family own any farm land?',
    hi: 'क्या आपके या आपके परिवार के पास खेती की ज़मीन है?',
    te: 'మీకు లేదా మీ కుటుంబానికి పొలం ఉందా?',
  },
  occupation: {
    en: 'Is farming your family’s main work?',
    hi: 'क्या खेती आपके परिवार का मुख्य काम है?',
    te: 'వ్యవసాయమే మీ కుటుంబం ప్రధాన పనా?',
  },
  disability: {
    en: 'Do you have a disability certificate?',
    hi: 'क्या आपके पास दिव्यांगता प्रमाणपत्र है?',
    te: 'మీకు వికలాంగుల సర్టిఫికెట్ ఉందా?',
  },
};

const STATUS = {
  likely: { en: 'Likely eligible', hi: 'संभवतः पात्र', te: 'అర్హత ఉండే అవకాశం ఉంది' },
  maybe: { en: 'Maybe – check at the office', hi: 'शायद – कार्यालय में पूछें', te: 'బహుశా – కార్యాలయంలో అడగండి' },
  no: { en: 'Not eligible on these details', hi: 'इन जानकारी के आधार पर पात्र नहीं', te: 'ఈ వివరాల ప్రకారం అర్హత లేదు' },
};

const FIELD_LABELS = {
  age: { en: 'Age', hi: 'उम्र', te: 'వయస్సు' },
  gender: { en: 'Gender', hi: 'लिंग', te: 'లింగం' },
  maritalStatus: { en: 'Marital status', hi: 'वैवाहिक स्थिति', te: 'వైవాహిక స్థితి' },
  rationCard: { en: 'Ration card', hi: 'राशन कार्ड', te: 'రేషన్ కార్డు' },
  bpl: { en: 'BPL household', hi: 'BPL परिवार', te: 'BPL కుటుంబం' },
  ownsLand: { en: 'Owns farm land', hi: 'खेती की ज़मीन', te: 'పొలం ఉంది' },
  occupation: { en: 'Work', hi: 'काम', te: 'పని' },
  disability: { en: 'Disability', hi: 'दिव्यांगता', te: 'వైకల్యం' },
  incomeTaxPayer: { en: 'Pays income tax', hi: 'आयकर देते हैं', te: 'ఆదాయపు పన్ను కడతారు' },
  govtEmployee: { en: 'Government job in family', hi: 'परिवार में सरकारी नौकरी', te: 'కుటుంబంలో ప్రభుత్వ ఉద్యోగం' },
  state: { en: 'State', hi: 'राज्य', te: 'రాష్ట్రం' },
};

const VALUES = {
  true: { en: 'Yes', hi: 'हाँ', te: 'అవును' },
  false: { en: 'No', hi: 'नहीं', te: 'లేదు' },
  widow: { en: 'Widow', hi: 'विधवा', te: 'వితంతువు' },
  'not-widow': { en: 'Not a widow', hi: 'विधवा नहीं', te: 'వితంతువు కాదు' },
  married: { en: 'Married', hi: 'विवाहित', te: 'వివాహితులు' },
  female: { en: 'Female', hi: 'महिला', te: 'స్త్రీ' },
  male: { en: 'Male', hi: 'पुरुष', te: 'పురుషుడు' },
  white: { en: 'White (BPL)', hi: 'सफेद (BPL)', te: 'తెల్ల కార్డు (BPL)' },
  pink: { en: 'Pink (not BPL)', hi: 'गुलाबी (BPL नहीं)', te: 'పింక్ (BPL కాదు)' },
  none: { en: 'No card', hi: 'कार्ड नहीं', te: 'కార్డు లేదు' },
  farmer: { en: 'Farmer', hi: 'किसान', te: 'రైతు' },
  'daily-wage': { en: 'Daily-wage work', hi: 'दिहाड़ी मज़दूरी', te: 'కూలి పని' },
  weaver: { en: 'Weaver', hi: 'बुनकर', te: 'చేనేత' },
  other: { en: 'Other', hi: 'अन्य', te: 'ఇతర' },
  telangana: { en: 'Telangana', hi: 'तेलंगाना', te: 'తెలంగాణ' },
};

const PHRASES = {
  welcome: {
    en: 'Tell me about yourself and your family. Take your time.',
    hi: 'अपने और अपने परिवार के बारे में बताइए। आराम से बोलिए।',
    te: 'మీ గురించి, మీ కుటుంబం గురించి చెప్పండి. నెమ్మదిగా చెప్పండి.',
  },
  confirmPrefix: { en: 'I understood:', hi: 'मैंने समझा:', te: 'నాకు అర్థమైంది:' },
  confirmSuffix: { en: 'Is that right?', hi: 'क्या यह सही है?', te: 'ఇది సరైనదేనా?' },
  ageReadback: { en: 'Did you say you are {age}?', hi: 'क्या आपने कहा कि आपकी उम्र {age} है?', te: 'మీ వయస్సు {age} అని చెప్పారా?' },
  nothingHeard: {
    en: "I didn't hear anything. Please tap and speak again.",
    hi: 'मुझे कुछ सुनाई नहीं दिया। कृपया फिर से दबाकर बोलिए।',
    te: 'నాకు ఏమీ వినిపించలేదు. మళ్ళీ నొక్కి మాట్లాడండి.',
  },
  greeting: {
    en: "I'm here to help! Tell me your age, your family situation and what ration card you have.",
    hi: 'मैं आपकी मदद के लिए हूँ! अपनी उम्र, परिवार की स्थिति और कौन सा राशन कार्ड है, बताइए।',
    te: 'నేను మీకు సహాయం చేయడానికి ఉన్నాను! మీ వయస్సు, కుటుంబ పరిస్థితి, మీ రేషన్ కార్డు ఏదో చెప్పండి.',
  },
  notUnderstood: {
    en: 'Sorry, I could not understand. Please say it again, closer to the phone.',
    hi: 'माफ़ कीजिए, समझ नहीं आया। फ़ोन के पास आकर फिर से बोलिए।',
    te: 'క్షమించండి, అర్థం కాలేదు. ఫోన్ దగ్గరగా మళ్ళీ చెప్పండి.',
  },
  noneLikely: {
    en: 'I could not find a scheme you clearly qualify for. Please ask at your nearest MeeSeva centre.',
    hi: 'मुझे कोई योजना नहीं मिली जिसके लिए आप साफ़ तौर पर पात्र हों। नज़दीकी MeeSeva केंद्र पर पूछें।',
    te: 'మీకు స్పష్టంగా అర్హత ఉన్న పథకం కనిపించలేదు. దగ్గరలోని మీసేవ కేంద్రంలో అడగండి.',
  },
  likelyIntro: { en: 'You may get:', hi: 'आपको मिल सकता है:', te: 'మీకు రావచ్చు:' },
  maybeIntro: { en: 'Also check at the office about:', hi: 'कार्यालय में इनके बारे में भी पूछें:', te: 'వీటి గురించి కూడా కార్యాలయంలో అడగండి:' },
  bring: { en: 'Bring your Aadhaar and ration card to MeeSeva.', hi: 'आधार और राशन कार्ड लेकर MeeSeva जाइए।', te: 'ఆధార్, రేషన్ కార్డు తీసుకుని మీసేవకు వెళ్ళండి.' },
  notSure: {
    en: "I'm not sure about some of these. Please confirm at your nearest MeeSeva centre.",
    hi: 'इनमें से कुछ के बारे में मैं पक्का नहीं हूँ। नज़दीकी MeeSeva केंद्र पर पुष्टि करें।',
    te: 'వీటిలో కొన్నింటి గురించి నాకు ఖచ్చితంగా తెలియదు. దగ్గరలోని మీసేవ కేంద్రంలో నిర్ధారించుకోండి.',
  },
};

const pick = (obj, lang) => (obj && (obj[lang] || obj.en)) || '';

function phrase(key, lang, vars = {}) {
  return pick(PHRASES[key], lang).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

function describeValue(field, value, lang) {
  if (field === 'age') return String(value);
  return pick(VALUES[String(value)], lang) || String(value);
}

// "I understood: Age 52, Widow, White (BPL). Is that right?"
function readback(profile, lang) {
  const order = ['age', 'maritalStatus', 'rationCard', 'ownsLand', 'occupation', 'disability'];
  const parts = order
    .filter((f) => profile[f] !== undefined && profile[f] !== 'unknown')
    .map((f) => `${pick(FIELD_LABELS[f], lang)}: ${describeValue(f, profile[f], lang)}`);
  if (!parts.length) return '';
  return `${phrase('confirmPrefix', lang)} ${parts.join(', ')}. ${phrase('confirmSuffix', lang)}`;
}

// Short spoken summary of results.
function summarise(results, lang) {
  const byId = Object.fromEntries(schemes.map((s) => [s.id, s]));
  const likely = results.filter((r) => r.status === 'likely').map((r) => pick(byId[r.id].name, lang));
  const maybe = results.filter((r) => r.status === 'maybe').map((r) => pick(byId[r.id].name, lang));
  if (!likely.length && !maybe.length) return phrase('noneLikely', lang);
  const out = [];
  if (likely.length) out.push(`${phrase('likelyIntro', lang)} ${likely.join('; ')}.`);
  if (maybe.length) out.push(`${phrase('maybeIntro', lang)} ${maybe.join('; ')}.`);
  if (maybe.length) out.push(phrase('notSure', lang));
  out.push(phrase('bring', lang));
  return out.join(' ');
}

module.exports = { QUESTIONS, STATUS, FIELD_LABELS, PHRASES, pick, phrase, readback, summarise, describeValue };

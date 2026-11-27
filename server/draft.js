// Drafts a short, polite application letter the user can show at the office.
// Unknown details are left as clear blanks ("________") instead of being invented.

const { schemes } = require('./schemes');
const { pick, describeValue, doc } = require('./i18n');

const BLANK = '________';

const TEMPLATES = {
  en: ({ scheme, p, date, docs, where }) => `To,
The Officer in charge,
${where}

Date: ${date}

Subject: Application for ${scheme}

Respected Sir/Madam,

I, ${p.name || BLANK}, aged ${p.age ?? BLANK}, resident of ${p.village || BLANK}, ${p.district || BLANK} district, Telangana, request you to consider my application for ${scheme}.

My details:
- Marital status: ${p.maritalStatus ? describeValue('maritalStatus', p.maritalStatus, 'en') : BLANK}
- Ration card: ${p.rationCard ? describeValue('rationCard', p.rationCard, 'en') : BLANK}
- Aadhaar number: ${BLANK}
- Bank account number: ${BLANK}

I am enclosing copies of: ${docs}.

I request you to kindly verify my details and sanction the benefit.

Thanking you,
${p.name || BLANK}
Mobile: ${BLANK}`,

  hi: ({ scheme, p, date, docs, where }) => `सेवा में,
प्रभारी अधिकारी,
${where}

दिनांक: ${date}

विषय: ${scheme} के लिए आवेदन

आदरणीय महोदय/महोदया,

मैं, ${p.name || BLANK}, उम्र ${p.age ?? BLANK}, निवासी ${p.village || BLANK}, ज़िला ${p.district || BLANK}, तेलंगाना, ${scheme} के लिए आवेदन करना चाहती/चाहता हूँ।

मेरी जानकारी:
- वैवाहिक स्थिति: ${p.maritalStatus ? describeValue('maritalStatus', p.maritalStatus, 'hi') : BLANK}
- राशन कार्ड: ${p.rationCard ? describeValue('rationCard', p.rationCard, 'hi') : BLANK}
- आधार नंबर: ${BLANK}
- बैंक खाता नंबर: ${BLANK}

संलग्न दस्तावेज़: ${docs}।

कृपया मेरी जानकारी की जाँच करके लाभ स्वीकृत करें।

धन्यवाद,
${p.name || BLANK}
मोबाइल: ${BLANK}`,

  te: ({ scheme, p, date, docs, where }) => `గౌరవనీయులైన అధికారి గారికి,
${where}

తేదీ: ${date}

విషయం: ${scheme} కోసం దరఖాస్తు

అయ్యా/అమ్మా,

నేను, ${p.name || BLANK}, వయస్సు ${p.age ?? BLANK}, ${p.village || BLANK} గ్రామం, ${p.district || BLANK} జిల్లా, తెలంగాణ నివాసిని. ${scheme} కోసం నా దరఖాస్తును పరిశీలించవలసిందిగా కోరుతున్నాను.

నా వివరాలు:
- వైవాహిక స్థితి: ${p.maritalStatus ? describeValue('maritalStatus', p.maritalStatus, 'te') : BLANK}
- రేషన్ కార్డు: ${p.rationCard ? describeValue('rationCard', p.rationCard, 'te') : BLANK}
- ఆధార్ నంబర్: ${BLANK}
- బ్యాంక్ ఖాతా నంబర్: ${BLANK}

జతచేసిన పత్రాలు: ${docs}.

దయచేసి నా వివరాలు పరిశీలించి లబ్ధిని మంజూరు చేయగలరు.

ధన్యవాదాలు,
${p.name || BLANK}
మొబైల్: ${BLANK}`,
};

function draftApplication(schemeId, profile = {}, lang = 'en') {
  const scheme = schemes.find((s) => s.id === schemeId);
  if (!scheme) throw new Error(`unknown scheme ${schemeId}`);
  const l = TEMPLATES[lang] ? lang : 'en';
  const date = new Date().toISOString().slice(0, 10);
  return TEMPLATES[l]({
    scheme: pick(scheme.name, l),
    p: profile,
    date,
    docs: scheme.documents.map((d) => doc(d, l)).join(', '),
    where: pick(scheme.whereToApply, l),
  });
}

module.exports = { draftApplication, BLANK };

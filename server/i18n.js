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
  ownsHouse: {
    en: 'Does your family own a pucca house?',
    hi: 'क्या आपके परिवार का अपना पक्का घर है?',
    te: 'మీ కుటుంబానికి సొంత పక్కా ఇల్లు ఉందా?',
  },
  mgnrega: {
    en: 'Does anyone in your family work under Upadhi Hami (MGNREGA)?',
    hi: 'क्या परिवार में कोई मनरेगा में काम करता है?',
    te: 'మీ కుటుంబంలో ఎవరైనా ఉపాధి హామీ పనికి వెళ్తారా?',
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
  ownsHouse: { en: 'Owns a pucca house', hi: 'अपना पक्का घर', te: 'సొంత పక్కా ఇల్లు' },
  daughterMarriage: { en: "Daughter's marriage", hi: 'बेटी की शादी', te: 'కూతురి పెళ్లి' },
  community: { en: 'Community', hi: 'समुदाय', te: 'సామాజిక వర్గం' },
  mgnrega: { en: 'MGNREGA work', hi: 'मनरेगा काम', te: 'ఉపాధి హామీ పని' },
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
  pink: { en: 'Pink card', hi: 'गुलाबी कार्ड', te: 'పింక్ కార్డు' },
  none: { en: 'No card', hi: 'कार्ड नहीं', te: 'కార్డు లేదు' },
  farmer: { en: 'Farmer', hi: 'किसान', te: 'రైతు' },
  'daily-wage': { en: 'Daily-wage work', hi: 'दिहाड़ी मज़दूरी', te: 'కూలి పని' },
  weaver: { en: 'Weaver', hi: 'बुनकर', te: 'చేనేత' },
  other: { en: 'Other', hi: 'अन्य', te: 'ఇతర' },
  telangana: { en: 'Telangana', hi: 'तेलंगाना', te: 'తెలంగాణ' },
  transgender: { en: 'Transgender', hi: 'ट्रांसजेंडर', te: 'ట్రాన్స్‌జెండర్' },
  sc: { en: 'SC', hi: 'SC', te: 'SC' },
  st: { en: 'ST', hi: 'ST', te: 'ST' },
  bc: { en: 'BC', hi: 'BC', te: 'BC' },
  minority: { en: 'Minority', hi: 'अल्पसंख्यक', te: 'మైనారిటీ' },
  oc: { en: 'OC / General', hi: 'सामान्य', te: 'ఓసీ' },
};

// Where to go when an application is stuck or wrongly rejected.
const GRIEVANCE = {
  state: {
    en: 'Stuck or rejected? Take your papers to Prajavani: Monday at the Collectorate or the Mandal office (10 am to 1 pm), or Tuesday and Friday at Praja Bhavan, Hyderabad. You can also file online at pgportal.gov.in.',
    hi: 'आवेदन अटका या खारिज हुआ? कागज़ लेकर प्रजावाणी जाएँ: सोमवार को कलेक्टरेट या मंडल कार्यालय (सुबह 10 से 1 बजे), या मंगलवार और शुक्रवार को प्रजा भवन, हैदराबाद। pgportal.gov.in पर ऑनलाइन शिकायत भी कर सकते हैं।',
    te: 'దరఖాస్తు ఆగిపోయిందా లేదా తిరస్కరించారా? పత్రాలతో ప్రజావాణికి వెళ్ళండి: సోమవారం కలెక్టరేట్ లేదా మండల కార్యాలయం (ఉదయం 10 నుండి 1 వరకు), లేదా మంగళ, శుక్రవారాల్లో ప్రజా భవన్, హైదరాబాద్. pgportal.gov.in లో ఆన్‌లైన్‌లో కూడా ఫిర్యాదు చేయవచ్చు.',
  },
  central: {
    en: 'Stuck or rejected? File a complaint online at pgportal.gov.in (CPGRAMS), or take your papers to Prajavani on Monday at the Collectorate or Mandal office.',
    hi: 'आवेदन अटका या खारिज हुआ? pgportal.gov.in (CPGRAMS) पर ऑनलाइन शिकायत करें, या सोमवार को कलेक्टरेट या मंडल कार्यालय में प्रजावाणी में कागज़ ले जाएँ।',
    te: 'దరఖాస్తు ఆగిపోయిందా లేదా తిరస్కరించారా? pgportal.gov.in (CPGRAMS) లో ఆన్‌లైన్ ఫిర్యాదు చేయండి, లేదా సోమవారం కలెక్టరేట్ లేదా మండల కార్యాలయంలో ప్రజావాణికి పత్రాలు తీసుకెళ్ళండి.',
  },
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


// Rule reasons, so result cards read naturally in Telugu and Hindi too.
const WHY = {
  'BPL household (white ration card / within income limit)': { hi: 'BPL परिवार (सफेद राशन कार्ड / आय सीमा के अंदर)', te: 'BPL కుటుంబం (తెల్ల రేషన్ కార్డు / ఆదాయ పరిమితిలో)' },
  'BPL household (white ration card)': { hi: 'BPL परिवार (सफेद राशन कार्ड)', te: 'BPL కుటుంబం (తెల్ల రేషన్ కార్డు)' },
  'age 18 or above': { hi: 'उम्र 18 या अधिक', te: 'వయస్సు 18 లేదా అంతకంటే ఎక్కువ' },
  'age 18 to 79': { hi: 'उम्र 18 से 79', te: 'వయస్సు 18 నుండి 79' },
  'age 40 to 79': { hi: 'उम्र 40 से 79', te: 'వయస్సు 40 నుండి 79' },
  'age 57 or above': { hi: 'उम्र 57 या अधिक', te: 'వయస్సు 57 లేదా అంతకంటే ఎక్కువ' },
  'age 60 or above': { hi: 'उम्र 60 या अधिक', te: 'వయస్సు 60 లేదా అంతకంటే ఎక్కువ' },
  'age 70 or above (any income)': { hi: 'उम्र 70 या अधिक (कोई भी आय)', te: 'వయస్సు 70 లేదా అంతకంటే ఎక్కువ (ఆదాయంతో సంబంధం లేదు)' },
  'family has no ration card yet': { hi: 'परिवार के पास अभी राशन कार्ड नहीं है', te: 'కుటుంబానికి ఇంకా రేషన్ కార్డు లేదు' },
  'family holds a food security (white / Antyodaya) ration card': { hi: 'परिवार के पास खाद्य सुरक्षा (सफेद / अंत्योदय) राशन कार्ड है', te: 'కుటుంబానికి ఆహార భద్రత (తెల్ల / అంత్యోదయ) రేషన్ కార్డు ఉంది' },
  'family owns cultivable land in its name': { hi: 'परिवार के नाम पर खेती की ज़मीन है', te: 'కుటుంబం పేరు మీద సాగు భూమి ఉంది' },
  'farming family': { hi: 'किसान परिवार', te: 'రైతు కుటుంబం' },
  'household below poverty line (white ration card)': { hi: 'गरीबी रेखा से नीचे का परिवार (सफेद राशन कार्ड)', te: 'దారిద్ర్య రేఖకు దిగువ కుటుంబం (తెల్ల రేషన్ కార్డు)' },
  'household below poverty line': { hi: 'गरीबी रेखा से नीचे का परिवार', te: 'దారిద్ర్య రేఖకు దిగువ కుటుంబం' },
  'must be a widow': { hi: 'विधवा होना ज़रूरी', te: 'వితంతువు అయి ఉండాలి' },
  'no family member is a government employee': { hi: 'परिवार में कोई सरकारी कर्मचारी नहीं', te: 'కుటుంబంలో ప్రభుత్వ ఉద్యోగి ఎవరూ లేరు' },
  'no family member paid income tax last year': { hi: 'पिछले साल परिवार में किसी ने आयकर नहीं भरा', te: 'గత సంవత్సరం కుటుంబంలో ఎవరూ ఆదాయపు పన్ను కట్టలేదు' },
  'person with a disability (40% or more, SADAREM certificate)': { hi: 'दिव्यांग व्यक्ति (40% या अधिक, SADAREM प्रमाणपत्र)', te: 'వికలాంగులు (40% లేదా అంతకంటే ఎక్కువ, సదరం సర్టిఫికెట్)' },
  'person with a disability (severe / multiple, 80% or more)': { hi: 'दिव्यांग व्यक्ति (गंभीर / बहु, 80% या अधिक)', te: 'వికలాంగులు (తీవ్ర / బహుళ, 80% లేదా అంతకంటే ఎక్కువ)' },
  'poor household – name must be on the official beneficiary list': { hi: 'गरीब परिवार – नाम आधिकारिक लाभार्थी सूची में होना चाहिए', te: 'పేద కుటుంబం – పేరు అధికారిక లబ్ధిదారుల జాబితాలో ఉండాలి' },
  'resident of Telangana': { hi: 'तेलंगाना के निवासी', te: 'తెలంగాణ నివాసి' },
  'has a white ration card (apply for one first if you have none)': { hi: 'सफेद राशन कार्ड है (नहीं है तो पहले उसका आवेदन करें)', te: 'తెల్ల రేషన్ కార్డు ఉంది (లేకపోతే ముందు దానికి దరఖాస్తు చేయండి)' },
  'for women whose husband has died': { hi: 'उन महिलाओं के लिए जिनके पति का देहांत हो गया', te: 'భర్త చనిపోయిన మహిళల కోసం' },
  'family holds a white ration card': { hi: 'परिवार के पास सफेद राशन कार्ड है', te: 'కుటుంబానికి తెల్ల రేషన్ కార్డు ఉంది' },
  'family owns no farm land': { hi: 'परिवार के पास खेती की ज़मीन नहीं', te: 'కుటుంబానికి పొలం లేదు' },
  'a family member worked under MGNREGA (job card)': { hi: 'परिवार के किसी सदस्य ने मनरेगा में काम किया (जॉब कार्ड)', te: 'కుటుంబంలో ఒకరు ఉపాధి హామీ పని చేశారు (జాబ్ కార్డు)' },
  'family does not own a pucca house': { hi: 'परिवार का अपना पक्का घर नहीं', te: 'కుటుంబానికి సొంత పక్కా ఇల్లు లేదు' },
  "a daughter's marriage in the family": { hi: 'परिवार में बेटी की शादी', te: 'కుటుంబంలో కూతురి పెళ్లి' },
  'SC, ST, BC/EBC or minority family': { hi: 'SC, ST, BC/EBC या अल्पसंख्यक परिवार', te: 'SC, ST, BC/EBC లేదా మైనారిటీ కుటుంబం' },
  'woman, girl or transgender person': { hi: 'महिला, लड़की या ट्रांसजेंडर व्यक्ति', te: 'మహిళ, బాలిక లేదా ట్రాన్స్‌జెండర్ వ్యక్తి' },
};

function why(text, lang) {
  if (lang === 'en' || !WHY[text]) return text;
  return WHY[text][lang] || text;
}

// Document names in Telugu and Hindi.
const DOCS = {
  'Aadhaar card': { hi: 'आधार कार्ड', te: 'ఆధార్ కార్డు' },
  "Husband's death certificate": { hi: 'पति का मृत्यु प्रमाणपत्र', te: 'భర్త మరణ ధృవీకరణ పత్రం' },
  "Husband's Aadhaar card": { hi: 'पति का आधार कार्ड', te: 'భర్త ఆధార్ కార్డు' },
  'White ration card / BPL proof': { hi: 'सफेद राशन कार्ड / BPL प्रमाण', te: 'తెల్ల రేషన్ కార్డు / BPL రుజువు' },
  'White ration card': { hi: 'सफेद राशन कार्ड', te: 'తెల్ల రేషన్ కార్డు' },
  'Bank passbook': { hi: 'बैंक पासबुक', te: 'బ్యాంక్ పాస్‌బుక్' },
  'Age proof': { hi: 'उम्र का प्रमाण', te: 'వయస్సు రుజువు' },
  'Disability certificate (SADAREM)': { hi: 'दिव्यांगता प्रमाणपत्र (SADAREM)', te: 'వికలాంగ ధృవీకరణ పత్రం (సదరం)' },
  'SADAREM disability certificate': { hi: 'SADAREM दिव्यांगता प्रमाणपत्र', te: 'సదరం వికలాంగ ధృవీకరణ పత్రం' },
  'Land record (pattadar passbook)': { hi: 'ज़मीन का रिकॉर्ड (पट्टादार पासबुक)', te: 'భూమి రికార్డు (పట్టాదార్ పాస్‌బుక్)' },
  'Bank account linked to Aadhaar': { hi: 'आधार से जुड़ा बैंक खाता', te: 'ఆధార్‌తో అనుసంధానించిన బ్యాంక్ ఖాతా' },
  'Ration card': { hi: 'राशन कार्ड', te: 'రేషన్ కార్డు' },
  'Mobile number linked to Aadhaar': { hi: 'आधार से जुड़ा मोबाइल नंबर', te: 'ఆధార్‌తో అనుసంధానించిన మొబైల్ నంబర్' },
  'Food security (ration) card': { hi: 'खाद्य सुरक्षा (राशन) कार्ड', te: 'ఆహార భద్రత (రేషన్) కార్డు' },
  'Aadhaar card (for fingerprint verification)': { hi: 'आधार कार्ड (अंगूठा सत्यापन के लिए)', te: 'ఆధార్ కార్డు (వేలిముద్ర ధృవీకరణ కోసం)' },
  'Aadhaar card of every family member': { hi: 'परिवार के हर सदस्य का आधार कार्ड', te: 'కుటుంబంలో ప్రతి ఒక్కరి ఆధార్ కార్డు' },
  'Address / residence proof': { hi: 'पता / निवास प्रमाण', te: 'చిరునామా / నివాస రుజువు' },
  'Income details (an income certificate may be asked)': { hi: 'आय की जानकारी (आय प्रमाणपत्र माँगा जा सकता है)', te: 'ఆదాయ వివరాలు (ఆదాయ ధృవీకరణ పత్రం అడగవచ్చు)' },
  'MGNREGA job card': { hi: 'मनरेगा जॉब कार्ड', te: 'ఉపాధి హామీ జాబ్ కార్డు' },
  'Praja Palana application receipt': { hi: 'प्रजा पालना आवेदन रसीद', te: 'ప్రజాపాలన దరఖాస్తు రసీదు' },
  'Plot documents (if you have a plot)': { hi: 'प्लॉट के कागज़ (अगर प्लॉट है)', te: 'స్థలం పత్రాలు (స్థలం ఉంటే)' },
  'Income certificate': { hi: 'आय प्रमाणपत्र', te: 'ఆదాయ ధృవీకరణ పత్రం' },
  'Caste certificate': { hi: 'जाति प्रमाणपत्र', te: 'కుల ధృవీకరణ పత్రం' },
  "Bride's Aadhaar card": { hi: 'दुल्हन का आधार कार्ड', te: 'వధువు ఆధార్ కార్డు' },
  "Bride's mother's Aadhaar card": { hi: 'दुल्हन की माँ का आधार कार्ड', te: 'వధువు తల్లి ఆధార్ కార్డు' },
  "Groom's Aadhaar card": { hi: 'दूल्हे का आधार कार्ड', te: 'వరుడి ఆధార్ కార్డు' },
  "Bride's age proof": { hi: 'दुल्हन की उम्र का प्रमाण', te: 'వధువు వయస్సు రుజువు' },
  "Mother's bank passbook": { hi: 'माँ की बैंक पासबुक', te: 'తల్లి బ్యాంక్ పాస్‌బుక్' },
  'Wedding card (if available)': { hi: 'शादी का कार्ड (अगर हो)', te: 'పెళ్లి పత్రిక (ఉంటే)' },
  'Electricity bill (service number)': { hi: 'बिजली बिल (सर्विस नंबर)', te: 'కరెంటు బిల్లు (సర్వీస్ నంబర్)' },
  'LPG consumer number': { hi: 'LPG उपभोक्ता नंबर', te: 'LPG వినియోగదారు నంబర్' },
  'Aadhaar card (Telangana address)': { hi: 'आधार कार्ड (तेलंगाना पता)', te: 'ఆధార్ కార్డు (తెలంగాణ చిరునామా)' },
};

function doc(text, lang) {
  if (lang === 'en' || !DOCS[text]) return text;
  return DOCS[text][lang] || text;
}

const pick = (obj, lang) => (obj && (obj[lang] || obj.en)) || '';

function phrase(key, lang, vars = {}) {
  return pick(PHRASES[key], lang).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

function describeValue(field, value, lang) {
  if (field === 'age') return String(value);
  return pick(VALUES[String(value)], lang) || String(value);
}

// Natural read-back: "I understood: age 52, widow, white ration card, no land. Is that right?"
const FACT_WORDS = {
  age: { en: (v) => `age ${v}`, hi: (v) => `उम्र ${v}`, te: (v) => `వయస్సు ${v}` },
  widow: { en: 'widow', hi: 'विधवा', te: 'వితంతువు' },
  'not-widow': { en: 'not a widow', hi: 'विधवा नहीं', te: 'వితంతువు కాదు' },
  married: { en: 'married', hi: 'विवाहित', te: 'వివాహితులు' },
  white: { en: 'white ration card', hi: 'सफेद राशन कार्ड', te: 'తెల్ల రేషన్ కార్డు' },
  pink: { en: 'pink card', hi: 'गुलाबी कार्ड', te: 'పింక్ కార్డు' },
  none: { en: 'no ration card', hi: 'राशन कार्ड नहीं', te: 'రేషన్ కార్డు లేదు' },
  landYes: { en: 'owns land', hi: 'ज़मीन है', te: 'పొలం ఉంది' },
  landNo: { en: 'no land', hi: 'ज़मीन नहीं', te: 'పొలం లేదు' },
  farmer: { en: 'farmer', hi: 'किसान', te: 'రైతు' },
  'daily-wage': { en: 'daily-wage work', hi: 'मज़दूरी', te: 'కూలి పని' },
  weaver: { en: 'weaver', hi: 'बुनकर', te: 'చేనేత' },
  disYes: { en: 'disability certificate', hi: 'दिव्यांग प्रमाणपत्र', te: 'వికలాంగుల సర్టిఫికెట్' },
  disNo: { en: 'no disability', hi: 'दिव्यांगता नहीं', te: 'వైకల్యం లేదు' },
  houseNo: { en: 'no pucca house', hi: 'पक्का घर नहीं', te: 'పక్కా ఇల్లు లేదు' },
  houseYes: { en: 'own house', hi: 'अपना घर', te: 'సొంత ఇల్లు' },
  daughterMarriage: { en: "daughter's marriage", hi: 'बेटी की शादी', te: 'కూతురి పెళ్లి' },
  mgnregaYes: { en: 'MGNREGA work', hi: 'मनरेगा काम', te: 'ఉపాధి హామీ పని' },
  transgender: { en: 'transgender', hi: 'ट्रांसजेंडर', te: 'ట్రాన్స్‌జెండర్' },
};

function readback(profile, lang) {
  const w = (k, v) => { const e = FACT_WORDS[k]?.[lang] ?? FACT_WORDS[k]?.en; return typeof e === 'function' ? e(v) : e; };
  const parts = [];
  if (profile.age !== undefined) parts.push(w('age', profile.age));
  if (profile.maritalStatus && FACT_WORDS[profile.maritalStatus]) parts.push(w(profile.maritalStatus));
  if (profile.rationCard && FACT_WORDS[profile.rationCard]) parts.push(w(profile.rationCard));
  if (profile.ownsLand !== undefined) parts.push(w(profile.ownsLand ? 'landYes' : 'landNo'));
  if (profile.occupation && FACT_WORDS[profile.occupation]) parts.push(w(profile.occupation));
  if (profile.disability !== undefined) parts.push(w(profile.disability ? 'disYes' : 'disNo'));
  if (profile.ownsHouse !== undefined) parts.push(w(profile.ownsHouse ? 'houseYes' : 'houseNo'));
  if (profile.mgnrega === true) parts.push(w('mgnregaYes'));
  if (profile.daughterMarriage === true) parts.push(w('daughterMarriage'));
  if (profile.community) parts.push(describeValue('community', profile.community, lang));
  if (profile.gender === 'transgender') parts.push(w('transgender'));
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
  // Keep the spoken summary short: name at most three schemes to check.
  if (maybe.length) out.push(`${phrase('maybeIntro', lang)} ${maybe.slice(0, 3).join('; ')}${maybe.length > 3 ? ` (+${maybe.length - 3})` : ''}.`);
  if (maybe.length) out.push(phrase('notSure', lang));
  out.push(phrase('bring', lang));
  return out.join(' ');
}

module.exports = { QUESTIONS, STATUS, GRIEVANCE, FIELD_LABELS, PHRASES, WHY, DOCS, pick, phrase, readback, summarise, describeValue, why, doc };

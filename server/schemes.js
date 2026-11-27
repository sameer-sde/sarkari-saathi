// Scheme catalogue for Sarkari Saathi.
//
// Every scheme carries:
//   - structured rules the engine evaluates (never the LLM)
//   - the rule text it is based on, so every answer can cite its source
//   - documents, where to apply, source URL and the date the rule was last checked
//   - depth for the person: how much, step-by-step applying, how to check status,
//     helplines, what to check before going, and related schemes
//
// IMPORTANT: this is prototype data compiled from public sources in Nov 2026.
// Scheme rules change by government order; verify on the official portal
// before relying on it. The UI shows this warning on every result.
// Where public sources disagree (e.g. the current Cheyutha pension amounts),
// the amount is left out rather than guessed.

const CHECKED_ON = '2026-11-28';

// In Telangana the central NSAP pensions (old age, widow, disability) are paid
// inside the state Cheyutha (formerly Aasara) pension, so a person applies once.
// The NSAP schemes are therefore not listed separately: that would double-count.
const NSAP_NOTE = {
  en: 'The central government pension (NSAP) is paid as part of this pension in Telangana, so you apply only once.',
  hi: 'तेलंगाना में केंद्र की पेंशन (NSAP) इसी पेंशन के अंदर मिलती है, इसलिए आवेदन सिर्फ़ एक बार करना है।',
  te: 'తెలంగాణలో కేంద్ర పెన్షన్ (NSAP) ఈ పెన్షన్‌లోనే కలిసి వస్తుంది, కాబట్టి ఒక్కసారి దరఖాస్తు చేస్తే చాలు.',
};

const PENSION_AMOUNT = {
  en: 'A monthly pension paid into your account. The amount is set by the state government; ask at the office for the current rate.',
  hi: 'हर महीने खाते में पेंशन। राशि राज्य सरकार तय करती है; मौजूदा राशि कार्यालय में पूछें।',
  te: 'ప్రతి నెలా మీ ఖాతాలో పెన్షన్. మొత్తాన్ని రాష్ట్ర ప్రభుత్వం నిర్ణయిస్తుంది; ప్రస్తుత మొత్తం కార్యాలయంలో అడగండి.',
};

const PENSION_STATUS = {
  en: 'Ask the Panchayat Secretary or municipal office for your application number and status. Official site: cheyutha.telangana.gov.in',
  hi: 'पंचायत सचिव या नगरपालिका कार्यालय से आवेदन संख्या और स्थिति पूछें। आधिकारिक साइट: cheyutha.telangana.gov.in',
  te: 'మీ దరఖాస్తు నంబర్, స్థితి పంచాయతీ కార్యదర్శి లేదా మున్సిపల్ కార్యాలయంలో అడగండి. అధికారిక సైట్: cheyutha.telangana.gov.in',
};

const PENSION_STEPS = (doc) => ({
  en: [
    'Ask at your Gram Panchayat or municipal office whether Cheyutha enrolment is open.',
    `Fill the form there or at MeeSeva and attach copies of your documents (${doc.en}).`,
    'Officials verify your details. Keep the acknowledgement slip safe.',
    'Once sanctioned, the pension is paid every month into your account.',
  ],
  hi: [
    'ग्राम पंचायत या नगरपालिका कार्यालय में पूछें कि चेयुता नामांकन खुला है या नहीं।',
    `वहीं या MeeSeva पर फ़ॉर्म भरें और कागज़ों की कॉपी लगाएँ (${doc.hi})।`,
    'अधिकारी जानकारी की जाँच करते हैं। रसीद संभालकर रखें।',
    'मंज़ूरी के बाद पेंशन हर महीने खाते में आती है।',
  ],
  te: [
    'చేయూత నమోదు జరుగుతోందా అని గ్రామ పంచాయతీ లేదా మున్సిపల్ కార్యాలయంలో అడగండి.',
    `అక్కడ లేదా మీసేవలో ఫారం నింపి, పత్రాల కాపీలు జత చేయండి (${doc.te}).`,
    'అధికారులు వివరాలు తనిఖీ చేస్తారు. రసీదు జాగ్రత్తగా ఉంచుకోండి.',
    'మంజూరైన తర్వాత పెన్షన్ ప్రతి నెలా మీ ఖాతాలో పడుతుంది.',
  ],
});

const NAME_MATCH_CHECK = {
  en: 'Your name and age should be the same on Aadhaar, ration card and bank passbook. Fix differences first.',
  hi: 'आधार, राशन कार्ड और बैंक पासबुक पर नाम और उम्र एक जैसे हों। अंतर हो तो पहले ठीक कराएँ।',
  te: 'ఆధార్, రేషన్ కార్డు, బ్యాంక్ పాస్‌బుక్‌లో పేరు, వయస్సు ఒకేలా ఉండాలి. తేడా ఉంటే ముందు సరిచేయించుకోండి.',
};

const CIVIL_SUPPLIES_HELPLINE = { n: '1800-425-00333', label: { en: 'Civil Supplies (ration) helpline', hi: 'नागरिक आपूर्ति (राशन) हेल्पलाइन', te: 'పౌర సరఫరాల (రేషన్) హెల్ప్‌లైన్' } };

// Praja Palana: Telangana took applications for its guarantee schemes through
// this programme; the benefits go to white card holders who applied there.
const PRAJA_PALANA_STEPS_TAIL = {
  en: 'If you did not apply in Praja Palana, or your benefit has not started, take your Aadhaar, white ration card and receipt to the Mandal (MPDO) or municipal office.',
  hi: 'अगर प्रजा पालना में आवेदन नहीं किया, या लाभ शुरू नहीं हुआ, तो आधार, सफेद राशन कार्ड और रसीद लेकर मंडल (MPDO) या नगरपालिका कार्यालय जाएँ।',
  te: 'ప్రజాపాలనలో దరఖాస్తు చేయకపోతే, లేదా లబ్ధి మొదలవకపోతే, ఆధార్, తెల్ల రేషన్ కార్డు, రసీదుతో మండల (MPDO) లేదా మున్సిపల్ కార్యాలయానికి వెళ్ళండి.',
};

const schemes = [
  // ---------------------------------------------------------------- pensions
  {
    id: 'cheyutha-widow',
    level: 'telangana',
    name: {
      en: 'Cheyutha Widow Pension (formerly Aasara), Telangana',
      hi: 'चेयुता विधवा पेंशन (पहले आसरा), तेलंगाना',
      te: 'చేయూత వితంతు పెన్షన్ (గతంలో ఆసరా), తెలంగాణ',
    },
    benefit: {
      en: 'Monthly pension for widows from poor (BPL) households.',
      hi: 'गरीब (BPL) परिवारों की विधवाओं के लिए मासिक पेंशन।',
      te: 'పేద (BPL) కుటుంబాల వితంతువులకు నెలవారీ పెన్షన్.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'maritalStatus', op: 'eq', value: 'widow', why: 'must be a widow' },
      { field: 'gender', op: 'neq', value: 'male', why: 'for women whose husband has died' },
      { field: 'age', op: 'gte', value: 18, why: 'age 18 or above' },
      { field: 'bpl', op: 'eq', value: true, why: 'BPL household (white ration card / within income limit)' },
    ],
    note: NSAP_NOTE,
    ruleText: 'Widows aged 18 years and above from BPL households in Telangana. Aasara pensions were renamed Cheyutha; applications are taken in enrolment drives through Gram Panchayat, municipal offices and MeeSeva. Beneficiaries under the central NSAP form part of this pension and the central amount is dovetailed into it (CAG audit).',
    documents: ['Aadhaar card', "Husband's death certificate", "Husband's Aadhaar card", 'White ration card', 'Bank passbook'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre (during enrolment drives)', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र (नामांकन अभियान के दौरान)', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం (నమోదు సమయంలో)' },
    amount: PENSION_AMOUNT,
    steps: PENSION_STEPS({ en: 'death certificate, Aadhaar, white card, passbook', hi: 'मृत्यु प्रमाणपत्र, आधार, सफेद कार्ड, पासबुक', te: 'మరణ ధృవీకరణ పత్రం, ఆధార్, తెల్ల కార్డు, పాస్‌బుక్' }),
    status: PENSION_STATUS,
    checks: {
      en: ["Get your husband's death certificate from the Gram Panchayat or municipality first; it is the main proof.", NAME_MATCH_CHECK.en],
      hi: ['पहले ग्राम पंचायत या नगरपालिका से पति का मृत्यु प्रमाणपत्र लें; यही मुख्य प्रमाण है।', NAME_MATCH_CHECK.hi],
      te: ['ముందుగా గ్రామ పంచాయతీ లేదా మున్సిపాలిటీ నుండి భర్త మరణ ధృవీకరణ పత్రం తీసుకోండి; ఇదే ముఖ్య రుజువు.', NAME_MATCH_CHECK.te],
    },
    linked: ['ts-food-security-card', 'aarogyasri', 'free-bus-women'],
    source: 'https://cheyutha.telangana.gov.in/',
    checkedOn: CHECKED_ON,
  },
  {
    id: 'cheyutha-oldage',
    level: 'telangana',
    name: {
      en: 'Cheyutha Old Age Pension (formerly Aasara), Telangana',
      hi: 'चेयुता वृद्धावस्था पेंशन (पहले आसरा), तेलंगाना',
      te: 'చేయూత వృద్ధాప్య పెన్షన్ (గతంలో ఆసరా), తెలంగాణ',
    },
    benefit: {
      en: 'Monthly pension for older people from poor (BPL) households.',
      hi: 'गरीब (BPL) परिवारों के बुजुर्गों के लिए मासिक पेंशन।',
      te: 'పేద (BPL) కుటుంబాల వృద్ధులకు నెలవారీ పెన్షన్.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'age', op: 'gte', value: 57, why: 'age 57 or above' },
      { field: 'bpl', op: 'eq', value: true, why: 'BPL household (white ration card)' },
    ],
    // Known policy caveat: the 2026 enrolment drive excluded senior citizens.
    // Even a full match is therefore reported as "maybe", never "likely".
    capStatus: 'maybe',
    note: {
      en: 'The latest Cheyutha enrolment drive did not include new senior-citizen applications. Ask at the office whether enrolment is open. ' + NSAP_NOTE.en,
      hi: 'हाल के चेयुता नामांकन में नए वरिष्ठ नागरिक आवेदन शामिल नहीं थे। कार्यालय में पूछें कि नामांकन खुला है या नहीं। ' + NSAP_NOTE.hi,
      te: 'ఇటీవలి చేయూత నమోదులో కొత్త వృద్ధుల దరఖాస్తులు తీసుకోలేదు. నమోదు తెరిచి ఉందో లేదో కార్యాలయంలో అడగండి. ' + NSAP_NOTE.te,
    },
    ruleText: 'Senior citizens aged 57 years and above from BPL households in Telangana (age limit reduced to 57). New senior-citizen enrolment was excluded from the 2026 enrolment drive. Central NSAP old age pension beneficiaries form part of this pension.',
    documents: ['Aadhaar card', 'Age proof', 'White ration card', 'Bank passbook'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం' },
    amount: PENSION_AMOUNT,
    steps: PENSION_STEPS({ en: 'Aadhaar, age proof, white card, passbook', hi: 'आधार, उम्र का प्रमाण, सफेद कार्ड, पासबुक', te: 'ఆధార్, వయస్సు రుజువు, తెల్ల కార్డు, పాస్‌బుక్' }),
    status: PENSION_STATUS,
    checks: {
      en: ['The age on your Aadhaar is what officials usually go by. If it is wrong, correct it at an Aadhaar centre first.', NAME_MATCH_CHECK.en],
      hi: ['अधिकारी आमतौर पर आधार पर लिखी उम्र मानते हैं। गलत हो तो पहले आधार केंद्र पर ठीक कराएँ।', NAME_MATCH_CHECK.hi],
      te: ['అధికారులు సాధారణంగా ఆధార్‌లోని వయస్సునే చూస్తారు. తప్పుగా ఉంటే ముందు ఆధార్ కేంద్రంలో సరిచేయించుకోండి.', NAME_MATCH_CHECK.te],
    },
    linked: ['pmjay', 'aarogyasri', 'ts-food-security-card'],
    source: 'https://cheyutha.telangana.gov.in/',
    checkedOn: CHECKED_ON,
  },
  {
    id: 'cheyutha-disability',
    level: 'telangana',
    name: {
      en: 'Cheyutha Disability Pension (formerly Aasara), Telangana',
      hi: 'चेयुता दिव्यांग पेंशन (पहले आसरा), तेलंगाना',
      te: 'చేయూత వికలాంగుల పెన్షన్ (గతంలో ఆసరా), తెలంగాణ',
    },
    benefit: {
      en: 'Monthly pension for people with disabilities.',
      hi: 'दिव्यांग लोगों के लिए मासिक पेंशन।',
      te: 'వికలాంగులకు నెలవారీ పెన్షన్.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'disability', op: 'eq', value: true, why: 'person with a disability (40% or more, SADAREM certificate)' },
    ],
    note: {
      en: 'Requires a SADAREM certificate showing 40% or more disability. No age limit. ' + NSAP_NOTE.en,
      hi: '40% या अधिक दिव्यांगता वाला SADAREM प्रमाणपत्र आवश्यक है। कोई आयु सीमा नहीं। ' + NSAP_NOTE.hi,
      te: '40% లేదా అంతకంటే ఎక్కువ వైకల్యం చూపే సదరం సర్టిఫికెట్ కావాలి. వయస్సు పరిమితి లేదు. ' + NSAP_NOTE.te,
    },
    ruleText: 'Persons with disabilities of 40% and above, certified through SADAREM, irrespective of age, resident in Telangana. Central NSAP disability pension beneficiaries form part of this pension.',
    documents: ['Aadhaar card', 'SADAREM disability certificate', 'White ration card', 'Bank passbook'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం' },
    amount: PENSION_AMOUNT,
    steps: PENSION_STEPS({ en: 'SADAREM certificate, Aadhaar, white card, passbook', hi: 'SADAREM प्रमाणपत्र, आधार, सफेद कार्ड, पासबुक', te: 'సదరం సర్టిఫికెట్, ఆధార్, తెల్ల కార్డు, పాస్‌బుక్' }),
    status: PENSION_STATUS,
    checks: {
      en: ["No SADAREM certificate yet? Book a SADAREM assessment slot through MeeSeva; a board of government doctors certifies the percentage.", NAME_MATCH_CHECK.en],
      hi: ['SADAREM प्रमाणपत्र नहीं है? MeeSeva से SADAREM जाँच का समय लें; सरकारी डॉक्टरों का बोर्ड प्रतिशत तय करता है।', NAME_MATCH_CHECK.hi],
      te: ['సదరం సర్టిఫికెట్ లేదా? మీసేవ ద్వారా సదరం పరీక్షకు స్లాట్ బుక్ చేసుకోండి; ప్రభుత్వ డాక్టర్ల బోర్డు శాతం నిర్ధారిస్తుంది.', NAME_MATCH_CHECK.te],
    },
    linked: ['free-bus-women', 'aarogyasri'],
    source: 'https://cheyutha.telangana.gov.in/',
    checkedOn: CHECKED_ON,
  },

  // ---------------------------------------------------------------- farmers
  {
    id: 'pm-kisan',
    level: 'central',
    name: {
      en: 'PM-KISAN (farmer income support)',
      hi: 'पीएम-किसान (किसान आय सहायता)',
      te: 'పీఎం-కిసాన్ (రైతు ఆదాయ సహాయం)',
    },
    benefit: {
      en: 'Yearly income support from the central government to landholding farmer families.',
      hi: 'भूमिधारक किसान परिवारों को केंद्र सरकार से सालाना आय सहायता।',
      te: 'భూమి ఉన్న రైతు కుటుంబాలకు కేంద్ర ప్రభుత్వం నుండి వార్షిక ఆదాయ సహాయం.',
    },
    rules: [
      { field: 'ownsLand', op: 'eq', value: true, why: 'family owns cultivable land in its name' },
      { field: 'occupation', op: 'eq', value: 'farmer', why: 'farming family' },
      { field: 'incomeTaxPayer', op: 'neq', value: true, why: 'no family member paid income tax last year' },
      { field: 'govtEmployee', op: 'neq', value: true, why: 'no family member is a government employee' },
    ],
    ruleText: 'All landholding farmer families with cultivable land in their names. Excluded: institutional landholders, families where a member paid income tax in the last assessment year, serving or retired government employees (except MTS/Group D), and registered professionals. eKYC is mandatory.',
    documents: ['Aadhaar card', 'Land record (pattadar passbook)', 'Bank account linked to Aadhaar'],
    whereToApply: { en: 'pmkisan.gov.in, a Common Service Centre, or the local agriculture officer', hi: 'pmkisan.gov.in, कॉमन सर्विस सेंटर, या स्थानीय कृषि अधिकारी', te: 'pmkisan.gov.in, కామన్ సర్వీస్ సెంటర్ లేదా స్థానిక వ్యవసాయ అధికారి' },
    amount: {
      en: '₹6,000 a year, paid as three instalments of ₹2,000 into your bank account.',
      hi: 'साल में ₹6,000, ₹2,000 की तीन किस्तों में बैंक खाते में।',
      te: 'సంవత్సరానికి ₹6,000, ₹2,000 చొప్పున మూడు విడతలుగా బ్యాంక్ ఖాతాలో.',
    },
    steps: {
      en: [
        'Register on pmkisan.gov.in ("New Farmer Registration") or at a Common Service Centre.',
        'Complete eKYC: by OTP on your Aadhaar-linked mobile, or by fingerprint at a CSC.',
        'Make sure your bank account is linked (seeded) with Aadhaar.',
        'The agriculture department verifies your land record, then instalments start.',
      ],
      hi: [
        'pmkisan.gov.in ("New Farmer Registration") पर या कॉमन सर्विस सेंटर पर पंजीकरण करें।',
        'eKYC पूरा करें: आधार से जुड़े मोबाइल पर OTP से, या CSC पर अंगूठे से।',
        'देखें कि बैंक खाता आधार से जुड़ा (सीडेड) है।',
        'कृषि विभाग ज़मीन का रिकॉर्ड जाँचता है, फिर किस्तें शुरू होती हैं।',
      ],
      te: [
        'pmkisan.gov.in ("New Farmer Registration") లో లేదా కామన్ సర్వీస్ సెంటర్‌లో నమోదు చేసుకోండి.',
        'eKYC పూర్తి చేయండి: ఆధార్‌కు లింక్ అయిన మొబైల్‌కు OTP ద్వారా, లేదా CSCలో వేలిముద్రతో.',
        'మీ బ్యాంక్ ఖాతా ఆధార్‌తో లింక్ (సీడ్) అయిందో చూసుకోండి.',
        'వ్యవసాయ శాఖ భూమి రికార్డు తనిఖీ చేస్తుంది, తర్వాత విడతలు మొదలవుతాయి.',
      ],
    },
    status: {
      en: 'pmkisan.gov.in → "Know Your Status", using your registration number or mobile number.',
      hi: 'pmkisan.gov.in → "Know Your Status", पंजीकरण संख्या या मोबाइल नंबर से।',
      te: 'pmkisan.gov.in → "Know Your Status", రిజిస్ట్రేషన్ నంబర్ లేదా మొబైల్ నంబర్‌తో.',
    },
    helplines: [
      { n: '155261', label: { en: 'PM-KISAN helpline', hi: 'पीएम-किसान हेल्पलाइन', te: 'పీఎం-కిసాన్ హెల్ప్‌లైన్' } },
      { n: '011-24300606', label: { en: 'PM-KISAN helpline', hi: 'पीएम-किसान हेल्पलाइन', te: 'పీఎం-కిసాన్ హెల్ప్‌లైన్' } },
    ],
    checks: {
      en: ['eKYC is compulsory. Without it, instalments stop.', 'The land must be in your family’s name in the land records.'],
      hi: ['eKYC ज़रूरी है। इसके बिना किस्तें रुक जाती हैं।', 'ज़मीन रिकॉर्ड में परिवार के नाम पर होनी चाहिए।'],
      te: ['eKYC తప్పనిసరి. అది లేకపోతే విడతలు ఆగిపోతాయి.', 'భూమి రికార్డుల్లో మీ కుటుంబం పేరు మీద ఉండాలి.'],
    },
    linked: ['rythu-bharosa'],
    source: 'https://pmkisan.gov.in/',
    checkedOn: CHECKED_ON,
  },
  {
    id: 'rythu-bharosa',
    level: 'telangana',
    name: {
      en: 'Rythu Bharosa (farmer investment support), Telangana',
      hi: 'रैतु भरोसा (किसान निवेश सहायता), तेलंगाना',
      te: 'రైతు భరోసా (రైతు పెట్టుబడి సహాయం), తెలంగాణ',
    },
    benefit: {
      en: 'Per-acre support from the Telangana government for every crop season.',
      hi: 'हर फ़सल मौसम के लिए तेलंगाना सरकार से प्रति एकड़ सहायता।',
      te: 'ప్రతి పంట కాలానికి తెలంగాణ ప్రభుత్వం నుండి ఎకరానికి సహాయం.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'ownsLand', op: 'eq', value: true, why: 'family owns cultivable land in its name' },
      { field: 'occupation', op: 'eq', value: 'farmer', why: 'farming family' },
    ],
    ruleText: 'Rythu Bharosa (formerly Rythu Bandhu) gives investment support for cultivable land registered under Bhu Bharati; non-cultivable land is excluded. Implemented by the Agriculture Department through rythubharosa.telangana.gov.in.',
    documents: ['Land record (pattadar passbook)', 'Aadhaar card', 'Bank passbook'],
    whereToApply: { en: 'Agriculture Extension Officer (AEO) or Mandal Agriculture Office', hi: 'कृषि विस्तार अधिकारी (AEO) या मंडल कृषि कार्यालय', te: 'వ్యవసాయ విస్తరణ అధికారి (AEO) లేదా మండల వ్యవసాయ కార్యాలయం' },
    amount: {
      en: '₹12,000 per acre per year, paid as ₹6,000 per acre each season.',
      hi: 'प्रति एकड़ साल में ₹12,000, हर मौसम में ₹6,000 प्रति एकड़।',
      te: 'ఎకరానికి సంవత్సరానికి ₹12,000, ప్రతి సీజన్‌కు ఎకరానికి ₹6,000.',
    },
    steps: {
      en: [
        'Your cultivable land must be in the Bhu Bharati land records with a pattadar passbook.',
        'Keep your bank account active and linked to Aadhaar; payments go there directly.',
        'If you are a new pattadar or payment did not come, meet your Agriculture Extension Officer (AEO).',
      ],
      hi: [
        'आपकी खेती की ज़मीन भू भारती रिकॉर्ड में पट्टादार पासबुक के साथ दर्ज होनी चाहिए।',
        'बैंक खाता चालू और आधार से जुड़ा रखें; पैसा सीधे वहीं आता है।',
        'नए पट्टादार हैं या पैसा नहीं आया, तो कृषि विस्तार अधिकारी (AEO) से मिलें।',
      ],
      te: [
        'మీ సాగు భూమి భూ భారతి రికార్డుల్లో పట్టాదార్ పాస్‌బుక్‌తో నమోదై ఉండాలి.',
        'బ్యాంక్ ఖాతా చురుకుగా, ఆధార్‌తో లింక్ అయి ఉంచండి; డబ్బు నేరుగా అక్కడే పడుతుంది.',
        'కొత్త పట్టాదారు అయితే లేదా డబ్బు రాకపోతే, మీ వ్యవసాయ విస్తరణ అధికారి (AEO)ని కలవండి.',
      ],
    },
    status: {
      en: 'Check your bank passbook, or ask your AEO. Official portal: rythubharosa.telangana.gov.in',
      hi: 'बैंक पासबुक देखें या AEO से पूछें। आधिकारिक पोर्टल: rythubharosa.telangana.gov.in',
      te: 'బ్యాంక్ పాస్‌బుక్ చూడండి లేదా AEOని అడగండి. అధికారిక పోర్టల్: rythubharosa.telangana.gov.in',
    },
    checks: {
      en: ['Only cultivable land counts; non-cultivable land is left out.', 'Fake "Rythu Bharosa credited" SMS were sent in Nov 2026. Trust only your bank passbook, and never share an OTP.'],
      hi: ['सिर्फ़ खेती लायक ज़मीन गिनी जाती है; बाकी ज़मीन नहीं।', 'नवंबर 2026 में "रैतु भरोसा जमा हुआ" के फ़र्ज़ी SMS आए थे। सिर्फ़ बैंक पासबुक पर भरोसा करें, OTP कभी न बताएँ।'],
      te: ['సాగు భూమి మాత్రమే లెక్కిస్తారు; సాగుకు పనికిరాని భూమి కాదు.', 'నవంబర్ 2026లో "రైతు భరోసా జమ అయింది" అని నకిలీ SMSలు వచ్చాయి. బ్యాంక్ పాస్‌బుక్‌నే నమ్మండి, OTP ఎవరికీ చెప్పకండి.'],
    },
    linked: ['pm-kisan'],
    source: 'https://rythubharosa.telangana.gov.in/',
    letter: false, // paid from land records; nothing to apply for by letter
    checkedOn: CHECKED_ON,
  },
  {
    id: 'atmiya-bharosa',
    level: 'telangana',
    name: {
      en: 'Indiramma Atmiya Bharosa (landless farm workers), Telangana',
      hi: 'इंदिरम्मा आत्मीय भरोसा (भूमिहीन खेतिहर मज़दूर), तेलंगाना',
      te: 'ఇందిరమ్మ ఆత్మీయ భరోసా (భూమిలేని వ్యవసాయ కూలీలు), తెలంగాణ',
    },
    benefit: {
      en: 'Yearly support for landless farm-worker families who do MGNREGA (Upadhi Hami) work.',
      hi: 'मनरेगा (उपाधि हामी) में काम करने वाले भूमिहीन खेतिहर मज़दूर परिवारों को सालाना सहायता।',
      te: 'ఉపాధి హామీ పనులు చేసే భూమిలేని వ్యవసాయ కూలీ కుటుంబాలకు వార్షిక సహాయం.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'ownsLand', op: 'eq', value: false, why: 'family owns no farm land' },
      { field: 'mgnrega', op: 'eq', value: true, why: 'a family member worked under MGNREGA (job card)' },
    ],
    // Shown only to people who said they have no land.
    onlyIfKnown: ['ownsLand'],
    // The 20-day work condition can only be checked in MGNREGA records.
    capStatus: 'maybe',
    note: {
      en: 'Selection is from MGNREGA records: a family member must have done at least 20 days of work in 2023-24.',
      hi: 'चयन मनरेगा रिकॉर्ड से होता है: परिवार के किसी सदस्य ने 2023-24 में कम से कम 20 दिन काम किया हो।',
      te: 'ఎంపిక ఉపాధి హామీ రికార్డుల నుండి: కుటుంబంలో ఒకరు 2023-24లో కనీసం 20 రోజులు పని చేసి ఉండాలి.',
    },
    ruleText: 'Indiramma Atmiya Bharosa gives Rs 12,000 a year to landless agricultural labourer families in which a member worked at least 20 days under MGNREGS in 2023-24.',
    documents: ['MGNREGA job card', 'Aadhaar card', 'Bank passbook'],
    whereToApply: { en: 'Panchayat Secretary or MGNREGA field assistant in your village', hi: 'गाँव के पंचायत सचिव या मनरेगा फ़ील्ड असिस्टेंट', te: 'మీ గ్రామ పంచాయతీ కార్యదర్శి లేదా ఉపాధి హామీ ఫీల్డ్ అసిస్టెంట్' },
    amount: {
      en: '₹12,000 a year per eligible family.',
      hi: 'हर पात्र परिवार को साल में ₹12,000।',
      te: 'అర్హత ఉన్న ప్రతి కుటుంబానికి సంవత్సరానికి ₹12,000.',
    },
    steps: {
      en: [
        'Keep your MGNREGA job card; it is the main proof.',
        'Ask your Panchayat Secretary or field assistant whether your family is on the beneficiary list.',
        'If your name is missing but you worked 20+ days in 2023-24, ask them to check the work records.',
      ],
      hi: [
        'अपना मनरेगा जॉब कार्ड संभालकर रखें; यही मुख्य प्रमाण है।',
        'पंचायत सचिव या फ़ील्ड असिस्टेंट से पूछें कि परिवार लाभार्थी सूची में है या नहीं।',
        'नाम नहीं है पर 2023-24 में 20+ दिन काम किया था, तो काम का रिकॉर्ड जाँचने को कहें।',
      ],
      te: [
        'మీ ఉపాధి హామీ జాబ్ కార్డు జాగ్రత్తగా ఉంచండి; ఇదే ముఖ్య రుజువు.',
        'మీ కుటుంబం లబ్ధిదారుల జాబితాలో ఉందో పంచాయతీ కార్యదర్శి లేదా ఫీల్డ్ అసిస్టెంట్‌ను అడగండి.',
        'పేరు లేకపోయినా 2023-24లో 20+ రోజులు పని చేసి ఉంటే, పని రికార్డులు చూడమని అడగండి.',
      ],
    },
    status: {
      en: 'Ask the Panchayat Secretary; payments arrive in your bank account.',
      hi: 'पंचायत सचिव से पूछें; पैसा बैंक खाते में आता है।',
      te: 'పంచాయతీ కార్యదర్శిని అడగండి; డబ్బు బ్యాంక్ ఖాతాలో పడుతుంది.',
    },
    linked: ['nfsa-ration', 'indiramma-indlu'],
    source: 'https://www.telangana.gov.in/',
    letter: false,
    checkedOn: CHECKED_ON,
  },

  // ---------------------------------------------------------------- health
  {
    id: 'aarogyasri',
    level: 'telangana',
    name: {
      en: 'Rajiv Aarogyasri (free hospital treatment), Telangana',
      hi: 'राजीव आरोग्यश्री (मुफ़्त अस्पताल इलाज), तेलंगाना',
      te: 'రాజీవ్ ఆరోగ్యశ్రీ (ఉచిత ఆసుపత్రి చికిత్స), తెలంగాణ',
    },
    benefit: {
      en: 'Cashless treatment for serious illnesses and surgeries at network hospitals.',
      hi: 'नेटवर्क अस्पतालों में गंभीर बीमारी और ऑपरेशन का कैशलेस इलाज।',
      te: 'నెట్‌వర్క్ ఆసుపత్రుల్లో తీవ్ర వ్యాధులు, శస్త్రచికిత్సలకు నగదు లేని చికిత్స.',
    },
    rules: [
      { field: 'rationCard', op: 'neq', value: 'none', why: 'has a white ration card (apply for one first if you have none)' },
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'bpl', op: 'eq', value: true, why: 'family holds a white ration card' },
    ],
    ruleText: 'Rajiv Aarogyasri provides cashless treatment for listed procedures at government and empanelled private hospitals to white ration card (BPL) families in Telangana, with cover of Rs 10 lakh per family per year. It is integrated with Ayushman Bharat PM-JAY.',
    documents: ['White ration card', 'Aadhaar card'],
    whereToApply: { en: 'Aarogyamitra desk at any network hospital', hi: 'किसी भी नेटवर्क अस्पताल का आरोग्यमित्र डेस्क', te: 'ఏదైనా నెట్‌వర్క్ ఆసుపత్రిలోని ఆరోగ్యమిత్ర' },
    amount: {
      en: 'Up to ₹10 lakh of treatment per family per year.',
      hi: 'प्रति परिवार प्रति वर्ष ₹10 लाख तक का इलाज।',
      te: 'కుటుంబానికి సంవత్సరానికి ₹10 లక్షల వరకు చికిత్స.',
    },
    steps: {
      en: [
        'Go to a government or network (empanelled) hospital.',
        'At the Aarogyamitra desk, show your white ration card and Aadhaar.',
        'The doctor and Aarogyamitra register you; approved treatment is cashless.',
      ],
      hi: [
        'किसी सरकारी या नेटवर्क (सूचीबद्ध) अस्पताल जाएँ।',
        'आरोग्यमित्र डेस्क पर सफेद राशन कार्ड और आधार दिखाएँ।',
        'डॉक्टर और आरोग्यमित्र पंजीकरण करते हैं; मंज़ूर इलाज बिना पैसे के होता है।',
      ],
      te: [
        'ప్రభుత్వ లేదా నెట్‌వర్క్ (ఎంపానెల్) ఆసుపత్రికి వెళ్ళండి.',
        'ఆరోగ్యమిత్ర వద్ద తెల్ల రేషన్ కార్డు, ఆధార్ చూపించండి.',
        'డాక్టర్, ఆరోగ్యమిత్ర నమోదు చేస్తారు; ఆమోదించిన చికిత్స ఉచితం.',
      ],
    },
    status: {
      en: 'Ask the Aarogyamitra at the hospital. Official site: aarogyasri.telangana.gov.in',
      hi: 'अस्पताल के आरोग्यमित्र से पूछें। आधिकारिक साइट: aarogyasri.telangana.gov.in',
      te: 'ఆసుపత్రిలోని ఆరోగ్యమిత్రను అడగండి. అధికారిక సైట్: aarogyasri.telangana.gov.in',
    },
    helplines: [
      { n: '104', label: { en: 'State health helpline (Aarogyasri queries)', hi: 'राज्य स्वास्थ्य हेल्पलाइन (आरोग्यश्री)', te: 'రాష్ట్ర ఆరోగ్య హెల్ప్‌లైన్ (ఆరోగ్యశ్రీ)' } },
      { n: '040-23547107', label: { en: 'Aarogyasri Health Care Trust', hi: 'आरोग्यश्री हेल्थ केयर ट्रस्ट', te: 'ఆరోగ్యశ్రీ హెల్త్ కేర్ ట్రస్ట్' } },
    ],
    checks: {
      en: ['Network hospitals must not charge you for covered treatment. If asked to pay, call 104.'],
      hi: ['नेटवर्क अस्पताल कवर इलाज के पैसे नहीं ले सकते। पैसे माँगें तो 104 पर कॉल करें।'],
      te: ['కవర్ అయిన చికిత్సకు నెట్‌వర్క్ ఆసుపత్రులు డబ్బు తీసుకోకూడదు. డబ్బు అడిగితే 104కు కాల్ చేయండి.'],
    },
    linked: ['pmjay'],
    source: 'https://aarogyasri.telangana.gov.in/',
    letter: false,
    checkedOn: CHECKED_ON,
  },
  {
    id: 'pmjay',
    level: 'central',
    name: {
      en: 'Ayushman Bharat PM-JAY (health cover)',
      hi: 'आयुष्मान भारत पीएम-जेएवाई (स्वास्थ्य बीमा)',
      te: 'ఆయుష్మాన్ భారత్ పీఎం-జేఏవై (ఆరోగ్య బీమా)',
    },
    benefit: {
      en: 'Free hospital treatment at empanelled hospitals across India.',
      hi: 'पूरे भारत के सूचीबद्ध अस्पतालों में मुफ़्त इलाज।',
      te: 'దేశవ్యాప్తంగా ఎంపానెల్ ఆసుపత్రుల్లో ఉచిత చికిత్స.',
    },
    // Two independent routes: age 70+ (any income), or a poor household.
    // A white ration card alone does not prove PM-JAY eligibility: the family must be
    // on the official beneficiary list. So that route is capped at "maybe".
    anyOf: [
      { rules: [{ field: 'age', op: 'gte', value: 70, why: 'age 70 or above (any income)' }] },
      { rules: [{ field: 'bpl', op: 'eq', value: true, why: 'poor household – name must be on the official beneficiary list' }], cap: 'maybe' },
    ],
    note: {
      en: 'Poor households must also be on the official beneficiary list. In Telangana, PM-JAY works together with Aarogyasri at the same hospitals.',
      hi: 'गरीब परिवारों का नाम आधिकारिक सूची में होना चाहिए। तेलंगाना में पीएम-जेएवाई और आरोग्यश्री एक ही अस्पतालों में साथ चलते हैं।',
      te: 'పేద కుటుంబాలు అధికారిక జాబితాలో ఉండాలి. తెలంగాణలో పీఎం-జేఏవై, ఆరోగ్యశ్రీ ఒకే ఆసుపత్రుల్లో కలిసి పనిచేస్తాయి.',
    },
    ruleText: 'Covers deprived households identified through SECC 2011 and state lists, and all senior citizens aged 70 years and above irrespective of income.',
    documents: ['Aadhaar card', 'Ration card', 'Mobile number linked to Aadhaar'],
    whereToApply: { en: 'Any empanelled hospital (Aarogyamitra desk), Common Service Centre, or beneficiary.nha.gov.in', hi: 'कोई भी सूचीबद्ध अस्पताल (आरोग्यमित्र डेस्क), कॉमन सर्विस सेंटर, या beneficiary.nha.gov.in', te: 'ఏదైనా ఎంపానెల్ ఆసుపత్రి (ఆరోగ్యమిత్ర), కామన్ సర్వీస్ సెంటర్ లేదా beneficiary.nha.gov.in' },
    amount: {
      en: 'Up to ₹5 lakh of treatment per family per year.',
      hi: 'प्रति परिवार प्रति वर्ष ₹5 लाख तक का इलाज।',
      te: 'కుటుంబానికి సంవత్సరానికి ₹5 లక్షల వరకు చికిత్స.',
    },
    steps: {
      en: [
        'Check your name at beneficiary.nha.gov.in using your Aadhaar-linked mobile.',
        'Get your Ayushman card made with eKYC at a CSC or at a hospital Aarogyamitra desk.',
        'Show the card at any empanelled hospital for cashless treatment.',
      ],
      hi: [
        'आधार से जुड़े मोबाइल से beneficiary.nha.gov.in पर नाम जाँचें।',
        'CSC या अस्पताल के आरोग्यमित्र डेस्क पर eKYC से आयुष्मान कार्ड बनवाएँ।',
        'किसी भी सूचीबद्ध अस्पताल में कार्ड दिखाकर बिना पैसे इलाज कराएँ।',
      ],
      te: [
        'ఆధార్‌కు లింక్ అయిన మొబైల్‌తో beneficiary.nha.gov.in లో మీ పేరు చూసుకోండి.',
        'CSCలో లేదా ఆసుపత్రి ఆరోగ్యమిత్ర వద్ద eKYCతో ఆయుష్మాన్ కార్డు చేయించుకోండి.',
        'ఏదైనా ఎంపానెల్ ఆసుపత్రిలో కార్డు చూపించి నగదు లేకుండా చికిత్స పొందండి.',
      ],
    },
    status: {
      en: 'beneficiary.nha.gov.in, or call 14555.',
      hi: 'beneficiary.nha.gov.in, या 14555 पर कॉल करें।',
      te: 'beneficiary.nha.gov.in, లేదా 14555కు కాల్ చేయండి.',
    },
    helplines: [
      { n: '14555', label: { en: 'Ayushman Bharat helpline', hi: 'आयुष्मान भारत हेल्पलाइन', te: 'ఆయుష్మాన్ భారత్ హెల్ప్‌లైన్' } },
    ],
    linked: ['aarogyasri'],
    source: 'https://pmjay.gov.in/',
    letter: false,
    checkedOn: CHECKED_ON,
  },

  // ---------------------------------------------------------------- food
  {
    id: 'nfsa-ration',
    level: 'central',
    name: {
      en: 'Free monthly ration (PMGKAY / National Food Security Act)',
      hi: 'मुफ़्त मासिक राशन (पीएमजीकेएवाई / राष्ट्रीय खाद्य सुरक्षा अधिनियम)',
      te: 'ఉచిత నెలవారీ రేషన్ (పీఎంజీకేఏవై / జాతీయ ఆహార భద్రత చట్టం)',
    },
    benefit: {
      en: 'Free rice every month at your ration shop.',
      hi: 'राशन दुकान पर हर महीने मुफ़्त चावल।',
      te: 'రేషన్ షాపులో ప్రతి నెలా ఉచిత బియ్యం.',
    },
    rules: [
      { field: 'rationCard', op: 'neq', value: 'none', why: 'has a white ration card (apply for one first if you have none)' },
      { field: 'bpl', op: 'eq', value: true, why: 'family holds a food security (white / Antyodaya) ration card' },
    ],
    ruleText: 'Under the National Food Security Act, Antyodaya (AAY) households receive 35 kg of foodgrains per month and priority households 5 kg per person per month, free of cost since January 2023 under PMGKAY. In Telangana, priority households receive 5 kg rice from the Centre plus 1 kg from the State.',
    documents: ['Food security (ration) card', 'Aadhaar card (for fingerprint verification)'],
    whereToApply: { en: 'Your fair price (ration) shop', hi: 'आपकी उचित मूल्य (राशन) दुकान', te: 'మీ రేషన్ (చౌక ధరల) దుకాణం' },
    amount: {
      en: '6 kg rice per person a month in Telangana (5 kg Centre + 1 kg State), or 35 kg per family on an Antyodaya card. Free.',
      hi: 'तेलंगाना में हर व्यक्ति को महीने में 6 किलो चावल (5 किलो केंद्र + 1 किलो राज्य), अंत्योदय कार्ड पर परिवार को 35 किलो। मुफ़्त।',
      te: 'తెలంగాణలో ఒక్కొక్కరికి నెలకు 6 కిలోల బియ్యం (కేంద్రం 5 + రాష్ట్రం 1), అంత్యోదయ కార్డుకు కుటుంబానికి 35 కిలోలు. ఉచితం.',
    },
    steps: {
      en: [
        'Go to your ration shop on any day it is open that month.',
        'Give your fingerprint (Aadhaar) on the machine.',
        'Collect your rice and check the weight on the printed or SMS receipt.',
      ],
      hi: [
        'महीने में दुकान खुली होने पर किसी भी दिन राशन दुकान जाएँ।',
        'मशीन पर अंगूठा (आधार) लगाएँ।',
        'चावल लें और पर्ची या SMS में वज़न मिलाएँ।',
      ],
      te: [
        'నెలలో షాపు తెరిచి ఉన్న ఏ రోజైనా రేషన్ షాపుకు వెళ్ళండి.',
        'మెషీన్‌పై వేలిముద్ర (ఆధార్) వేయండి.',
        'బియ్యం తీసుకుని, రసీదు లేదా SMSలో బరువు సరిచూసుకోండి.',
      ],
    },
    status: {
      en: 'Check your card and monthly allocation at epds.telangana.gov.in',
      hi: 'epds.telangana.gov.in पर कार्ड और महीने का कोटा देखें।',
      te: 'epds.telangana.gov.in లో మీ కార్డు, నెలవారీ కోటా చూడండి.',
    },
    helplines: [CIVIL_SUPPLIES_HELPLINE],
    checks: {
      en: ['Every family member on the card needs Aadhaar eKYC done, or their share may stop.'],
      hi: ['कार्ड पर हर सदस्य का आधार eKYC होना चाहिए, वरना उनका हिस्सा रुक सकता है।'],
      te: ['కార్డులోని ప్రతి సభ్యునికి ఆధార్ eKYC పూర్తి కావాలి, లేకపోతే వారి వాటా ఆగిపోవచ్చు.'],
    },
    linked: ['aarogyasri', 'gruha-jyothi', 'mahalakshmi-gas'],
    source: 'https://dfpd.gov.in/',
    letter: false, // collected at the ration shop; there is nothing to apply for
    checkedOn: CHECKED_ON,
  },
  {
    id: 'ts-food-security-card',
    level: 'telangana',
    name: {
      en: 'Apply for a Telangana Food Security (ration) Card',
      hi: 'तेलंगाना खाद्य सुरक्षा (राशन) कार्ड के लिए आवेदन',
      te: 'తెలంగాణ ఆహార భద్రత (రేషన్) కార్డుకు దరఖాస్తు',
    },
    benefit: {
      en: 'Gives your family free monthly ration, and is the proof most pensions and welfare schemes ask for.',
      hi: 'इससे परिवार को हर महीने मुफ़्त राशन मिलता है, और ज़्यादातर पेंशन व योजनाओं में यही प्रमाण माँगा जाता है।',
      te: 'దీనితో కుటుంబానికి ప్రతి నెలా ఉచిత రేషన్ వస్తుంది, చాలా పెన్షన్లు, పథకాలకు ఇదే రుజువుగా అడుగుతారు.',
    },
    rules: [
      { field: 'rationCard', op: 'eq', value: 'none', why: 'family has no ration card yet' },
    ],
    // Only relevant to people who said they have no card; never shown as a guess.
    onlyIfKnown: ['rationCard'],
    capStatus: 'maybe', // income and land limits are checked at the office
    note: {
      en: 'Limits: family income up to ₹1.5 lakh a year in villages or ₹2 lakh in towns; in villages, land below 3.5 acres irrigated or 7.5 acres unirrigated.',
      hi: 'सीमा: गाँव में सालाना आय ₹1.5 लाख तक, शहर में ₹2 लाख तक; गाँव में ज़मीन 3.5 एकड़ सिंचित या 7.5 एकड़ असिंचित से कम।',
      te: 'పరిమితి: గ్రామాల్లో కుటుంబ ఆదాయం సంవత్సరానికి ₹1.5 లక్షల వరకు, పట్టణాల్లో ₹2 లక్షల వరకు; గ్రామాల్లో భూమి 3.5 ఎకరాల తరి లేదా 7.5 ఎకరాల మెట్ట కంటే తక్కువ.',
    },
    ruleText: 'Telangana food security card eligibility: annual family income up to Rs 1.5 lakh in rural areas and Rs 2 lakh in urban areas; in rural areas, land below 3.5 acres irrigated or 7.5 acres unirrigated. Applicants must not already hold a food security card. Aadhaar e-KYC is required for all family members.',
    documents: ['Aadhaar card of every family member', 'Address / residence proof', 'Bank passbook', 'Income details (an income certificate may be asked)'],
    whereToApply: { en: 'MeeSeva centre or epds.telangana.gov.in', hi: 'MeeSeva केंद्र या epds.telangana.gov.in', te: 'మీసేవ కేంద్రం లేదా epds.telangana.gov.in' },
    amount: {
      en: 'The card itself is free. It opens the door to free rice, Aarogyasri, the ₹500 gas cylinder and free power.',
      hi: 'कार्ड मुफ़्त है। इससे मुफ़्त चावल, आरोग्यश्री, ₹500 गैस और मुफ़्त बिजली का रास्ता खुलता है।',
      te: 'కార్డు ఉచితం. దీనితో ఉచిత బియ్యం, ఆరోగ్యశ్రీ, ₹500 గ్యాస్, ఉచిత విద్యుత్‌కు దారి తెరుచుకుంటుంది.',
    },
    steps: {
      en: [
        'Go to a MeeSeva centre with the Aadhaar of every family member.',
        'Apply for a new food security card; eKYC is done for each member.',
        'Officials verify income and land. Keep the application number.',
      ],
      hi: [
        'परिवार के हर सदस्य का आधार लेकर MeeSeva केंद्र जाएँ।',
        'नए खाद्य सुरक्षा कार्ड का आवेदन करें; हर सदस्य का eKYC होगा।',
        'अधिकारी आय और ज़मीन जाँचते हैं। आवेदन संख्या संभालकर रखें।',
      ],
      te: [
        'కుటుంబంలో అందరి ఆధార్‌తో మీసేవ కేంద్రానికి వెళ్ళండి.',
        'కొత్త ఆహార భద్రత కార్డుకు దరఖాస్తు చేయండి; ప్రతి ఒక్కరికి eKYC చేస్తారు.',
        'అధికారులు ఆదాయం, భూమి తనిఖీ చేస్తారు. దరఖాస్తు నంబర్ దాచుకోండి.',
      ],
    },
    status: {
      en: 'epds.telangana.gov.in, with your MeeSeva application number.',
      hi: 'epds.telangana.gov.in पर MeeSeva आवेदन संख्या से स्थिति देखें।',
      te: 'epds.telangana.gov.in లో మీసేవ దరఖాస్తు నంబర్‌తో స్థితి చూడండి.',
    },
    helplines: [CIVIL_SUPPLIES_HELPLINE],
    linked: ['nfsa-ration', 'aarogyasri', 'gruha-jyothi', 'mahalakshmi-gas'],
    source: 'https://epds.telangana.gov.in/FoodSecurityAct/',
    checkedOn: CHECKED_ON,
  },

  // ---------------------------------------------------------------- housing
  {
    id: 'indiramma-indlu',
    level: 'telangana',
    name: {
      en: 'Indiramma Indlu (house building support), Telangana',
      hi: 'इंदिरम्मा इंडलु (घर बनाने में सहायता), तेलंगाना',
      te: 'ఇందిరమ్మ ఇండ్లు (ఇల్లు కట్టుకునేందుకు సహాయం), తెలంగాణ',
    },
    benefit: {
      en: 'Money to build a pucca house for poor families who do not own one.',
      hi: 'जिन गरीब परिवारों के पास पक्का घर नहीं, उन्हें घर बनाने के लिए पैसा।',
      te: 'పక్కా ఇల్లు లేని పేద కుటుంబాలకు ఇల్లు కట్టుకునేందుకు డబ్బు.',
    },
    rules: [
      { field: 'rationCard', op: 'neq', value: 'none', why: 'has a white ration card (apply for one first if you have none)' },
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'bpl', op: 'eq', value: true, why: 'BPL household (white ration card)' },
      { field: 'ownsHouse', op: 'eq', value: false, why: 'family does not own a pucca house' },
    ],
    capStatus: 'maybe', // beneficiaries are chosen through survey lists
    note: {
      en: 'Beneficiaries are chosen by survey into lists: L1 (own plot, no pucca house), L2 (no plot, no house) and L3 (already own a pucca house or vehicle, not eligible).',
      hi: 'सर्वे से सूचियाँ बनती हैं: L1 (अपना प्लॉट, पक्का घर नहीं), L2 (न प्लॉट, न घर), L3 (पक्का घर या वाहन है, पात्र नहीं)।',
      te: 'సర్వే ద్వారా జాబితాలు: L1 (సొంత స్థలం, పక్కా ఇల్లు లేదు), L2 (స్థలం లేదు, ఇల్లు లేదు), L3 (పక్కా ఇల్లు లేదా వాహనం ఉంది, అర్హత లేదు).',
    },
    ruleText: 'Indiramma Indlu provides Rs 5 lakh in instalments to BPL families without a house to build on their own plot, and a plot plus Rs 5 lakh to families without a plot. Applications were taken through Praja Palana; status is on indirammaindlu.telangana.gov.in.',
    documents: ['White ration card', 'Aadhaar card', 'Praja Palana application receipt', 'Plot documents (if you have a plot)', 'Bank passbook'],
    whereToApply: { en: 'Praja Palana / Gram Sabha, Gram Panchayat or municipal office', hi: 'प्रजा पालना / ग्राम सभा, ग्राम पंचायत या नगरपालिका कार्यालय', te: 'ప్రజాపాలన / గ్రామసభ, గ్రామ పంచాయతీ లేదా మున్సిపల్ కార్యాలయం' },
    amount: {
      en: '₹5 lakh, paid in four instalments as construction moves ahead. Families without a plot may get a plot plus ₹5 lakh.',
      hi: '₹5 लाख, निर्माण आगे बढ़ने पर चार किस्तों में। जिनके पास प्लॉट नहीं, उन्हें प्लॉट और ₹5 लाख मिल सकते हैं।',
      te: '₹5 లక్షలు, నిర్మాణం జరిగే కొద్దీ నాలుగు విడతలుగా. స్థలం లేనివారికి స్థలం, ₹5 లక్షలు రావచ్చు.',
    },
    steps: {
      en: [
        'Applications were taken in Praja Palana and Gram Sabhas. Keep your receipt.',
        'Officials survey your home and place you in list L1, L2 or L3.',
        'If selected, start construction; each stage is checked before the next instalment.',
      ],
      hi: [
        'आवेदन प्रजा पालना और ग्राम सभाओं में लिए गए थे। रसीद संभालकर रखें।',
        'अधिकारी घर का सर्वे करके L1, L2 या L3 सूची में डालते हैं।',
        'चयन होने पर निर्माण शुरू करें; हर चरण की जाँच के बाद अगली किस्त आती है।',
      ],
      te: [
        'దరఖాస్తులు ప్రజాపాలన, గ్రామసభల్లో తీసుకున్నారు. రసీదు దాచుకోండి.',
        'అధికారులు మీ ఇంటిని సర్వే చేసి L1, L2 లేదా L3 జాబితాలో పెడతారు.',
        'ఎంపికైతే నిర్మాణం మొదలుపెట్టండి; ప్రతి దశ తనిఖీ తర్వాత తదుపరి విడత వస్తుంది.',
      ],
    },
    status: {
      en: 'indirammaindlu.telangana.gov.in → "Application Search", with Aadhaar, mobile, ration (FSC) or application number.',
      hi: 'indirammaindlu.telangana.gov.in → "Application Search", आधार, मोबाइल, राशन (FSC) या आवेदन संख्या से।',
      te: 'indirammaindlu.telangana.gov.in → "Application Search", ఆధార్, మొబైల్, రేషన్ (FSC) లేదా దరఖాస్తు నంబర్‌తో.',
    },
    helplines: [
      { n: '040-29390057', label: { en: 'Indiramma Indlu helpline', hi: 'इंदिरम्मा इंडलु हेल्पलाइन', te: 'ఇందిరమ్మ ఇండ్లు హెల్ప్‌లైన్' } },
    ],
    checks: {
      en: ['If you disagree with your list category, you can raise a grievance on the same portal.'],
      hi: ['सूची की श्रेणी से असहमत हैं तो उसी पोर्टल पर शिकायत कर सकते हैं।'],
      te: ['మీ జాబితా వర్గంతో ఏకీభవించకపోతే, అదే పోర్టల్‌లో ఫిర్యాదు చేయవచ్చు.'],
    },
    linked: ['gruha-jyothi'],
    source: 'https://indirammaindlu.telangana.gov.in/',
    checkedOn: CHECKED_ON,
  },

  // ---------------------------------------------------------------- marriage
  {
    id: 'kalyana-lakshmi',
    level: 'telangana',
    name: {
      en: 'Kalyana Lakshmi / Shaadi Mubarak (marriage help for daughters), Telangana',
      hi: 'कल्याण लक्ष्मी / शादी मुबारक (बेटी की शादी में मदद), तेलंगाना',
      te: 'కళ్యాణ లక్ష్మి / షాదీ ముబారక్ (కూతురి పెళ్లికి సహాయం), తెలంగాణ',
    },
    benefit: {
      en: 'One-time money for a daughter’s marriage, paid to her mother’s bank account.',
      hi: 'बेटी की शादी के लिए एक बार की राशि, माँ के बैंक खाते में।',
      te: 'కూతురి పెళ్లికి ఒక్కసారి ఇచ్చే మొత్తం, తల్లి బ్యాంక్ ఖాతాలో.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'daughterMarriage', op: 'eq', value: true, why: "a daughter's marriage in the family" },
      { field: 'community', op: 'in', value: ['sc', 'st', 'bc', 'minority'], why: 'SC, ST, BC/EBC or minority family' },
    ],
    // Only for people who mentioned a daughter's marriage.
    onlyIfKnown: ['daughterMarriage'],
    capStatus: 'maybe', // income limit and the bride's age are checked by officials
    note: {
      en: 'Kalyana Lakshmi is for SC, ST, BC and EBC families; Shaadi Mubarak for minority families. The bride must be 18 or older. Family income up to ₹2 lakh a year (₹1.5 lakh for rural BC/EBC).',
      hi: 'कल्याण लक्ष्मी SC, ST, BC और EBC परिवारों के लिए; शादी मुबारक अल्पसंख्यक परिवारों के लिए। दुल्हन 18 या ज़्यादा की हो। परिवार की आय साल में ₹2 लाख तक (ग्रामीण BC/EBC के लिए ₹1.5 लाख)।',
      te: 'కళ్యాణ లక్ష్మి SC, ST, BC, EBC కుటుంబాలకు; షాదీ ముబారక్ మైనారిటీ కుటుంబాలకు. వధువుకు 18 ఏళ్ళు నిండి ఉండాలి. కుటుంబ ఆదాయం సంవత్సరానికి ₹2 లక్షల వరకు (గ్రామీణ BC/EBCకి ₹1.5 లక్షలు).',
    },
    ruleText: 'Kalyana Lakshmi (SC/ST/BC/EBC) and Shaadi Mubarak (minorities) give Rs 1,00,116 one time for the marriage of a bride aged 18 or above, where parental income is up to Rs 2 lakh a year (Rs 1.5 lakh for rural BC/EBC). Applications are made on the Telangana ePASS portal; the amount is paid to the bride’s mother’s bank account.',
    documents: ['Income certificate', 'Caste certificate', "Bride's Aadhaar card", "Bride's mother's Aadhaar card", "Groom's Aadhaar card", "Bride's age proof", "Mother's bank passbook", 'Wedding card (if available)'],
    whereToApply: { en: 'Telangana ePASS portal (telanganaepass.cgg.gov.in) through MeeSeva, or at the Tahsildar office', hi: 'तेलंगाना ePASS पोर्टल (telanganaepass.cgg.gov.in) MeeSeva के ज़रिए, या तहसीलदार कार्यालय', te: 'తెలంగాణ ePASS పోర్టల్ (telanganaepass.cgg.gov.in) మీసేవ ద్వారా, లేదా తహసీల్దార్ కార్యాలయం' },
    amount: {
      en: '₹1,00,116, one time, into the bride’s mother’s bank account.',
      hi: '₹1,00,116, एक बार, दुल्हन की माँ के बैंक खाते में।',
      te: '₹1,00,116, ఒక్కసారి, వధువు తల్లి బ్యాంక్ ఖాతాలో.',
    },
    steps: {
      en: [
        'Get the income certificate and caste certificate from MeeSeva first.',
        'Apply on the Telangana ePASS portal (Kalyana Lakshmi or Shaadi Mubarak), or ask MeeSeva to do it.',
        'Upload the documents, including the mother’s bank passbook. Note the application number.',
        'Officials verify; after sanction the money goes to the mother’s account.',
      ],
      hi: [
        'पहले MeeSeva से आय प्रमाणपत्र और जाति प्रमाणपत्र बनवाएँ।',
        'तेलंगाना ePASS पोर्टल पर (कल्याण लक्ष्मी या शादी मुबारक) आवेदन करें, या MeeSeva से कराएँ।',
        'माँ की बैंक पासबुक सहित कागज़ अपलोड करें। आवेदन संख्या लिख लें।',
        'अधिकारी जाँच करते हैं; मंज़ूरी के बाद पैसा माँ के खाते में जाता है।',
      ],
      te: [
        'ముందుగా మీసేవలో ఆదాయ ధృవీకరణ, కుల ధృవీకరణ పత్రాలు తీసుకోండి.',
        'తెలంగాణ ePASS పోర్టల్‌లో (కళ్యాణ లక్ష్మి లేదా షాదీ ముబారక్) దరఖాస్తు చేయండి, లేదా మీసేవలో చేయించండి.',
        'తల్లి బ్యాంక్ పాస్‌బుక్‌తో సహా పత్రాలు అప్‌లోడ్ చేయండి. దరఖాస్తు నంబర్ రాసుకోండి.',
        'అధికారులు తనిఖీ చేస్తారు; మంజూరైన తర్వాత డబ్బు తల్లి ఖాతాలో పడుతుంది.',
      ],
    },
    status: {
      en: 'Telangana ePASS portal → Kalyana Lakshmi / Shaadi Mubarak status, with your application number.',
      hi: 'तेलंगाना ePASS पोर्टल → कल्याण लक्ष्मी / शादी मुबारक स्थिति, आवेदन संख्या से।',
      te: 'తెలంగాణ ePASS పోర్టల్ → కళ్యాణ లక్ష్మి / షాదీ ముబారక్ స్థితి, దరఖాస్తు నంబర్‌తో.',
    },
    checks: {
      en: ['The bride must be 18 or older; her age proof is checked.', "Update the mother's bank account details on the portal; this is now required for verification."],
      hi: ['दुल्हन 18 या ज़्यादा की हो; उम्र का प्रमाण जाँचा जाता है।', 'पोर्टल पर माँ के बैंक खाते की जानकारी अपडेट करें; जाँच के लिए यह अब ज़रूरी है।'],
      te: ['వధువుకు 18 ఏళ్ళు నిండి ఉండాలి; వయస్సు రుజువు తనిఖీ చేస్తారు.', 'పోర్టల్‌లో తల్లి బ్యాంక్ ఖాతా వివరాలు అప్‌డేట్ చేయండి; తనిఖీకి ఇప్పుడు ఇది తప్పనిసరి.'],
    },
    linked: [],
    source: 'https://telanganaepass.cgg.gov.in/',
    checkedOn: CHECKED_ON,
  },

  // ---------------------------------------------------------------- household guarantees
  {
    id: 'gruha-jyothi',
    level: 'telangana',
    name: {
      en: 'Gruha Jyothi (free electricity up to 200 units), Telangana',
      hi: 'गृह ज्योति (200 यूनिट तक मुफ़्त बिजली), तेलंगाना',
      te: 'గృహజ్యోతి (200 యూనిట్ల వరకు ఉచిత విద్యుత్), తెలంగాణ',
    },
    benefit: {
      en: 'A zero electricity bill for homes that use up to 200 units a month.',
      hi: 'महीने में 200 यूनिट तक बिजली इस्तेमाल करने वाले घरों का बिल शून्य।',
      te: 'నెలకు 200 యూనిట్ల వరకు వాడే ఇళ్లకు సున్నా కరెంటు బిల్లు.',
    },
    rules: [
      { field: 'rationCard', op: 'neq', value: 'none', why: 'has a white ration card (apply for one first if you have none)' },
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'bpl', op: 'eq', value: true, why: 'family holds a white ration card' },
    ],
    capStatus: 'maybe', // given to white card holders who applied in Praja Palana
    note: {
      en: 'Given to white ration card holders who applied in Praja Palana. Tenants can get it too.',
      hi: 'प्रजा पालना में आवेदन करने वाले सफेद राशन कार्ड धारकों को मिलता है। किरायेदार भी पा सकते हैं।',
      te: 'ప్రజాపాలనలో దరఖాస్తు చేసిన తెల్ల రేషన్ కార్డుదారులకు వస్తుంది. అద్దెకు ఉండేవారికీ వస్తుంది.',
    },
    ruleText: 'Under Gruha Jyothi, eligible households (white ration card holders who applied in Praja Palana) receive a zero bill for consumption up to 200 units a month. Households using even one unit above 200 are not eligible for the zero bill that month.',
    documents: ['White ration card', 'Aadhaar card', 'Electricity bill (service number)', 'Praja Palana application receipt'],
    whereToApply: { en: 'Mandal (MPDO) or municipal office, with your Praja Palana receipt', hi: 'मंडल (MPDO) या नगरपालिका कार्यालय, प्रजा पालना रसीद के साथ', te: 'మండల (MPDO) లేదా మున్సిపల్ కార్యాలయం, ప్రజాపాలన రసీదుతో' },
    amount: {
      en: 'Zero bill every month you use 200 units or less.',
      hi: 'जिस महीने 200 यूनिट या कम इस्तेमाल हो, बिल शून्य।',
      te: '200 యూనిట్లు లేదా తక్కువ వాడిన ప్రతి నెలా సున్నా బిల్లు.',
    },
    steps: {
      en: [
        'Your Praja Palana application must link your white ration card and electricity service number.',
        'Each month the meter reader issues a zero bill if usage is 200 units or less.',
        PRAJA_PALANA_STEPS_TAIL.en,
      ],
      hi: [
        'प्रजा पालना आवेदन में सफेद राशन कार्ड और बिजली सर्विस नंबर जुड़ा होना चाहिए।',
        'हर महीने 200 यूनिट या कम खपत पर मीटर रीडर शून्य बिल देता है।',
        PRAJA_PALANA_STEPS_TAIL.hi,
      ],
      te: [
        'ప్రజాపాలన దరఖాస్తులో తెల్ల రేషన్ కార్డు, కరెంటు సర్వీస్ నంబర్ లింక్ అయి ఉండాలి.',
        'ప్రతి నెలా 200 యూనిట్లు లేదా తక్కువ వాడితే మీటర్ రీడర్ సున్నా బిల్లు ఇస్తారు.',
        PRAJA_PALANA_STEPS_TAIL.te,
      ],
    },
    status: {
      en: 'Your monthly bill shows it. If you still get a full bill, ask at the Mandal or municipal office for verification.',
      hi: 'महीने का बिल ही बताता है। फिर भी पूरा बिल आए तो मंडल या नगरपालिका कार्यालय में जाँच के लिए कहें।',
      te: 'నెలవారీ బిల్లులోనే తెలుస్తుంది. అయినా పూర్తి బిల్లు వస్తే మండల లేదా మున్సిపల్ కార్యాలయంలో తనిఖీ కోరండి.',
    },
    checks: {
      en: ['Using even 1 unit over 200 in a month means paying the full bill for that month.'],
      hi: ['महीने में 200 से 1 यूनिट भी ज़्यादा हुआ तो उस महीने का पूरा बिल देना होगा।'],
      te: ['నెలలో 200 కంటే ఒక్క యూనిట్ ఎక్కువైనా, ఆ నెల పూర్తి బిల్లు కట్టాలి.'],
    },
    linked: ['mahalakshmi-gas'],
    source: 'https://telanganatoday.com/gruha-jyothi-scheme-beneficiaries-to-pay-full-bill-if-usage-exceeds-200-units',
    letter: false,
    checkedOn: CHECKED_ON,
  },
  {
    id: 'mahalakshmi-gas',
    level: 'telangana',
    name: {
      en: 'Mahalakshmi ₹500 gas cylinder, Telangana',
      hi: 'महालक्ष्मी ₹500 गैस सिलेंडर, तेलंगाना',
      te: 'మహాలక్ష్మి ₹500 గ్యాస్ సిలిండర్, తెలంగాణ',
    },
    benefit: {
      en: 'Cooking gas refills at an effective price of ₹500.',
      hi: 'रसोई गैस रिफ़िल असल में ₹500 में।',
      te: 'వంట గ్యాస్ రీఫిల్ నికరంగా ₹500కే.',
    },
    rules: [
      { field: 'rationCard', op: 'neq', value: 'none', why: 'has a white ration card (apply for one first if you have none)' },
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'bpl', op: 'eq', value: true, why: 'family holds a white ration card' },
    ],
    capStatus: 'maybe', // given to white card holders who applied in Praja Palana and have an LPG connection
    note: {
      en: 'For white ration card holders who applied in Praja Palana and have an LPG connection.',
      hi: 'प्रजा पालना में आवेदन करने वाले, LPG कनेक्शन वाले सफेद राशन कार्ड धारकों के लिए।',
      te: 'ప్రజాపాలనలో దరఖాస్తు చేసి, LPG కనెక్షన్ ఉన్న తెల్ల రేషన్ కార్డుదారులకు.',
    },
    ruleText: 'Under the Mahalakshmi scheme, white ration card holders who applied in Praja Palana get domestic LPG refills at Rs 500. The consumer pays the full price at delivery and the subsidy above Rs 500 is credited to the bank account by DBT.',
    documents: ['White ration card', 'Aadhaar card', 'LPG consumer number', 'Bank passbook'],
    whereToApply: { en: 'Mandal (MPDO) or municipal office, with your Praja Palana receipt', hi: 'मंडल (MPDO) या नगरपालिका कार्यालय, प्रजा पालना रसीद के साथ', te: 'మండల (MPDO) లేదా మున్సిపల్ కార్యాలయం, ప్రజాపాలన రసీదుతో' },
    amount: {
      en: 'You pay the full price at delivery; the amount above ₹500 comes back to your bank account.',
      hi: 'डिलीवरी पर पूरी कीमत देनी होती है; ₹500 से ऊपर की राशि बैंक खाते में वापस आती है।',
      te: 'డెలివరీ సమయంలో పూర్తి ధర చెల్లించాలి; ₹500 పైన మొత్తం మీ బ్యాంక్ ఖాతాకు తిరిగి వస్తుంది.',
    },
    steps: {
      en: [
        'Book your refill as usual and pay the full price at delivery.',
        'The subsidy is credited to your Aadhaar-linked bank account.',
        PRAJA_PALANA_STEPS_TAIL.en,
      ],
      hi: [
        'हमेशा की तरह रिफ़िल बुक करें और डिलीवरी पर पूरी कीमत दें।',
        'सब्सिडी आधार से जुड़े बैंक खाते में आती है।',
        PRAJA_PALANA_STEPS_TAIL.hi,
      ],
      te: [
        'ఎప్పటిలాగే రీఫిల్ బుక్ చేసి, డెలివరీలో పూర్తి ధర చెల్లించండి.',
        'సబ్సిడీ ఆధార్‌కు లింక్ అయిన బ్యాంక్ ఖాతాలో జమ అవుతుంది.',
        PRAJA_PALANA_STEPS_TAIL.te,
      ],
    },
    status: {
      en: 'Check your bank passbook after each refill.',
      hi: 'हर रिफ़िल के बाद बैंक पासबुक देखें।',
      te: 'ప్రతి రీఫిల్ తర్వాత బ్యాంక్ పాస్‌బుక్ చూడండి.',
    },
    helplines: [CIVIL_SUPPLIES_HELPLINE],
    checks: {
      en: ['Subsidy payments have been delayed for many families. Keep each refill receipt as proof.'],
      hi: ['कई परिवारों की सब्सिडी देर से आई है। हर रिफ़िल की रसीद प्रमाण के लिए रखें।'],
      te: ['చాలా కుటుంబాలకు సబ్సిడీ ఆలస్యమైంది. ప్రతి రీఫిల్ రసీదు రుజువుగా ఉంచుకోండి.'],
    },
    linked: ['gruha-jyothi'],
    source: 'https://telanganatoday.com/nearly-40-lakh-consumers-to-get-rs-500-lpg-cylinders',
    letter: false,
    checkedOn: CHECKED_ON,
  },
  {
    id: 'free-bus-women',
    level: 'telangana',
    name: {
      en: 'Mahalakshmi free bus travel for women, Telangana',
      hi: 'महालक्ष्मी: महिलाओं के लिए मुफ़्त बस यात्रा, तेलंगाना',
      te: 'మహాలక్ష్మి: మహిళలకు ఉచిత బస్సు ప్రయాణం, తెలంగాణ',
    },
    benefit: {
      en: 'Free travel in TGSRTC Palle Velugu and Express buses within Telangana.',
      hi: 'तेलंगाना के अंदर TGSRTC पल्ले वेलुगु और एक्सप्रेस बसों में मुफ़्त यात्रा।',
      te: 'తెలంగాణలో TGSRTC పల్లె వెలుగు, ఎక్స్‌ప్రెస్ బస్సుల్లో ఉచిత ప్రయాణం.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'gender', op: 'in', value: ['female', 'transgender'], why: 'woman, girl or transgender person' },
    ],
    onlyIfKnown: ['gender'],
    ruleText: 'Under Mahalakshmi, girls, women and transgender persons resident in Telangana travel free in TGSRTC Palle Velugu and Express buses within the State, on showing an identity card with a Telangana address; a zero ticket is issued. On inter-state buses travel is free up to the State border.',
    documents: ['Aadhaar card (Telangana address)'],
    whereToApply: { en: 'No application. Show your ID to the bus conductor.', hi: 'कोई आवेदन नहीं। बस कंडक्टर को पहचान पत्र दिखाएँ।', te: 'దరఖాస్తు అవసరం లేదు. బస్సు కండక్టర్‌కు గుర్తింపు కార్డు చూపించండి.' },
    amount: {
      en: 'Free, every trip, with no distance limit inside Telangana.',
      hi: 'हर यात्रा मुफ़्त, तेलंगाना के अंदर कोई दूरी सीमा नहीं।',
      te: 'ప్రతి ప్రయాణం ఉచితం, తెలంగాణలో దూర పరిమితి లేదు.',
    },
    steps: {
      en: [
        'Board a TGSRTC Palle Velugu or Express bus.',
        'Show your original Aadhaar (with a Telangana address) to the conductor.',
        'Take the "zero ticket" the conductor gives you.',
      ],
      hi: [
        'TGSRTC पल्ले वेलुगु या एक्सप्रेस बस में चढ़ें।',
        'कंडक्टर को असली आधार (तेलंगाना पते वाला) दिखाएँ।',
        'कंडक्टर से "ज़ीरो टिकट" लें।',
      ],
      te: [
        'TGSRTC పల్లె వెలుగు లేదా ఎక్స్‌ప్రెస్ బస్సు ఎక్కండి.',
        'కండక్టర్‌కు అసలు ఆధార్ (తెలంగాణ చిరునామాతో) చూపించండి.',
        'కండక్టర్ ఇచ్చే "జీరో టికెట్" తీసుకోండి.',
      ],
    },
    checks: {
      en: ['On inter-state buses, travel is free only up to the Telangana border.'],
      hi: ['दूसरे राज्य जाने वाली बसों में यात्रा सिर्फ़ तेलंगाना सीमा तक मुफ़्त है।'],
      te: ['ఇతర రాష్ట్రాలకు వెళ్ళే బస్సుల్లో తెలంగాణ సరిహద్దు వరకే ఉచితం.'],
    },
    linked: [],
    source: 'https://telanganatoday.com/maha-lakshmi-scheme-ts-govt-issues-go-allowing-free-travel-for-women-on-tsrtc',
    letter: false,
    checkedOn: CHECKED_ON,
  },
];

module.exports = { schemes, CHECKED_ON };

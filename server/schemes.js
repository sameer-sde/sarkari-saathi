// Scheme catalogue for Sarkari Saathi.
//
// Every scheme carries:
//   - structured rules the engine evaluates (never the LLM)
//   - the rule text it is based on, so every answer can cite its source
//   - documents, where to apply, source URL and the date the rule was last checked
//
// IMPORTANT: this is prototype data compiled from public sources in Nov 2026.
// Scheme rules change by government order; verify on the official portal
// before relying on it. The UI shows this warning on every result.

const CHECKED_ON = '2026-11-27';

const schemes = [
  {
    id: 'nsap-widow',
    level: 'central',
    name: {
      en: 'Indira Gandhi National Widow Pension (NSAP)',
      hi: 'इंदिरा गांधी राष्ट्रीय विधवा पेंशन (NSAP)',
      te: 'ఇందిరా గాంధీ జాతీయ వితంతు పెన్షన్ (NSAP)',
    },
    benefit: {
      en: 'Monthly pension for widows from poor (BPL) households.',
      hi: 'गरीब (BPL) परिवारों की विधवाओं के लिए मासिक पेंशन।',
      te: 'పేద (BPL) కుటుంబాల వితంతువులకు నెలవారీ పెన్షన్.',
    },
    rules: [
      { field: 'maritalStatus', op: 'eq', value: 'widow', why: 'must be a widow' },
      { field: 'age', op: 'between', value: [40, 79], why: 'age 40 to 79' },
      { field: 'bpl', op: 'eq', value: true, why: 'household below poverty line (white ration card)' },
    ],
    ruleText: 'Widows aged 40–79 years belonging to a household below the poverty line, as per criteria prescribed by the Government of India.',
    documents: ['Aadhaar card', "Husband's death certificate", 'White ration card / BPL proof', 'Bank passbook', 'Age proof'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం' },
    source: 'https://nsap.nic.in/',
    checkedOn: CHECKED_ON,
  },
  {
    id: 'nsap-oldage',
    level: 'central',
    name: {
      en: 'Indira Gandhi National Old Age Pension (NSAP)',
      hi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन (NSAP)',
      te: 'ఇందిరా గాంధీ జాతీయ వృద్ధాప్య పెన్షన్ (NSAP)',
    },
    benefit: {
      en: 'Monthly pension for older people from poor (BPL) households.',
      hi: 'गरीब (BPL) परिवारों के बुजुर्गों के लिए मासिक पेंशन।',
      te: 'పేద (BPL) కుటుంబాల వృద్ధులకు నెలవారీ పెన్షన్.',
    },
    rules: [
      { field: 'age', op: 'gte', value: 60, why: 'age 60 or above' },
      { field: 'bpl', op: 'eq', value: true, why: 'household below poverty line (white ration card)' },
    ],
    ruleText: 'Persons aged 60 years or above belonging to a household below the poverty line, as per criteria prescribed by the Government of India.',
    documents: ['Aadhaar card', 'Age proof', 'White ration card / BPL proof', 'Bank passbook'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం' },
    source: 'https://nsap.nic.in/',
    checkedOn: CHECKED_ON,
  },
  {
    id: 'nsap-disability',
    level: 'central',
    name: {
      en: 'Indira Gandhi National Disability Pension (NSAP)',
      hi: 'इंदिरा गांधी राष्ट्रीय दिव्यांग पेंशन (NSAP)',
      te: 'ఇందిరా గాంధీ జాతీయ వికలాంగుల పెన్షన్ (NSAP)',
    },
    benefit: {
      en: 'Monthly pension for people with severe disability from BPL households.',
      hi: 'BPL परिवारों के गंभीर दिव्यांग लोगों के लिए मासिक पेंशन।',
      te: 'BPL కుటుంబాల్లోని తీవ్ర వైకల్యం ఉన్నవారికి నెలవారీ పెన్షన్.',
    },
    rules: [
      { field: 'disability', op: 'eq', value: true, why: 'person with a disability (severe / multiple, 80% or more)' },
      { field: 'age', op: 'between', value: [18, 79], why: 'age 18 to 79' },
      { field: 'bpl', op: 'eq', value: true, why: 'household below poverty line' },
    ],
    note: { en: 'Requires 80% or more disability on the certificate.', hi: 'प्रमाणपत्र पर 80% या अधिक दिव्यांगता आवश्यक है।', te: 'సర్టిఫికెట్‌పై 80% లేదా అంతకంటే ఎక్కువ వైకల్యం ఉండాలి.' },
    // The percentage on the certificate can't be confirmed by voice, so never more than "maybe".
    capStatus: 'maybe',
    ruleText: 'Persons aged 18–79 years with severe or multiple disabilities (80% and above), belonging to a household below the poverty line.',
    documents: ['Aadhaar card', 'Disability certificate (SADAREM)', 'White ration card / BPL proof', 'Bank passbook'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం' },
    source: 'https://nsap.nic.in/',
    checkedOn: CHECKED_ON,
  },
  {
    id: 'cheyutha-widow',
    level: 'telangana',
    name: {
      en: 'Cheyutha Widow Pension (formerly Aasara), Telangana',
      hi: 'चेयुता विधवा पेंशन (पहले आसरा), तेलंगाना',
      te: 'చేయూత వితంతు పెన్షన్ (గతంలో ఆసరా), తెలంగాణ',
    },
    benefit: {
      en: 'Telangana state monthly pension for widows.',
      hi: 'विधवाओं के लिए तेलंगाना राज्य की मासिक पेंशन।',
      te: 'వితంతువులకు తెలంగాణ రాష్ట్ర నెలవారీ పెన్షన్.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'maritalStatus', op: 'eq', value: 'widow', why: 'must be a widow' },
      { field: 'age', op: 'gte', value: 18, why: 'age 18 or above' },
      { field: 'bpl', op: 'eq', value: true, why: 'BPL household (white ration card / within income limit)' },
    ],
    ruleText: 'Widows aged 18 years and above from BPL households in Telangana. Aasara pensions were renamed Cheyutha; applications are taken in enrolment drives through Gram Panchayat, municipal offices and MeeSeva.',
    documents: ['Aadhaar card', "Husband's death certificate", "Husband's Aadhaar card", 'White ration card', 'Bank passbook'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre (during enrolment drives)', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र (नामांकन अभियान के दौरान)', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం (నమోదు సమయంలో)' },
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
      en: 'Telangana state monthly pension for older people.',
      hi: 'बुजुर्गों के लिए तेलंगाना राज्य की मासिक पेंशन।',
      te: 'వృద్ధులకు తెలంగాణ రాష్ట్ర నెలవారీ పెన్షన్.',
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
      en: 'The latest Cheyutha enrolment drive did not include new senior-citizen applications. Ask at the office whether enrolment is open.',
      hi: 'हाल के चेयुता नामांकन में नए वरिष्ठ नागरिक आवेदन शामिल नहीं थे। कार्यालय में पूछें कि नामांकन खुला है या नहीं।',
      te: 'ఇటీవలి చేయూత నమోదులో కొత్త వృద్ధుల దరఖాస్తులు తీసుకోలేదు. నమోదు తెరిచి ఉందో లేదో కార్యాలయంలో అడగండి.',
    },
    ruleText: 'Senior citizens aged 57 years and above from BPL households in Telangana (age limit reduced to 57). New senior-citizen enrolment was excluded from the 2026 enrolment drive.',
    documents: ['Aadhaar card', 'Age proof', 'White ration card', 'Bank passbook'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం' },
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
      en: 'Telangana state monthly pension for people with disabilities.',
      hi: 'दिव्यांग लोगों के लिए तेलंगाना राज्य की मासिक पेंशन।',
      te: 'వికలాంగులకు తెలంగాణ రాష్ట్ర నెలవారీ పెన్షన్.',
    },
    rules: [
      { field: 'state', op: 'eq', value: 'telangana', why: 'resident of Telangana' },
      { field: 'disability', op: 'eq', value: true, why: 'person with a disability (40% or more, SADAREM certificate)' },
    ],
    note: { en: 'Requires a SADAREM certificate showing 40% or more disability. No age limit.', hi: '40% या अधिक दिव्यांगता वाला SADAREM प्रमाणपत्र आवश्यक है। कोई आयु सीमा नहीं।', te: '40% లేదా అంతకంటే ఎక్కువ వైకల్యం చూపే సదరం సర్టిఫికెట్ కావాలి. వయస్సు పరిమితి లేదు.' },
    ruleText: 'Persons with disabilities of 40% and above, certified through SADAREM, irrespective of age, resident in Telangana.',
    documents: ['Aadhaar card', 'SADAREM disability certificate', 'White ration card', 'Bank passbook'],
    whereToApply: { en: 'Gram Panchayat / Municipal office or MeeSeva centre', hi: 'ग्राम पंचायत / नगरपालिका कार्यालय या MeeSeva केंद्र', te: 'గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయం లేదా మీసేవ కేంద్రం' },
    source: 'https://cheyutha.telangana.gov.in/',
    checkedOn: CHECKED_ON,
  },
  {
    id: 'pm-kisan',
    level: 'central',
    name: {
      en: 'PM-KISAN (farmer income support)',
      hi: 'पीएम-किसान (किसान आय सहायता)',
      te: 'పీఎం-కిసాన్ (రైతు ఆదాయ సహాయం)',
    },
    benefit: {
      en: '₹6,000 a year in three instalments to landholding farmer families.',
      hi: 'भूमिधारक किसान परिवारों को साल में ₹6,000, तीन किस्तों में।',
      te: 'భూమి ఉన్న రైతు కుటుంబాలకు సంవత్సరానికి ₹6,000, మూడు విడతలుగా.',
    },
    rules: [
      { field: 'ownsLand', op: 'eq', value: true, why: 'family owns cultivable land in its name' },
      { field: 'occupation', op: 'eq', value: 'farmer', why: 'farming family' },
      { field: 'incomeTaxPayer', op: 'neq', value: true, why: 'no family member paid income tax last year' },
      { field: 'govtEmployee', op: 'neq', value: true, why: 'no family member is a government employee' },
    ],
    ruleText: 'All landholding farmer families with cultivable land in their names. Excluded: institutional landholders, families where a member paid income tax in the last assessment year, serving or retired government employees (except MTS/Group D), and registered professionals.',
    documents: ['Aadhaar card', 'Land record (pattadar passbook)', 'Bank account linked to Aadhaar'],
    whereToApply: { en: 'pmkisan.gov.in, a Common Service Centre, or the local agriculture officer', hi: 'pmkisan.gov.in, कॉमन सर्विस सेंटर, या स्थानीय कृषि अधिकारी', te: 'pmkisan.gov.in, కామన్ సర్వీస్ సెంటర్ లేదా స్థానిక వ్యవసాయ అధికారి' },
    source: 'https://pmkisan.gov.in/',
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
      en: 'Free hospital treatment cover of up to ₹5 lakh per family per year at empanelled hospitals.',
      hi: 'सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5 लाख तक मुफ्त इलाज।',
      te: 'ఎంపానెల్ ఆసుపత్రుల్లో కుటుంబానికి సంవత్సరానికి ₹5 లక్షల వరకు ఉచిత చికిత్స.',
    },
    // Two independent routes: age 70+ (any income), or a poor household.
    // A white ration card alone does not prove PM-JAY eligibility: the family must be
    // on the official beneficiary list. So that route is capped at "maybe".
    anyOf: [
      { rules: [{ field: 'age', op: 'gte', value: 70, why: 'age 70 or above (any income)' }] },
      { rules: [{ field: 'bpl', op: 'eq', value: true, why: 'poor household – name must be on the official beneficiary list' }], cap: 'maybe' },
    ],
    note: {
      en: 'Poor households must also be on the official beneficiary list. Check your name at beneficiary.nha.gov.in or a hospital Aarogyamitra desk.',
      hi: 'गरीब परिवारों का नाम आधिकारिक सूची में होना चाहिए। beneficiary.nha.gov.in या अस्पताल के आरोग्यमित्र डेस्क पर नाम जांचें।',
      te: 'పేద కుటుంబాలు అధికారిక జాబితాలో ఉండాలి. beneficiary.nha.gov.in లేదా ఆసుపత్రి ఆరోగ్యమిత్ర వద్ద పేరు చూసుకోండి.',
    },
    ruleText: 'Covers deprived households identified through SECC 2011 and state lists, and all senior citizens aged 70 years and above irrespective of income.',
    documents: ['Aadhaar card', 'Ration card', 'Mobile number linked to Aadhaar'],
    whereToApply: { en: 'Any empanelled hospital (Aarogyamitra desk), Common Service Centre, or beneficiary.nha.gov.in', hi: 'कोई भी सूचीबद्ध अस्पताल (आरोग्यमित्र डेस्क), कॉमन सर्विस सेंटर, या beneficiary.nha.gov.in', te: 'ఏదైనా ఎంపానెల్ ఆసుపత్రి (ఆరోగ్యమిత్ర), కామన్ సర్వీస్ సెంటర్ లేదా beneficiary.nha.gov.in' },
    source: 'https://pmjay.gov.in/',
    checkedOn: CHECKED_ON,
  },
  {
    id: 'nfsa-ration',
    level: 'central',
    name: {
      en: 'Free monthly ration (PMGKAY / National Food Security Act)',
      hi: 'मुफ़्त मासिक राशन (पीएमजीकेएवाई / राष्ट्रीय खाद्य सुरक्षा अधिनियम)',
      te: 'ఉచిత నెలవారీ రేషన్ (పీఎంజీకేఏవై / జాతీయ ఆహార భద్రత చట్టం)',
    },
    benefit: {
      en: 'Free rice every month at your ration shop: 5 kg per person (Telangana adds 1 kg), or 35 kg per family on an Antyodaya card.',
      hi: 'राशन दुकान पर हर महीने मुफ़्त चावल: प्रति व्यक्ति 5 किलो (तेलंगाना 1 किलो और देता है), अंत्योदय कार्ड पर प्रति परिवार 35 किलो।',
      te: 'రేషన్ షాపులో ప్రతి నెలా ఉచిత బియ్యం: ఒక్కొక్కరికి 5 కిలోలు (తెలంగాణ 1 కిలో అదనం), అంత్యోదయ కార్డుకు కుటుంబానికి 35 కిలోలు.',
    },
    rules: [
      { field: 'bpl', op: 'eq', value: true, why: 'family holds a food security (white / Antyodaya) ration card' },
    ],
    note: {
      en: 'If you already have the card, collect your ration every month at your fair price shop with fingerprint (Aadhaar) verification.',
      hi: 'अगर कार्ड है, तो हर महीने उचित मूल्य की दुकान पर अंगूठा (आधार) लगाकर राशन लें।',
      te: 'కార్డు ఉంటే, ప్రతి నెలా రేషన్ షాపులో వేలిముద్ర (ఆధార్) వేసి రేషన్ తీసుకోండి.',
    },
    ruleText: 'Under the National Food Security Act, Antyodaya (AAY) households receive 35 kg of foodgrains per month and priority households 5 kg per person per month, free of cost since January 2023 under PMGKAY. In Telangana, priority households receive 5 kg rice from the Centre plus 1 kg from the State.',
    documents: ['Food security (ration) card', 'Aadhaar card (for fingerprint verification)'],
    whereToApply: { en: 'Your fair price (ration) shop', hi: 'आपकी उचित मूल्य (राशन) दुकान', te: 'మీ రేషన్ (చౌక ధరల) దుకాణం' },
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
    unknownMeansNo: true,
    capStatus: 'maybe', // income and land limits are checked at the office
    note: {
      en: 'Limits: family income up to ₹1.5 lakh a year in villages or ₹2 lakh in towns; in villages, land below 3.5 acres irrigated or 7.5 acres unirrigated.',
      hi: 'सीमा: गाँव में सालाना आय ₹1.5 लाख तक, शहर में ₹2 लाख तक; गाँव में ज़मीन 3.5 एकड़ सिंचित या 7.5 एकड़ असिंचित से कम।',
      te: 'పరిమితి: గ్రామాల్లో కుటుంబ ఆదాయం సంవత్సరానికి ₹1.5 లక్షల వరకు, పట్టణాల్లో ₹2 లక్షల వరకు; గ్రామాల్లో భూమి 3.5 ఎకరాల తరి లేదా 7.5 ఎకరాల మెట్ట కంటే తక్కువ.',
    },
    ruleText: 'Telangana food security card eligibility: annual family income up to Rs 1.5 lakh in rural areas and Rs 2 lakh in urban areas; in rural areas, land below 3.5 acres irrigated or 7.5 acres unirrigated. Applicants must not already hold a food security card. Aadhaar e-KYC is required for all family members.',
    documents: ['Aadhaar card of every family member', 'Address / residence proof', 'Bank passbook', 'Income details (an income certificate may be asked)'],
    whereToApply: { en: 'MeeSeva centre or epds.telangana.gov.in', hi: 'MeeSeva केंद्र या epds.telangana.gov.in', te: 'మీసేవ కేంద్రం లేదా epds.telangana.gov.in' },
    source: 'https://epds.telangana.gov.in/FoodSecurityAct/',
    checkedOn: CHECKED_ON,
  },
];

module.exports = { schemes, CHECKED_ON };

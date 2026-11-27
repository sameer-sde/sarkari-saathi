// Sarkari Saathi web client.
// Flow: speak -> understand -> confirm (numbers read back) -> up to 3 follow-up
// questions -> one clear answer + next steps, spoken aloud -> optional letter draft.
// Nothing is stored: state lives in memory and is lost on "Start over" or reload.

(() => {
  'use strict';

  const UI = {
    te: {
      statNum: '41 లక్షలు', statSource: 'మూలం: Telangana Today, ఆగస్టు 2026', coversLabel: 'నియమాలు నవంబర్ 2026లో తనిఖీ · 15 పథకాలు · మూలాలు చూపిస్తాం', independent: 'ఇది స్వతంత్ర సహాయకం, ప్రభుత్వ వెబ్‌సైట్ కాదు. తుది నిర్ణయం మీసేవ / గ్రామ పంచాయతీలో జరుగుతుంది.',
      moreExamples: ['నా వయస్సు 45, నేను రైతును, నాకు 3 ఎకరాల పొలం ఉంది', 'నాకు రేషన్ కార్డు లేదు, నా వయస్సు 40, కూలి పని చేస్తాను', 'నా కూతురి పెళ్లి వచ్చే నెల, మేము ఎస్సీ, తెల్ల రేషన్ కార్డు ఉంది'], tryExample: 'ఉదాహరణ చూడండి', exampleText: 'నా భర్త గత సంవత్సరం చనిపోయారు, నా వయస్సు 52, తెల్ల రేషన్ కార్డు ఉంది, పొలం లేదు', statText: 'మంది తెలంగాణలో చేయూత పెన్షన్ పొందుతున్నారు. అవగాహన లేక అర్హత ఉన్న చాలా మంది ఇంకా దరఖాస్తు చేయడం లేదు.',
      introTitle: 'మీకు రావాల్సిన ప్రభుత్వ సహాయం, మాట్లాడితే చాలు.', introSub: 'తెలుగు, హిందీ లేదా ఇంగ్లీష్‌లో మీ పరిస్థితి చెప్పండి. సర్కారీ సాథి అధికారిక నియమాలు చూసి, మీరు దేనికి దరఖాస్తు చేయవచ్చో, ఏం తీసుకెళ్ళాలో గట్టిగా చెబుతుంది.',
      trust1: 'భాషలు కలిపి మాట్లాడినా అర్థం చేసుకుంటుంది', trust2: 'ప్రతి సమాధానం వెనుక అధికారిక నియమం చూపిస్తుంది', trust3: 'మీరు చెప్పినది ఏదీ సేవ్ కాదు', 
      tagline: 'ప్రభుత్వ పథకాలు, మీ మాటల్లో', stepSpeak: 'మాట్లాడండి', stepConfirm: 'నిర్ధారణ', stepQuestions: 'ప్రశ్నలు', stepResults: 'ఫలితం',
      welcome: 'మీ గురించి, మీ కుటుంబం గురించి చెప్పండి.',
      tapToSpeak: 'నొక్కి మాట్లాడండి', listening: 'వింటున్నాను…', liveLabel: 'వింటున్నాను… మాట్లాడండి', stopSpeaking: '⏹ ఆపండి', thinking: 'ఆలోచిస్తున్నాను…', speaking: 'చెబుతున్నాను – ఆపడానికి నొక్కండి',
      example: 'ఉదా: "నా భర్త చనిపోయారు, నా వయస్సు 52, తెల్ల రేషన్ కార్డు ఉంది"',
      privacyShort: 'మీరు చెప్పినది ఏదీ సేవ్ కాదు', typeInstead: 'టైప్ చేయండి', send: 'పంపండి',
      seeConversation: 'సంభాషణ చూడండి', confirmQ: 'నేను సరిగ్గా అర్థం చేసుకున్నానా?', chipHint: 'తప్పుగా ఉన్న వివరాన్ని నొక్కితే తీసివేయబడుతుంది.',
      yes: 'అవును, సరైనదే', no: 'కాదు, మళ్ళీ చెబుతాను', dontKnow: 'తెలియదు', yesShort: 'అవును', noShort: 'లేదు', ageRanges: 'మీ వయస్సు ఎంచుకోండి',
      answerLikely: (n) => `మీకు ${n} ${n > 1 ? 'పథకాలు' : 'పథకం'} రావచ్చు`, answerMaybeOnly: 'కొన్ని పథకాల గురించి కార్యాలయంలో అడగాలి', answerNone: 'స్పష్టంగా సరిపోయే పథకం కనిపించలేదు',
      because: 'ఎందుకంటే', hearAgain: '🔊 మళ్ళీ వినండి', hearAgainShort: '🔊 మళ్ళీ వినండి', share: '📤 కుటుంబానికి WhatsApp లో పంపండి',
      nextTitle: 'ఇప్పుడు ఏం చేయాలి', nextDocs: 'ఈ పత్రాలు తీసుకెళ్ళండి', nextGo: 'ఇక్కడికి వెళ్ళండి', nextLetter: 'ఈ లేఖ చూపించండి', openLetter: '📝 లేఖ తెరవండి', readSteps: '🔊 అడుగులు వినండి',
      likelyTitle: 'మీకు రావచ్చు', checkToo: (n) => `ఇవి కూడా అడగండి (${n})`, whyNot: (n) => `ఇతర పథకాలు ఎందుకు కాదు (${n})`,
      iApplied: '✅ దరఖాస్తు చేశాను', tracking: '📋 ట్రాక్ చేస్తున్నాం', appNoLabel: 'దరఖాస్తు నంబర్ (ఉంటే)', save: 'సేవ్ చేయండి', myApps: (n) => `📋 నా దరఖాస్తులు (${n})`, appliedOn: (d, n) => `${d}న దరఖాస్తు · ${n} రోజులు అయింది`, appNo: 'దరఖాస్తు నంబర్', stWaiting: '⏳ ఎదురుచూస్తున్నాం', stApproved: '✓ మంజూరైంది', stRejected: '✕ తిరస్కరించారు', nudge30: 'దరఖాస్తు చేసి 30 రోజులు దాటింది. ఇంకా సమాచారం లేకపోతే:', rejectedHelp: 'తిరస్కరించారా? కారణం రాతపూర్వకంగా అడగండి. తర్వాత:', remove: 'తీసివేయండి', trackNote: 'ఈ జాబితా ఈ ఫోన్‌లో మాత్రమే ఉంటుంది. ఎక్కడికీ పంపబడదు.', howTo: (n) => `ఎలా పొందాలి · ${n} దశలు`, youGet: 'మీకు వచ్చేది', beforeYouGo: 'వెళ్ళే ముందు చూసుకోండి', checkStatus: 'స్థితి ఎలా తెలుసుకోవాలి', helpline: 'హెల్ప్‌లైన్', stuck: 'ఆగిపోతే', alsoCheck: 'దీనితో పాటు చూడండి', hearSteps: '🔊 దశలు వినండి', otherCovered: 'మీకు వర్తిస్తే, వీటినీ చూస్తాం:', whyThis: 'ఎందుకు, అధికారిక నియమం', moreDetails: 'పూర్తి వివరాలు', rule: 'అధికారిక నియమం', docs: 'పత్రాలు', where: 'ఎక్కడ', source: 'మూలం', checked: 'తనిఖీ', listen: '🔊 వినండి', draft: '📝 లేఖ',
      statusLikely: '✓ రావచ్చు', statusMaybe: '? అడగాలి', statusNo: '– సరిపోలదు', missing: 'ఇంకా తెలియాలి',
      youSaid: 'మీరు చెప్పింది', startOver: '🔁 మళ్ళీ మొదలు',
      disclaimer: 'ఇది ప్రచురించిన పథక నియమాల ఆధారంగా ప్రాథమిక సూచన మాత్రమే. అధికారిక అర్హత నిర్ణయం కాదు, మంజూరుకు హామీ కాదు.',
      howItWorks: 'ⓘ ఇది ఎలా పనిచేస్తుంది',
      privacy: 'మీరు చెప్పినది మేము ఏదీ నిల్వ చేయము. మాటను వచనంగా మార్చడానికి మీ బ్రౌజర్ స్పీచ్ సేవ (Chrome అయితే Google) వాడబడుతుంది.',
      sample: 'నమూనా సమాచారం, 28 నవంబర్ 2026న తనిఖీ చేశాం. అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి. తెలంగాణ ప్రభుత్వంతో సంబంధం లేదు.',
      draftTitle: 'దరఖాస్తు ముసాయిదా', draftHint: 'కార్యాలయానికి తీసుకెళ్ళే ముందు ఖాళీలు (____) నింపండి.', readAloud: '🔊 చదివి వినిపించు', copy: 'కాపీ', copied: 'కాపీ అయింది ✓', close: 'మూసివేయి',
      noSpeech: 'ఈ బ్రౌజర్‌లో మాట్లాడే సౌకర్యం లేదు. Chrome వాడండి లేదా టైప్ చేయండి.', micBlocked: 'మైక్రోఫోన్ అనుమతి ఇవ్వండి, లేదా టైప్ చేయండి.',
      you: 'మీరు', saathi: 'సాథి', replay: 'మళ్ళీ వినండి',
      nothingHeard: 'నాకు ఏమీ వినిపించలేదు. మళ్ళీ నొక్కి మాట్లాడండి.',
    },
    hi: {
      statNum: '41 लाख', statSource: 'स्रोत: Telangana Today, अगस्त 2026', coversLabel: 'नियम नवंबर 2026 में जाँचे · 15 योजनाएँ · स्रोत दिखाए जाते हैं', independent: 'यह एक स्वतंत्र सहायक है, सरकारी वेबसाइट नहीं। अंतिम फ़ैसला MeeSeva / ग्राम पंचायत में होता है।',
      moreExamples: ['मेरी उम्र 45 साल है, मैं किसान हूँ, मेरे पास 3 एकड़ ज़मीन है', 'मेरे पास राशन कार्ड नहीं है, मेरी उम्र 40 है, मज़दूरी करता हूँ', 'मेरी बेटी की शादी अगले महीने है, हम SC हैं, सफेद राशन कार्ड है'], tryExample: 'उदाहरण देखें', exampleText: 'मेरे पति पिछले साल गुज़र गए, मेरी उम्र 52 साल है, सफेद राशन कार्ड है, ज़मीन नहीं है', statText: 'लोग तेलंगाना में चेयुता पेंशन पाते हैं। जानकारी की कमी से कई पात्र लोग अब भी आवेदन नहीं करते।',
      introTitle: 'आपको मिलने वाली सरकारी मदद, बस बोलकर जानिए।', introSub: 'तेलुगु, हिंदी या अंग्रेज़ी में अपनी स्थिति बताइए। सरकारी साथी आधिकारिक नियम देखकर बोलकर बताता है कि आप किसके लिए आवेदन कर सकते हैं और क्या साथ ले जाना है।',
      trust1: 'भाषाएँ मिलाकर बोलें, तब भी समझता है', trust2: 'हर जवाब के पीछे का आधिकारिक नियम दिखाता है', trust3: 'आपकी कोई बात सेव नहीं होती', 
      tagline: 'सरकारी योजनाएँ, आपकी बोली में', stepSpeak: 'बोलिए', stepConfirm: 'पुष्टि', stepQuestions: 'सवाल', stepResults: 'नतीजा',
      welcome: 'अपने और अपने परिवार के बारे में बताइए।',
      tapToSpeak: 'दबाकर बोलिए', listening: 'सुन रहा हूँ…', liveLabel: 'सुन रहा हूँ… बोलिए', stopSpeaking: '⏹ रोकें', thinking: 'सोच रहा हूँ…', speaking: 'बोल रहा हूँ – रोकने के लिए दबाएँ',
      example: 'उदा: "मेरे पति गुज़र गए, मेरी उम्र 52 साल है, सफेद राशन कार्ड है"',
      privacyShort: 'आपकी कोई बात सेव नहीं होती', typeInstead: 'टाइप करें', send: 'भेजें',
      seeConversation: 'बातचीत देखें', confirmQ: 'क्या मैंने सही समझा?', chipHint: 'गलत जानकारी पर टैप करें, वह हट जाएगी।',
      yes: 'हाँ, सही है', no: 'नहीं, फिर से बोलूँगी', dontKnow: 'पता नहीं', yesShort: 'हाँ', noShort: 'नहीं', ageRanges: 'अपनी उम्र चुनें',
      answerLikely: (n) => `आपको ${n} योजना${n > 1 ? 'एँ' : ''} मिल सकती ${n > 1 ? 'हैं' : 'है'}`, answerMaybeOnly: 'कुछ योजनाओं के बारे में कार्यालय में पूछें', answerNone: 'कोई साफ़ मेल खाने वाली योजना नहीं मिली',
      because: 'क्योंकि', hearAgain: '🔊 फिर से सुनें', hearAgainShort: '🔊 फिर से सुनें', share: '📤 परिवार को WhatsApp पर भेजें',
      nextTitle: 'अब क्या करें', nextDocs: 'ये कागज़ साथ ले जाएँ', nextGo: 'यहाँ जाएँ', nextLetter: 'यह पत्र दिखाएँ', openLetter: '📝 पत्र खोलें', readSteps: '🔊 कदम सुनें',
      likelyTitle: 'आपको मिल सकता है', checkToo: (n) => `इनके बारे में भी पूछें (${n})`, whyNot: (n) => `बाकी योजनाएँ क्यों नहीं (${n})`,
      iApplied: '✅ आवेदन कर दिया', tracking: '📋 ट्रैक हो रहा है', appNoLabel: 'आवेदन संख्या (अगर हो)', save: 'सेव करें', myApps: (n) => `📋 मेरे आवेदन (${n})`, appliedOn: (d, n) => `${d} को आवेदन · ${n} दिन हुए`, appNo: 'आवेदन संख्या', stWaiting: '⏳ इंतज़ार', stApproved: '✓ मंज़ूर', stRejected: '✕ खारिज', nudge30: 'आवेदन को 30 दिन से ज़्यादा हो गए। अब तक कोई खबर नहीं, तो:', rejectedHelp: 'खारिज हुआ? कारण लिखित में माँगें। फिर:', remove: 'हटाएँ', trackNote: 'यह सूची सिर्फ़ इसी फ़ोन में रहती है। कहीं भेजी नहीं जाती।', howTo: (n) => `कैसे पाएँ · ${n} कदम`, youGet: 'आपको मिलेगा', beforeYouGo: 'जाने से पहले देख लें', checkStatus: 'स्थिति कैसे जानें', helpline: 'हेल्पलाइन', stuck: 'अटक जाए तो', alsoCheck: 'इसके साथ यह भी देखें', hearSteps: '🔊 कदम सुनें', otherCovered: 'अगर आप पर लागू हो, तो इन्हें भी देखते हैं:', whyThis: 'क्यों, आधिकारिक नियम', moreDetails: 'पूरी जानकारी', rule: 'आधिकारिक नियम', docs: 'दस्तावेज़', where: 'कहाँ', source: 'स्रोत', checked: 'जाँच', listen: '🔊 सुनें', draft: '📝 पत्र',
      statusLikely: '✓ मिल सकता है', statusMaybe: '? पूछें', statusNo: '– मेल नहीं', missing: 'अभी पता करना है',
      youSaid: 'आपने बताया', startOver: '🔁 फिर से शुरू',
      disclaimer: 'यह प्रकाशित योजना नियमों पर आधारित शुरुआती मार्गदर्शन है। यह आधिकारिक पात्रता निर्णय या मंज़ूरी की गारंटी नहीं है।',
      howItWorks: 'ⓘ यह कैसे काम करता है',
      privacy: 'आपकी कही कोई बात हम सेव नहीं करते। बोली को टेक्स्ट में बदलने के लिए आपके ब्राउज़र की स्पीच सेवा (Chrome में Google) इस्तेमाल होती है।',
      sample: 'नमूना डेटा, 28 नवंबर 2026 को जाँचा गया। आधिकारिक पोर्टल पर पुष्टि करें। तेलंगाना सरकार से संबद्ध नहीं।',
      draftTitle: 'आवेदन का मसौदा', draftHint: 'कार्यालय ले जाने से पहले खाली जगहें (____) भरें।', readAloud: '🔊 पढ़कर सुनाएँ', copy: 'कॉपी', copied: 'कॉपी हो गया ✓', close: 'बंद करें',
      noSpeech: 'इस ब्राउज़र में बोलने की सुविधा नहीं है। Chrome इस्तेमाल करें या टाइप करें।', micBlocked: 'माइक्रोफ़ोन की अनुमति दें, या टाइप करें।',
      you: 'आप', saathi: 'साथी', replay: 'फिर से सुनें',
      nothingHeard: 'मुझे कुछ सुनाई नहीं दिया। कृपया फिर से दबाकर बोलिए।',
    },
    en: {
      statNum: '41 lakh', statSource: 'Source: Telangana Today, Aug 2026', coversLabel: 'Rules checked Nov 2026 · 15 schemes · sources shown', independent: 'Independent helper, not a government website. The final decision is made at MeeSeva / Gram Panchayat.',
      moreExamples: ['I am 45, I am a farmer, I have 3 acres of land', 'I do not have a ration card, I am 40, I do daily wage work', "My daughter's wedding is next month, we are SC, we have a white ration card"], tryExample: 'Try an example', exampleText: 'My husband died last year, I am 52, we have a white ration card and no land', statText: 'people in Telangana receive Cheyutha pensions. Low awareness still keeps many eligible people from applying.',
      introTitle: 'Find the government support you’re owed, just by speaking.', introSub: 'Describe your situation in Telugu, Hindi or English. Sarkari Saathi checks the official rules and tells you, out loud, what you can apply for and what to take with you.',
      trust1: 'Speak naturally, even mixing languages', trust2: 'Every answer shows the official rule behind it', trust3: 'Nothing you say is saved', 
      tagline: 'Government schemes, in your voice', stepSpeak: 'Speak', stepConfirm: 'Confirm', stepQuestions: 'Questions', stepResults: 'Result',
      welcome: 'Tell me about yourself and your family.',
      tapToSpeak: 'Tap and speak', listening: 'Listening…', liveLabel: 'Listening… speak now', stopSpeaking: '⏹ Stop', thinking: 'Thinking…', speaking: 'Speaking – tap to stop',
      example: 'e.g. "My husband died last year, I am 52, we have a white ration card"',
      privacyShort: 'Nothing you say is saved', typeInstead: 'Type instead', send: 'Send',
      seeConversation: 'See conversation', confirmQ: 'Did I get this right?', chipHint: 'Tap a wrong detail to remove it.',
      yes: 'Yes, correct', no: 'No, say again', dontKnow: "Don't know", yesShort: 'Yes', noShort: 'No', ageRanges: 'Choose your age',
      answerLikely: (n) => `You can likely get ${n} scheme${n > 1 ? 's' : ''}`, answerMaybeOnly: 'Ask at the office about a few schemes', answerNone: 'No scheme clearly matches',
      because: 'Because', hearAgain: '🔊 Hear again', hearAgainShort: '🔊 Hear again', share: '📤 Send to family on WhatsApp',
      nextTitle: 'What to do next', nextDocs: 'Take these papers', nextGo: 'Go to', nextLetter: 'Show this letter', openLetter: '📝 Open letter', readSteps: '🔊 Hear the steps',
      likelyTitle: 'You can likely get', checkToo: (n) => `Check these too (${n})`, whyNot: (n) => `Why not the others (${n})`,
      iApplied: '✅ I applied', tracking: '📋 Tracking', appNoLabel: 'Application number (if you have one)', save: 'Save', myApps: (n) => `📋 My applications (${n})`, appliedOn: (d, n) => `Applied ${d} · ${n} days ago`, appNo: 'Application no.', stWaiting: '⏳ Waiting', stApproved: '✓ Approved', stRejected: '✕ Rejected', nudge30: "It has been over 30 days. If you have heard nothing yet:", rejectedHelp: 'Rejected? Ask for the reason in writing. Then:', remove: 'Remove', trackNote: 'This list stays only on this phone. Nothing is sent anywhere.', howTo: (n) => `How to get it · ${n} steps`, youGet: 'You get', beforeYouGo: 'Before you go', checkStatus: 'Check your status', helpline: 'Helpline', stuck: 'If it gets stuck', alsoCheck: 'Also check', hearSteps: '🔊 Hear the steps', otherCovered: 'We also cover these, if they apply to you:', whyThis: 'Why, and the official rule', moreDetails: 'Full details', rule: 'Official rule', docs: 'Documents', where: 'Where', source: 'Source', checked: 'Checked', listen: '🔊 Listen', draft: '📝 Letter',
      statusLikely: '✓ Likely', statusMaybe: '? Check', statusNo: '– Not for you now', missing: 'Still to confirm',
      youSaid: 'You said', startOver: '🔁 Start over',
      disclaimer: 'This is preliminary guidance based on published scheme rules, not an official eligibility decision or a guarantee of approval.',
      howItWorks: 'ⓘ How this works',
      privacy: 'We store nothing you say. Speech-to-text is done by your browser’s speech service (Chrome uses Google), so audio leaves your device for that step.',
      sample: 'Sample data, checked 28 Nov 2026. Verify on official portals. Not affiliated with the Government of Telangana.',
      draftTitle: 'Application draft', draftHint: 'Fill in the blanks (____) before you take it to the office.', readAloud: '🔊 Read aloud', copy: 'Copy', copied: 'Copied ✓', close: 'Close',
      noSpeech: 'Speech input is not supported in this browser. Use Chrome, or type instead.', micBlocked: 'Please allow microphone access, or type instead.',
      you: 'You', saathi: 'Saathi', replay: 'Replay',
      nothingHeard: "I didn't hear anything. Please tap and speak again.",
    },
  };

  // Localised values for the "You said" chips and the "Because" line.
  const VALUE_WORDS = {
    widow: { te: 'వితంతువు', hi: 'विधवा', en: 'Widow' },
    'not-widow': { te: 'వితంతువు కాదు', hi: 'विधवा नहीं', en: 'Not a widow' },
    married: { te: 'వివాహితులు', hi: 'विवाहित', en: 'Married' },
    white: { te: 'తెల్ల రేషన్ కార్డు', hi: 'सफेद राशन कार्ड', en: 'White ration card' },
    pink: { te: 'పింక్ కార్డు', hi: 'गुलाबी कार्ड', en: 'Pink card' },
    none: { te: 'రేషన్ కార్డు లేదు', hi: 'राशन कार्ड नहीं', en: 'No ration card' },
    farmer: { te: 'రైతు', hi: 'किसान', en: 'Farmer' },
    'daily-wage': { te: 'కూలి పని', hi: 'मज़दूरी', en: 'Daily-wage work' },
    weaver: { te: 'చేనేత', hi: 'बुनकर', en: 'Weaver' },
    landYes: { te: 'పొలం ఉంది', hi: 'ज़मीन है', en: 'Owns land' },
    landNo: { te: 'పొలం లేదు', hi: 'ज़मीन नहीं', en: 'No land' },
    disYes: { te: 'వికలాంగుల సర్టిఫికెట్', hi: 'दिव्यांग प्रमाणपत्र', en: 'Disability certificate' },
    disNo: { te: 'వైకల్యం లేదు', hi: 'दिव्यांगता नहीं', en: 'No disability' },
    houseYes: { te: 'సొంత ఇల్లు', hi: 'अपना घर', en: 'Own house' },
    houseNo: { te: 'పక్కా ఇల్లు లేదు', hi: 'पक्का घर नहीं', en: 'No pucca house' },
    mgnregaYes: { te: 'ఉపాధి హామీ పని', hi: 'मनरेगा काम', en: 'MGNREGA work' },
    mgnregaNo: { te: 'ఉపాధి హామీ పని లేదు', hi: 'मनरेगा काम नहीं', en: 'No MGNREGA work' },
    daughterMarriage: { te: 'కూతురి పెళ్లి', hi: 'बेटी की शादी', en: "Daughter's marriage" },
    transgender: { te: 'ట్రాన్స్‌జెండర్', hi: 'ट्रांसजेंडर', en: 'Transgender' },
    sc: { te: 'SC', hi: 'SC', en: 'SC' }, st: { te: 'ST', hi: 'ST', en: 'ST' }, bc: { te: 'BC', hi: 'BC', en: 'BC' },
    minority: { te: 'మైనారిటీ', hi: 'अल्पसंख्यक', en: 'Minority' }, oc: { te: 'ఓసీ', hi: 'सामान्य', en: 'OC / General' },
    age: { te: (a) => `వయస్సు ${a}`, hi: (a) => `उम्र ${a}`, en: (a) => `Age ${a}` },
  };

  const SPEECH_LANG = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };
  const SILENCE_MS = 8000;
  const MAX_QUESTIONS = 3;
  const MAX_FAILS = 2;

  const $ = (id) => document.getElementById(id);
  const els = {
    home: $('home'), mic: $('mic'), status: $('status'), prompt: $('prompt'),
    chatBox: $('chatBox'), chat: $('chat'), confirm: $('confirm'), confirmText: $('confirmText'), chips: $('chips'),
    yes: $('yesBtn'), no: $('noBtn'), quick: $('quick'),
    results: $('results'), answer: document.querySelector('.answer'), answerTitle: $('answerTitle'), answerBecause: $('answerBecause'),
    hearAgain: $('hearAgain'), share: $('shareBtn'), nextSteps: $('nextSteps'), likelyTitle: $('likelyTitle'), cards: $('cards'),
    maybeBox: $('maybeBox'), maybeTitle: $('maybeTitle'), maybeCards: $('maybeCards'),
    notMatching: $('notMatching'), notMatchingTitle: $('notMatchingTitle'), noCards: $('noCards'), youSaidChips: $('youSaidChips'),
    bar: $('bar'), barHear: $('barHear'), restart: $('restart'), steps: $('steps'), strip: $('statusStrip'),
    typeForm: $('typeForm'), typeText: $('typeText'), live: $('live'), liveText: $('liveText'), tryExample: $('tryExample'), typeToggle: $('typeToggle'), tracker: $('tracker'), trackerTitle: $('trackerTitle'), trackerList: $('trackerList'), meter: $('meter'), micWrap: document.querySelector('.mic-wrap'),
    dialog: $('draftDialog'), draftText: $('draftText'), readDraft: $('readDraft'), copyDraft: $('copyDraft'), closeDraft: $('closeDraft'),
  };

  // ---- state (in memory only) ----
  const state = {
    lang: 'te',
    profile: {},
    asked: [],       // follow-up fields already asked
    field: null,     // field the current answer is for (null = free description)
    fails: 0,        // consecutive misunderstandings for the current step
    pending: null,   // understood-but-unconfirmed result
    listening: false,
    lastSummary: '',
  };

  const t = (k, ...args) => {
    const v = UI[state.lang][k] ?? UI.en[k] ?? k;
    return typeof v === 'function' ? v(...args) : v;
  };
  const word = (key, ...args) => {
    const w = VALUE_WORDS[key];
    if (!w) return String(key);
    const v = w[state.lang] || w.en;
    return typeof v === 'function' ? v(...args) : v;
  };

  // ---- API ----
  async function api(path, body) {
    const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error(`API ${path} failed: ${res.status}`);
    return res.json();
  }

  // ---- mic button states: idle / listening / thinking / speaking ----
  function micState(s) {
    document.body.classList.toggle('listening', s === 'listening'); // the card's ikat band "weaves" while listening
    els.mic.classList.toggle('on', s === 'listening');
    els.mic.classList.toggle('thinking', s === 'thinking');
    els.mic.classList.toggle('speaking', s === 'speaking');
    els.mic.setAttribute('aria-pressed', String(s === 'listening'));
    const label = { idle: t('tapToSpeak'), listening: t('listening'), thinking: t('thinking'), speaking: t('speaking') }[s];
    els.mic.setAttribute('aria-label', label);
    setStatus(label);
  }

  // ---- speech output ----
  let voices = [];
  let speakingNow = false;
  // Voices load asynchronously in Chrome; re-check the status list when they arrive.
  const loadVoices = (render) => { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; if (render) renderStrip(); };
  if (window.speechSynthesis) { loadVoices(false); speechSynthesis.onvoiceschanged = () => loadVoices(true); }

  function pickVoice(lang) {
    const code = SPEECH_LANG[lang];
    return voices.find((v) => v.lang === code) || voices.find((v) => v.lang && v.lang.replace('_', '-').startsWith(lang));
  }

  // The button that started the current speech turns into its own Stop button,
  // so stopping happens exactly where the person tapped. No extra pop-ups.
  let activeBtn = null;
  function speakFrom(btn, text) {
    if (speakingNow && activeBtn === btn) { stopSpeaking(); return; }
    speak(text, btn);
  }
  function markSpeaking(btn, on) {
    if (!btn) return;
    if (on) {
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.textContent = t('stopSpeaking');
      btn.classList.add('stopping');
    } else if (btn.dataset.label) {
      btn.textContent = btn.dataset.label;
      delete btn.dataset.label;
      btn.classList.remove('stopping');
    }
  }

  // ---- pronunciation: what is written for reading is not always right for speaking ----
  // Acronyms, scheme names and web addresses are rewritten so the voice says them the way
  // people in Telangana say them. Only the spoken text changes; the screen stays the same.
  const SAY = {
    common: [
      [/\b(?:https?:\/\/)?[\w.-]+\.(?:gov|nic|cgg|org)\.in\b[^\s,;)]*/gi, { en: 'the official website', hi: 'आधिकारिक वेबसाइट', te: 'అధికారిక వెబ్‌సైట్' }],
      [/→/g, { en: ', ', hi: ', ', te: ', ' }],
      // Phone numbers are read digit by digit: "0 4 0, 2 9 3 9 ..." not "forty crore".
      [/\b(?:0\d{2,4}|1800)-\d{2,8}(?:-\d{2,8})?\b/g, (m) => m.split('-').map((g) => g.split('').join(' ')).join(', ')],
      [/\b(?:104|14555|155261)\b/g, (m) => m.split('').join(' ')],
    ],
    en: [
      [/\bpucca\b/gi, 'pukka'], [/\bMGNREGA\b|\bMGNREGS\b/g, 'M G Narega'], [/\bSADAREM\b/g, 'Sadarem'],
      [/\beKYC\b/g, 'e K Y C'], [/\bBPL\b/g, 'B P L'], [/\bPM-KISAN\b/g, 'P M Kisaan'], [/\bPM-JAY\b/g, 'P M Jay'],
      [/\bTGSRTC\b/g, 'T G S R T C'], [/\bCSC\b/g, 'C S C'], [/\bLPG\b/g, 'L P G'], [/\bOTP\b/g, 'O T P'],
      [/\bNSAP\b/g, 'N S A P'], [/\bAEO\b/g, 'A E O'], [/\bMPDO\b/g, 'M P D O'], [/\bFSC\b/g, 'F S C'],
      [/\bCheyutha\b/g, 'Cheyootha'], [/\bRythu\b/g, 'Raithu'], [/\bAarogyasri\b/g, 'Aarogya shree'],
      [/\bAarogyamitra\b/g, 'Aarogya mitra'], [/\bJyothi\b/g, 'Jyoti'], [/\bMeeSeva\b/g, 'Mee Seva'],
      [/\bPalle Velugu\b/g, 'Pal-lay Veh-lugu'], [/\bPrajavani\b/g, 'Praja vaani'], [/\bkg\b/g, 'kilo'],
      [/₹1,00,116/g, 'one lakh one hundred and sixteen rupees'], [/\bSC\b/g, 'S C'], [/\bST\b/g, 'S T'], [/\bBC\b/g, 'B C'], [/\bEBC\b/g, 'E B C'],
    ],
    hi: [
      [/\beKYC\b/g, 'ई-केवाईसी'], [/\bBPL\b/g, 'बीपीएल'], [/\bSADAREM\b/g, 'सदरम'], [/\bMeeSeva\b/g, 'मी-सेवा'],
      [/\bCSC\b/g, 'सी एस सी'], [/\bOTP\b/g, 'ओटीपी'], [/\bLPG\b/g, 'एलपीजी'], [/\bNSAP\b/g, 'एन एस ए पी'],
      [/\bTGSRTC\b/g, 'टी जी एस आर टी सी'], [/\bAEO\b/g, 'ए ई ओ'], [/\bMPDO\b/g, 'एम पी डी ओ'], [/\bFSC\b/g, 'एफ एस सी'],
      [/\bSC\b/g, 'एससी'], [/\bST\b/g, 'एसटी'], [/\bEBC\b/g, 'ईबीसी'], [/\bBC\b/g, 'बीसी'], [/\bePASS\b/g, 'ई-पास'],
      [/\bL1\b/g, 'एल वन'], [/\bL2\b/g, 'एल टू'], [/\bL3\b/g, 'एल थ्री'], [/\bUSC\b/g, 'यू एस सी'],
    ],
    te: [
      [/\beKYC\b/g, 'ఈ-కేవైసీ'], [/\bBPL\b/g, 'బీపీఎల్'], [/\bSADAREM\b/g, 'సదరం'], [/\bMeeSeva\b/g, 'మీసేవ'],
      [/\bCSC\b/g, 'సీఎస్‌సీ'], [/\bOTP\b/g, 'ఓటీపీ'], [/\bLPG\b/g, 'ఎల్పీజీ'], [/\bNSAP\b/g, 'ఎన్ఎస్ఏపీ'],
      [/\bTGSRTC\b/g, 'టీజీఎస్ఆర్టీసీ'], [/\bAEO\b/g, 'ఏఈవో'], [/\bMPDO\b/g, 'ఎంపీడీవో'], [/\bFSC\b/g, 'ఎఫ్ఎస్‌సీ'],
      [/\bSC\b/g, 'ఎస్సీ'], [/\bST\b/g, 'ఎస్టీ'], [/\bEBC\b/g, 'ఈబీసీ'], [/\bBC\b/g, 'బీసీ'], [/\bePASS\b/g, 'ఈ-పాస్'],
      [/\bL1\b/g, 'ఎల్ వన్'], [/\bL2\b/g, 'ఎల్ టూ'], [/\bL3\b/g, 'ఎల్ త్రీ'], [/\bPM-KISAN\b/g, 'పీఎం కిసాన్'], [/\bPM-JAY\b/g, 'పీఎం జేఏవై'],
    ],
  };
  function forSpeech(text, lang) {
    let out = String(text).replace(/[📄🏢📞✓✅📋⏳✕🔊📝📤]/gu, '');
    for (const [re, rep] of SAY.common) out = out.replace(re, typeof rep === 'function' ? rep : (rep[lang] || rep.en));
    for (const [re, rep] of SAY[lang] || []) out = out.replace(re, rep);
    return out.replace(/\s{2,}/g, ' ').trim();
  }

  function speak(text, btn) {
    if (!window.speechSynthesis || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(forSpeech(text, state.lang));
    u.lang = SPEECH_LANG[state.lang];
    const v = pickVoice(state.lang);
    if (v) u.voice = v;
    u.rate = 0.9; // a little slower for older listeners
    u.onstart = () => {
      speakingNow = true;
      if (activeBtn && activeBtn !== btn) markSpeaking(activeBtn, false);
      activeBtn = btn || null;
      markSpeaking(activeBtn, true);
      showStop(true);
      if (!state.listening) micState('speaking');
    };
    u.onend = u.onerror = () => {
      // cancel() of an earlier utterance also fires here; only reset if nothing else is playing.
      if (speechSynthesis.speaking && u !== currentUtterance) return;
      speakingNow = false; markSpeaking(activeBtn, false); activeBtn = null; showStop(false); if (!state.listening) micState('idle');
    };
    currentUtterance = u;
    speechSynthesis.speak(u);
  }
  let currentUtterance = null;

  // On the results screen the bottom bar's "Hear again" becomes "Stop" while anything is
  // being read, so there is always one Stop within reach, in the same place.
  function showStop(on) {
    document.body.classList.toggle('speaking', on);
    if (activeBtn === els.barHear) return;
    if (on) markSpeaking(els.barHear, true); else markSpeaking(els.barHear, false);
  }

  function stopSpeaking() {
    currentUtterance = null;
    if (window.speechSynthesis) speechSynthesis.cancel();
    speakingNow = false;
    markSpeaking(activeBtn, false);
    activeBtn = null;
    showStop(false);
    micState('idle');
  }

  // ---- speech input ----
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  let silenceTimer = null;

  function openTyping() { document.querySelector('.typebox').open = true; els.typeToggle.setAttribute('aria-expanded', 'true'); els.typeText.focus(); }

  // ---- live voice meter: the bars move with the person's actual voice ----
  // Uses a second, local-only audio stream; nothing is recorded or sent anywhere.
  const meter = { stream: null, ctx: null, raf: 0 };
  async function startMeter() {
    const bars = [...els.meter.children];
    els.meter.classList.remove('fake');
    try {
      if (!navigator.mediaDevices || !window.AudioContext) throw new Error('no audio api');
      meter.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!state.listening) { stopMeter(); return; }
      if (!meter.ctx) meter.ctx = new AudioContext();
      if (meter.ctx.state === 'suspended') await meter.ctx.resume();
      const analyser = meter.ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.7;
      meter.ctx.createMediaStreamSource(meter.stream).connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const mid = (bars.length - 1) / 2;
      const tick = () => {
        analyser.getByteFrequencyData(data);
        // Voice sits roughly in the lower third of the bins; mirror it from the centre out.
        let sum = 0;
        bars.forEach((bar, i) => {
          const d = Math.abs(i - mid);
          const v = Math.min(1, (data[2 + Math.round(d * 1.6)] / 255) * 1.5);
          sum += v;
          bar.style.transform = `scaleY(${(0.12 + v * (1 - d / (mid * 1.6))).toFixed(3)})`;
        });
        els.micWrap.style.setProperty('--level', (sum / bars.length).toFixed(3));
        meter.raf = requestAnimationFrame(tick);
      };
      tick();
    } catch (_) {
      els.meter.classList.add('fake'); // no mic access for the meter: fall back to a gentle animation
    }
  }
  function stopMeter() {
    cancelAnimationFrame(meter.raf);
    if (meter.stream) meter.stream.getTracks().forEach((tr) => tr.stop());
    if (meter.ctx) meter.ctx.close().catch(() => {});
    Object.assign(meter, { stream: null, ctx: null, raf: 0 });
    [...els.meter.children].forEach((bar) => { bar.style.transform = ''; });
    els.micWrap.style.setProperty('--level', '0');
  }

  function listen() {
    if (speakingNow) { stopSpeaking(); return; }
    if (!Recognition) { setStatus(t('noSpeech')); openTyping(); return; }
    if (state.listening) { rec && rec.stop(); return; }
    rec = new Recognition();
    rec.lang = SPEECH_LANG[state.lang];
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.continuous = false;
    let finalText = '';
    let confidence = 1;
    let heardAnything = false;
    let blocked = false;

    rec.onstart = () => {
      state.listening = true;
      micState('listening');
      els.liveText.textContent = '';
      show(els.live, true);
      startMeter();
      silenceTimer = setTimeout(() => { if (!heardAnything) rec.stop(); }, SILENCE_MS);
    };
    rec.onresult = (e) => {
      heardAnything = true;
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        // Android Chrome can report confidence 0; treat 0 as "unknown", not "misheard".
        if (r.isFinal) { finalText += r[0].transcript; if (r[0].confidence > 0) confidence = Math.min(confidence, r[0].confidence); }
        else interim += r[0].transcript;
      }
      els.liveText.textContent = (finalText + ' ' + interim).trim();
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { blocked = true; setStatus(t('micBlocked')); openTyping(); }
    };
    rec.onend = () => {
      clearTimeout(silenceTimer);
      state.listening = false;
      stopMeter();
      show(els.live, false);
      if (blocked) return;
      micState('idle');
      if (!finalText.trim()) { say(t('nothingHeard')); failed(); return; }
      handleText(finalText.trim(), confidence);
    };
    if (window.speechSynthesis) speechSynthesis.cancel();
    // Create the audio context inside the tap itself, so the browser allows it to run.
    try { if (window.AudioContext && !meter.ctx) meter.ctx = new AudioContext(); } catch (_) { /* meter falls back */ }
    rec.start();
  }

  // ---- helpers ----
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function setStatus(text) { els.status.textContent = text; }
  const show = (node, on) => node.classList.toggle('hidden', !on);

  function bubble(who, text) {
    const div = el('div', `bubble ${who}`);
    div.append(el('span', 'who', who === 'user' ? t('you') : t('saathi')), el('p', '', text));
    if (who === 'bot') {
      const replay = el('button', 'replay', '🔊');
      replay.setAttribute('aria-label', t('replay'));
      replay.onclick = () => speakFrom(replay, text);
      div.append(replay);
    }
    els.chat.append(div);
    div.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }
  function say(text) { bubble('bot', text); speak(text); }

  // Progress: 1 speak, 2 confirm, 3 questions, 4 results.
  function setStep(n) {
    els.steps.querySelectorAll('li').forEach((li) => {
      const k = Number(li.dataset.step);
      li.classList.toggle('done', k < n);
      li.classList.toggle('current', k === n);
      if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
  }

  // Honest status of every dependency, so nothing fails silently (inside "How this works").
  let aiMode = null;
  function renderStrip() {
    const items = [];
    if (!Recognition) items.push(['warn', 'Speech input: not supported in this browser → “Type instead”']);
    else if (!window.isSecureContext) items.push(['warn', 'Speech input: mic needs localhost or HTTPS → “Type instead”']);
    else items.push(['ok', 'Speech input: Chrome speech recognition (Google)']);
    if (!window.speechSynthesis) items.push(['warn', 'Voice output: not supported → text only']);
    else if (voices.length && !pickVoice(state.lang)) items.push(['warn', `Voice output (${SPEECH_LANG[state.lang]}): no voice installed → text only`]);
    else if (voices.length) items.push(['ok', `Voice output (${SPEECH_LANG[state.lang]}): ready`]);
    if (aiMode !== null) items.push(aiMode ? ['ok', 'Understanding: rules + Gemini (validated)'] : ['', 'Understanding: rule-based (no AI key needed)']);
    items.push(['', 'Eligibility: fixed rules from official scheme text, never decided by AI']);
    els.strip.replaceChildren(...items.map(([cls, text]) => el('li', cls, text)));
  }

  // Voice commands to switch language mid-conversation.
  function maybeSwitchLanguage(text) {
    const s = text.toLowerCase();
    if (/telugu lo|తెలుగులో|telugu mein|in telugu/.test(s)) { setLang('te'); return true; }
    if (/hindi mein|hindi me|हिंदी में|hindi lo|హిందీలో|in hindi/.test(s)) { setLang('hi'); return true; }
    if (/in english|english lo|english mein|ఇంగ్లీష్‌లో|अंग्रेज़ी में/.test(s)) { setLang('en'); return true; }
    return false;
  }

  async function handleText(text, confidence = 1) {
    bubble('user', text);
    if (maybeSwitchLanguage(text) && text.split(/\s+/).length <= 4) { say(t('welcome')); return; }
    micState('thinking');
    try {
      const r = await api('/api/understand', { text, lang: state.lang, profile: state.profile, field: state.field });
      micState('idle');
      if (!r.understood) { say(r.message); failed(); return; }
      state.fails = 0;
      state.pending = r;
      // Low recognition confidence, any number, or the first description => always confirm.
      const needsConfirm = confidence < 0.6 || r.ageCheck || !state.field;
      if (needsConfirm) showConfirm(r);
      else accept(r.profile);
    } catch (err) {
      micState('idle');
      console.error(err);
    }
  }

  function failed() {
    state.fails += 1;
    // After repeated failures, offer big tap buttons instead.
    if (state.field && state.fails >= MAX_FAILS) showQuickAnswers(state.field);
  }

  function showConfirm(r) {
    const msg = r.ageCheck && state.field === 'age' ? r.ageCheck : (r.message || r.ageCheck);
    // The chips show the details; the heading stays short. The full sentence is spoken.
    els.confirmText.textContent = state.field === 'age' && r.ageCheck ? r.ageCheck : t('confirmQ');
    setStep(2);
    show(els.quick, false);
    renderChips(els.chips, r.profile, true);
    show(els.confirm, true);
    say(msg);
    els.confirm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // Human-readable facts, in the user's language.
  function factList(p) {
    const out = [];
    if (p.age !== undefined) out.push(['age', word('age', p.age)]);
    if (p.maritalStatus) out.push(['maritalStatus', word(p.maritalStatus)]);
    if (p.rationCard && p.rationCard !== 'unknown') out.push(['rationCard', word(p.rationCard)]);
    if (p.ownsLand !== undefined) out.push(['ownsLand', word(p.ownsLand ? 'landYes' : 'landNo')]);
    if (p.occupation && p.occupation !== 'other') out.push(['occupation', word(p.occupation)]);
    if (p.disability !== undefined) out.push(['disability', word(p.disability ? 'disYes' : 'disNo')]);
    if (p.ownsHouse !== undefined) out.push(['ownsHouse', word(p.ownsHouse ? 'houseYes' : 'houseNo')]);
    if (p.mgnrega !== undefined) out.push(['mgnrega', word(p.mgnrega ? 'mgnregaYes' : 'mgnregaNo')]);
    if (p.daughterMarriage) out.push(['daughterMarriage', word('daughterMarriage')]);
    if (p.community) out.push(['community', word(p.community)]);
    if (p.gender === 'transgender') out.push(['gender', word('transgender')]);
    return out;
  }

  function renderChips(container, profile, removable) {
    container.replaceChildren();
    for (const [field, label] of factList(profile)) {
      const chip = el(removable ? 'button' : 'span', 'chip', label);
      if (removable) {
        chip.onclick = () => {
          // Tapping a chip removes a wrong value; it will be asked again.
          delete state.pending.profile[field];
          if (field === 'rationCard') delete state.pending.profile.bpl;
          renderChips(container, state.pending.profile, true);
        };
      }
      container.append(chip);
    }
  }

  function accept(profile) {
    state.profile = { ...profile };
    state.pending = null;
    show(els.confirm, false);
    show(els.quick, false);
    nextStep();
  }

  async function nextStep() {
    const r = await api('/api/evaluate', { profile: state.profile, lang: state.lang, asked: state.asked });
    if (r.nextQuestion && state.asked.length < MAX_QUESTIONS) {
      state.field = r.nextQuestion.field;
      state.asked.push(state.field);
      state.fails = 0;
      setStep(3);
      els.prompt.textContent = r.nextQuestion.text;
      say(r.nextQuestion.text);
      if (state.field !== 'age') showQuickAnswers(state.field);
      els.home.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    state.field = null;
    renderResults(r);
  }

  // Large tap targets: always offered for yes/no questions, and after repeated mishearing.
  function showQuickAnswers(field) {
    els.quick.replaceChildren();
    const add = (label, patch) => {
      const b = el('button', 'btn big', label);
      b.onclick = () => { bubble('user', label); accept({ ...state.profile, ...patch }); };
      els.quick.append(b);
    };
    if (field === 'age') {
      els.quick.append(el('p', '', t('ageRanges')));
      [[25, '18–39'], [50, '40–56'], [58, '57–59'], [65, '60–69'], [72, '70–79'], [82, '80+']].forEach(([age, label]) => add(label, { age }));
    } else {
      const map = {
        bpl: [{ bpl: true, rationCard: 'white' }, { bpl: false, rationCard: 'unknown' }],
        maritalStatus: [{ maritalStatus: 'widow', gender: 'female' }, { maritalStatus: 'not-widow' }],
        occupation: [{ occupation: 'farmer' }, { occupation: 'other' }],
      };
      const [y, n] = map[field] || [{ [field]: true }, { [field]: false }];
      add(t('yesShort'), y);
      add(t('noShort'), n);
    }
    // "Don't know" leaves the field unknown; affected schemes show as "maybe".
    add(t('dontKnow'), {});
    show(els.quick, true);
  }

  // ---- results ----
  function renderResults(r, silent) {
    setStep(4);
    state.showingResults = true;
    const likely = r.results.filter((x) => x.status === 'likely');
    const maybe = r.results.filter((x) => x.status === 'maybe');
    const no = r.results.filter((x) => x.status === 'no' && !x.hidden);
    const others = r.results.filter((x) => x.hidden);

    // One clear answer first.
    els.answer.classList.toggle('none', likely.length === 0);
    els.answerTitle.textContent = likely.length ? t('answerLikely', likely.length) : (maybe.length ? t('answerMaybeOnly') : t('answerNone'));
    const facts = factList(state.profile).map(([, label]) => label);
    els.answerBecause.textContent = facts.length ? `${t('because')}: ${facts.join(' · ')}` : '';
    state.lastSummary = [els.answerTitle.textContent, r.summary || ''].join('. ');

    const shareText = [
      `Sarkari Saathi – ${els.answerTitle.textContent}`,
      ...likely.map((s) => `✓ ${s.name}`),
      ...maybe.map((s) => `? ${s.name}`),
      likely[0] ? `${t('nextDocs')}: ${likely[0].documents.join(', ')}` : '',
      likely[0] ? `${t('nextGo')}: ${likely[0].whereToApply}` : '',
      t('disclaimer'),
    ].filter(Boolean).join('\n');
    els.share.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

    renderNextSteps(likely.find((x) => x.letter !== false) || likely[0]);

    els.likelyTitle.textContent = t('likelyTitle');
    show(els.likelyTitle, likely.length > 0);
    els.cards.replaceChildren(...likely.map(card));

    els.maybeTitle.textContent = t('checkToo', maybe.length);
    els.maybeCards.replaceChildren(...maybe.map(card));
    show(els.maybeBox, maybe.length > 0);
    els.maybeBox.open = likely.length === 0; // if nothing is likely, the maybes are the answer

    els.notMatchingTitle.textContent = t('whyNot', no.length + others.length);
    els.noCards.replaceChildren(...no.map(card));
    if (others.length) els.noCards.append(el('p', 'others', `${t('otherCovered')} ${others.map((x) => x.name).join(' · ')}`));
    show(els.notMatching, no.length + others.length > 0);

    renderChips(els.youSaidChips, state.profile, false);

    // Results replace the mic stage; the conversation folds away but stays available.
    show(els.home, false);
    els.chatBox.classList.add('collapsible');
    els.chatBox.open = false;
    els.results.parentNode.insertBefore(els.results, els.chatBox);
    show(els.results, true);
    show(els.bar, true);
    document.body.classList.add('has-bar');
    if (silent) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    speak(state.lastSummary);
  }

  // A concrete action for the best match, not just a list of scheme names.
  function renderNextSteps(top) {
    const box = els.nextSteps;
    box.replaceChildren();
    if (!top) { show(box, false); return; }
    box.append(el('h3', '', t('nextTitle')));
    const ol = el('ol');
    const step = (title, detail) => { const li = el('li'); const d = el('div'); d.append(el('strong', '', title), el('span', '', detail)); li.append(d); ol.append(li); };
    step(`📄 ${t('nextDocs')}`, top.documents.join(', '));
    step(`🏢 ${t('nextGo')}`, top.whereToApply);
    if (top.letter !== false) step(`✉️ ${t('nextLetter')}`, top.name);
    box.append(ol);
    const row = el('div', 'stack');
    const read = el('button', 'btn', t('readSteps'));
    read.onclick = () => speakFrom(read, [...ol.children].map((li) => li.textContent).join('. '));
    row.append(read);
    if (top.letter !== false) {
      const draft = el('button', 'btn primary', t('openLetter'));
      draft.onclick = () => openDraft(top.id);
      row.append(draft);
    }
    box.append(row);
    show(box, true);
  }

  function card(s) {
    const c = el('article', `card ${s.status}`);
    c.id = `scheme-${s.id}`;
    const head = el('div', 'card-head');
    const pillText = { likely: t('statusLikely'), maybe: t('statusMaybe'), no: t('statusNo') }[s.status];
    head.append(el('h4', '', s.name), el('span', `pill ${s.status}`, pillText));
    c.append(head, el('p', 'benefit', s.benefit));
    const open = s.status !== 'no';
    if (open && s.amount) {
      const amt = el('div', 'amount');
      amt.append(el('span', 'amount-label', t('youGet')), el('strong', '', s.amount));
      c.append(amt);
    }
    if (s.note) c.append(el('p', 'note', s.note));

    // Depth: the practical part, kept one tap away so the list stays scannable.
    if (open && s.steps && s.steps.length) {
      const how = el('details', 'howto');
      how.append(el('summary', '', t('howTo', s.steps.length)));
      const ol = el('ol', 'apply-steps');
      s.steps.forEach((step) => ol.append(el('li', '', step)));
      how.append(ol);
      how.append(el('p', '', `📄 ${t('docs')}: ${s.documents.join(', ')}`));
      how.append(el('p', '', `🏢 ${t('where')}: ${s.whereToApply}`));
      if (s.checks && s.checks.length) {
        const box = el('div', 'checks');
        box.append(el('p', 'label', t('beforeYouGo')));
        const ul = el('ul');
        s.checks.forEach((x) => ul.append(el('li', '', x)));
        box.append(ul);
        how.append(box);
      }
      if (s.statusCheck) {
        how.append(el('p', 'label', t('checkStatus')), el('p', '', s.statusCheck));
      }
      if (s.helplines && s.helplines.length) {
        const row = el('div', 'helplines');
        s.helplines.forEach((h) => {
          const a = el('a', 'btn tel', `📞 ${h.number}`);
          a.href = `tel:${h.number.replace(/[^0-9+]/g, '')}`;
          a.title = h.label;
          a.setAttribute('aria-label', `${t('helpline')}: ${h.label}, ${h.number}`);
          row.append(a);
        });
        how.append(el('p', 'label', t('helpline')), row);
      }
      if (s.grievance) how.append(el('p', 'label', t('stuck')), el('p', 'grievance', s.grievance));
      const linked = (s.linked || []).filter((l) => l.status !== 'no');
      if (linked.length) {
        const row = el('div', 'linked');
        linked.forEach((l) => {
          const b = el('button', 'chip link', l.name);
          b.type = 'button';
          b.onclick = () => {
            const target = document.getElementById(`scheme-${l.id}`);
            if (!target) return;
            const fold = target.closest('details.fold');
            if (fold) fold.open = true;
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          };
          row.append(b);
        });
        how.append(el('p', 'label', t('alsoCheck')), row);
      }
      c.append(how);
    }

    const details = el('details');
    details.append(el('summary', '', open ? t('whyThis') : t('moreDetails')));
    const facts = el('ul', 'facts');
    s.met.forEach((m) => facts.append(el('li', 'met', m)));
    s.failed.forEach((m) => facts.append(el('li', 'failed', m)));
    // On a "not for you" card, the failed rule is the answer; open questions are noise.
    if (open) s.missing.forEach((m) => facts.append(el('li', 'missing', `${t('missing')}: ${m}`)));
    if (facts.children.length) details.append(facts);
    details.append(el('p', 'label', t('rule')), el('blockquote', '', s.ruleText));
    const src = el('p', 'source');
    const a = el('a', '', s.source); a.href = s.source; a.target = '_blank'; a.rel = 'noopener';
    src.append(`${t('source')}: `, a, ` (${t('checked')}: ${s.checkedOn})`);
    details.append(src);
    c.append(details);

    if (open) {
      const actions = el('div', 'card-actions');
      const listen = el('button', 'btn', t('listen'));
      listen.onclick = () => speakFrom(listen, `${s.name}. ${pillText.replace(/^[✓?–]\s*/, '')}. ${s.benefit} ${s.amount || ''} ${s.note || ''}`);
      actions.append(listen);
      if (s.steps && s.steps.length) {
        const hear = el('button', 'btn', t('hearSteps'));
        hear.onclick = () => speakFrom(hear, s.steps.map((x, i) => `${i + 1}. ${x}`).join(' '));
        actions.append(hear);
      }
      if (s.letter !== false) {
        const draft = el('button', 'btn', t('draft'));
        draft.onclick = () => openDraft(s.id);
        actions.append(draft);
      }
      // Track only things a person actually applies for (not ration pickup or the free bus).
      if (s.letter !== false || ['aarogyasri', 'pmjay', 'atmiya-bharosa', 'rythu-bharosa', 'gruha-jyothi', 'mahalakshmi-gas'].includes(s.id)) actions.append(trackButton(s, actions));
      c.append(actions);
    }
    return c;
  }

  async function openDraft(schemeId) {
    const r = await api('/api/draft', { schemeId, profile: state.profile, lang: state.lang });
    els.draftText.textContent = r.text;
    els.copyDraft.textContent = t('copy');
    els.dialog.showModal();
  }

  // ---- application tracker: kept only in this browser (localStorage), never sent ----
  const TRACK_KEY = 'sarkari-saathi.applications.v1';
  let schemeInfo = {};
  function loadApps() { try { return JSON.parse(localStorage.getItem(TRACK_KEY)) || []; } catch (_) { return []; } }
  function saveApps(list) { try { localStorage.setItem(TRACK_KEY, JSON.stringify(list)); } catch (_) { /* storage blocked: tracker just won't persist */ } renderTracker(); }
  async function loadSchemeInfo() {
    try {
      const res = await fetch(`/api/schemes?lang=${state.lang}`);
      schemeInfo = Object.fromEntries((await res.json()).map((x) => [x.id, x.local]));
    } catch (_) { schemeInfo = {}; }
    renderTracker();
  }
  const DAY = 24 * 60 * 60 * 1000;
  function renderTracker() {
    const list = loadApps();
    show(els.tracker, list.length > 0);
    els.trackerTitle.textContent = t('myApps', list.length);
    els.trackerList.replaceChildren(...list.map((a) => {
      const info = schemeInfo[a.id] || {};
      const item = el('div', `track-item ${a.status}`);
      item.append(el('h4', '', info.name || a.id));
      const days = Math.max(0, Math.floor((Date.now() - a.appliedOn) / DAY));
      const date = new Date(a.appliedOn).toLocaleDateString(`${state.lang}-IN`, { day: 'numeric', month: 'short', year: 'numeric' });
      item.append(el('p', 'meta', t('appliedOn', date, days)));
      if (a.appNo) item.append(el('p', 'meta', `${t('appNo')}: ${a.appNo}`));
      const row = el('div', 'status-row');
      [['waiting', 'stWaiting'], ['approved', 'stApproved'], ['rejected', 'stRejected']].forEach(([st, key]) => {
        const b = el('button', `chip st ${a.status === st ? 'on' : ''}`, t(key));
        b.type = 'button';
        b.setAttribute('aria-pressed', String(a.status === st));
        b.onclick = () => saveApps(loadApps().map((x) => (x.id === a.id ? { ...x, status: st } : x)));
        row.append(b);
      });
      item.append(row);
      if (a.status !== 'approved' && info.statusCheck) item.append(el('p', 'label', t('checkStatus')), el('p', '', info.statusCheck));
      if (a.status !== 'approved' && info.helplines && info.helplines.length) {
        const hl = el('div', 'helplines');
        info.helplines.forEach((h) => { const l = el('a', 'btn tel', `📞 ${h.number}`); l.href = `tel:${h.number.replace(/[^0-9+]/g, '')}`; l.title = h.label; hl.append(l); });
        item.append(hl);
      }
      // Nudge to escalate: after a rejection, or when nothing has happened for 30 days.
      if (a.status === 'rejected' || (a.status === 'waiting' && days >= 30)) {
        const n = el('div', 'nudge');
        n.append(el('p', 'label', t(a.status === 'rejected' ? 'rejectedHelp' : 'nudge30')), el('p', '', info.grievance || ''));
        item.append(n);
      }
      const rm = el('button', 'btn small', t('remove'));
      rm.type = 'button';
      rm.onclick = () => saveApps(loadApps().filter((x) => x.id !== a.id));
      item.append(rm);
      return item;
    }));
  }
  // "I applied" on a scheme card: one tap, optional application number.
  function trackButton(s, actions) {
    const tracked = loadApps().some((a) => a.id === s.id);
    const b = el('button', 'btn', tracked ? t('tracking') : t('iApplied'));
    b.type = 'button';
    b.disabled = tracked;
    b.onclick = () => {
      const form = el('form', 'track-form');
      const label = el('label', '', t('appNoLabel'));
      const input = el('input');
      input.type = 'text'; input.maxLength = 40; input.autocomplete = 'off'; input.inputMode = 'text';
      label.append(input);
      const ok = el('button', 'btn primary', t('save'));
      ok.type = 'submit';
      form.append(label, ok);
      form.onsubmit = (e) => {
        e.preventDefault();
        const list = loadApps().filter((a) => a.id !== s.id);
        list.unshift({ id: s.id, appliedOn: Date.now(), appNo: input.value.trim().slice(0, 40), status: 'waiting' });
        saveApps(list);
        form.remove();
        b.textContent = t('tracking'); b.disabled = true;
        els.tracker.open = true;
      };
      actions.after(form);
      input.focus();
    };
    return b;
  }

  // ---- language ----
  function setLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
    micState(state.listening ? 'listening' : 'idle');
    if (!Recognition) setStatus(t('noSpeech'));
    renderStrip();
    loadSchemeInfo();
    // Switching language on the results screen redraws every card in the new language.
    if (state.showingResults) {
      stopSpeaking();
      api('/api/evaluate', { profile: state.profile, lang, asked: state.asked }).then((r) => renderResults(r, true));
    }
  }

  function restart() {
    stopSpeaking();
    if (rec && state.listening) rec.abort();
    stopMeter();
    Object.assign(state, { profile: {}, asked: [], field: null, fails: 0, pending: null, listening: false, lastSummary: '', showingResults: false });
    els.chat.replaceChildren();
    [els.cards, els.maybeCards, els.noCards, els.youSaidChips, els.nextSteps].forEach((n) => n.replaceChildren());
    [els.confirm, els.quick, els.results, els.bar].forEach((n) => show(n, false));
    document.body.classList.remove('has-bar');
    els.chatBox.classList.remove('collapsible');
    els.chatBox.open = true;
    els.chatBox.parentNode.insertBefore(els.chatBox, els.results);
    show(els.home, true);
    setStep(1);
    setLang(state.lang);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---- wiring ----
  els.mic.addEventListener('click', listen);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && speakingNow) stopSpeaking(); });
  els.yes.addEventListener('click', () => state.pending && accept(state.pending.profile));
  els.no.addEventListener('click', () => { show(els.confirm, false); state.pending = null; setStep(state.field ? 3 : 1); listen(); });
  els.restart.addEventListener('click', restart);
  els.hearAgain.addEventListener('click', () => speakFrom(els.hearAgain, state.lastSummary));
  // The bar button is Stop whenever anything is playing, otherwise Hear again.
  els.barHear.addEventListener('click', () => (speakingNow ? stopSpeaking() : speak(state.lastSummary, els.barHear)));
  document.querySelectorAll('.lang').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  els.typeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = els.typeText.value.trim();
    if (!text) return;
    els.typeText.value = '';
    handleText(text, 1);
  });
  els.typeToggle.addEventListener('click', () => {
    const box = document.querySelector('.typebox');
    box.open = !box.open;
    els.typeToggle.setAttribute('aria-expanded', String(box.open));
    if (box.open) els.typeText.focus();
  });
  // For judges without a microphone: runs the same flow with a sample sentence.
  // "Try an example" walks through four different people: a widow, a farmer,
  // someone without a ration card, and a family with a daughter's wedding.
  let exampleIndex = 0;
  els.tryExample.addEventListener('click', () => {
    const all = [t('exampleText'), ...t('moreExamples')];
    const text = all[exampleIndex % all.length];
    exampleIndex += 1;
    handleText(text, 1);
  });
  els.readDraft.addEventListener('click', () => speakFrom(els.readDraft, els.draftText.textContent));
  els.copyDraft.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(els.draftText.textContent); els.copyDraft.textContent = t('copied'); } catch { /* clipboard blocked */ }
  });
  els.closeDraft.addEventListener('click', () => { stopSpeaking(); els.dialog.close(); });

  fetch('/api/health').then((r) => r.json()).then((h) => {
    aiMode = h.llm === 'enabled';
    renderStrip();
  }).catch(() => {});

  setStep(1);
  setLang('te');
})();

export interface DetailedStep {
  stepNumber: number;
  title: string;
  details: string;
}

export const preloadedDetailedSteps: Record<string, Record<'en' | 'hi' | 'pa', DetailedStep[]>> = {
  "aadhaar-update": {
    en: [
      { stepNumber: 1, title: "Access UIDAI Portal", details: "Go to the official MyAadhaar portal (myaadhaar.uidai.gov.in) and click on 'Login' to get started." },
      { stepNumber: 2, title: "OTP Authentication", details: "Enter your 12-digit Aadhaar number, fill in the Captcha, and click 'Send OTP'. Enter the OTP received on your mobile." },
      { stepNumber: 3, title: "Choose Fields to Update", details: "Select 'Address Update' or 'Document Update' depending on your requirements and click 'Proceed'." },
      { stepNumber: 4, title: "Upload Supporting Documents", details: "Upload scanned copies of acceptable identity/address proof documents (JPEG/PDF up to 2MB) and pay ₹50." }
    ],
    hi: [
      { stepNumber: 1, title: "UIDAI पोर्टल पर जाएं", details: "आधिकारिक MyAadhaar पोर्टल (myaadhaar.uidai.gov.in) पर जाएं और शुरू करने के लिए 'लॉगिन' पर क्लिक करें।" },
      { stepNumber: 2, title: "ओटीपी प्रमाणीकरण", details: "अपना 12-अंकीय आधार नंबर दर्ज करें, कैप्चा भरें और 'सेंड ओटीपी' पर क्लिक करें। अपने मोबाइल पर प्राप्त ओटीपी दर्ज करें।" },
      { stepNumber: 3, title: "अपडेट करने के लिए फ़ील्ड चुनें", details: "अपनी आवश्यकताओं के आधार पर 'पता अपडेट' या 'दस्तावेज़ अपडेट' चुनें और 'आगे बढ़ें' पर क्लिक करें।" },
      { stepNumber: 4, title: "सहायक दस्तावेज़ अपलोड करें", details: "स्वीकार्य पहचान/पता प्रमाण दस्तावेजों की स्कैन की गई प्रतियां अपलोड करें (JPEG/PDF अधिकतम 2MB) और ₹50 का भुगतान करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "UIDAI ਪੋਰਟਲ 'ਤੇ ਜਾਓ", details: "ਅਧਿਕਾਰਤ MyAadhaar ਪੋਰਟਲ (myaadhaar.uidai.gov.in) 'ਤੇ ਜਾਓ ਅਤੇ ਸ਼ੁਰੂ ਕਰਨ ਲਈ 'Login' 'ਤੇ ਕਲਿੱਕ ਕਰੋ।" },
      { stepNumber: 2, title: "OTP ਵੈਰੀਫਿਕੇਸ਼ਨ", details: "ਆਪਣਾ 12-ਅੰਕੀ ਆਧਾਰ ਨੰਬਰ ਦਰਜ ਕਰੋ, ਕੈਪਚਾ ਭਰੋ ਅਤੇ 'Send OTP' 'ਤੇ ਕਲਿੱਕ ਕਰੋ। ਆਪਣੇ ਮੋਬਾਈਲ 'ਤੇ ਪ੍ਰਾਪਤ ਹੋਇਆ OTP ਦਰਜ ਕਰੋ।" },
      { stepNumber: 3, title: "ਅਪਡੇਟ ਕਰਨ ਵਾਲੇ ਖੇਤਰ ਚੁਣੋ", details: "ਆਪਣੀਆਂ ਲੋੜਾਂ ਮੁਤਾਬਕ 'Address Update' ਜਾਂ 'Document Update' ਦੀ ਚੋਣ ਕਰੋ ਅਤੇ 'Proceed' 'ਤੇ ਕਲਿੱਕ ਕਰੋ।" },
      { stepNumber: 4, title: "ਸਹਾਇਕ ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ ਕਰੋ", details: "ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਪਛਾਣ/ਪਤੇ ਦੇ ਸਬੂਤ ਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਸਕੈਨ ਕੀਤੀਆਂ ਕਾਪੀਆਂ ਅਪਲੋਡ ਕਰੋ (JPEG/PDF ਵੱਧ ਤੋਂ ਵੱਧ 2MB) ਅਤੇ ₹50 ਅਦਾ ਕਰੋ।" }
    ]
  },
  "pan-card": {
    en: [
      { stepNumber: 1, title: "Visit NSDL/UTIITSL", details: "Navigate to the official online PAN application portal hosted by Protean (formerly NSDL) or UTIITSL." },
      { stepNumber: 2, title: "Fill Form 49A", details: "Select 'New PAN - Indian Citizen' and fill out Form 49A with accurate personal, contact, and address details." },
      { stepNumber: 3, title: "Pay Online Fee", details: "Make the online fee payment of approximately ₹107 using credit/debit card, net banking, or UPI." },
      { stepNumber: 4, title: "Receive Card by Post", details: "Complete e-KYC using Aadhaar OTP to sign digitally. The physical PAN card will be delivered to your registered address." }
    ],
    hi: [
      { stepNumber: 1, title: "NSDL/UTIITSL पर जाएं", details: "प्रोटियन (पूर्व में NSDL) या UTIITSL द्वारा संचालित आधिकारिक ऑनलाइन पैन आवेदन पोर्टल पर जाएं।" },
      { stepNumber: 2, title: "फॉर्म 49A भरें", details: "नया पैन - भारतीय नागरिक चुनें और व्यक्तिगत, संपर्क और पते के सटीक विवरण के साथ फॉर्म 49A भरें।" },
      { stepNumber: 3, title: "ऑनलाइन शुल्क भुगतान", details: "क्रेडिट/डेबिट कार्ड, नेट बैंकिंग या यूपीआई का उपयोग करके लगभग ₹107 का ऑनलाइन शुल्क भुगतान करें।" },
      { stepNumber: 4, title: "डाक द्वारा कार्ड प्राप्त करें", details: "डिजिटल रूप से हस्ताक्षर करने के लिए आधार ओटीपी का उपयोग करके ई-केवाईसी पूरा करें। भौतिक पैन कार्ड आपके पंजीकृत पते पर वितरित किया जाएगा।" }
    ],
    pa: [
      { stepNumber: 1, title: "NSDL/UTIITSL 'ਤੇ ਜਾਓ", details: "Protean (ਪਹਿਲਾਂ NSDL) ਜਾਂ UTIITSL ਦੁਆਰਾ ਹੋਸਟ ਕੀਤੇ ਅਧਿਕਾਰਤ ਆਨਲਾਈਨ PAN ਐਪਲੀਕੇਸ਼ਨ ਪੋਰਟਲ 'ਤੇ ਜਾਓ।" },
      { stepNumber: 2, title: "ਫਾਰਮ 49A ਭਰੋ", details: "'New PAN - Indian Citizen' ਦੀ ਚੋਣ ਕਰੋ ਅਤੇ ਸਹੀ ਨਿੱਜੀ, ਸੰਪਰਕ ਅਤੇ ਪਤੇ ਦੇ ਵੇਰਵਿਆਂ ਨਾਲ ਫਾਰਮ 49A ਭਰੋ।" },
      { stepNumber: 3, title: "ਆਨਲਾਈਨ ਫੀਸ ਅਦਾ ਕਰੋ", details: "ਕ੍ਰੈਡਿਟ/ਡੈਬਿਟ ਕਾਰਡ, ਨੈੱਟ ਬੈਂਕਿੰਗ ਜਾਂ UPI ਰਾਹੀਂ ਲਗਭਗ ₹107 ਦੀ ਫੀਸ ਦਾ ਆਨਲਾਈਨ ਭੁਗਤਾਨ ਕਰੋ।" },
      { stepNumber: 4, title: "ਡਾਕ ਰਾਹੀਂ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ", details: "ਡਿਜੀਟਲ ਦਸਤਖਤ ਕਰਨ ਲਈ ਆਧਾਰ OTP ਦੀ ਵਰਤੋਂ ਕਰਕੇ e-KYC ਪੂਰਾ ਕਰੋ। ਭੌਤਿਕ PAN ਕਾਰਡ ਤੁਹਾਡੇ ਰਜਿਸਟਰਡ ਪਤੇ 'ਤੇ ਭੇਜ ਦਿੱਤਾ ਜਾਵੇਗਾ।" }
    ]
  },
  "voter-id": {
    en: [
      { stepNumber: 1, title: "Visit Voter Portal", details: "Go to voters.eci.gov.in (Election Commission of India) and create an account or login." },
      { stepNumber: 2, title: "Fill Form 6", details: "Click on 'Register as a New Voter' and fill Form 6 accurately with your demographic and assembly details." },
      { stepNumber: 3, title: "Upload Documents", details: "Upload passport size photograph, age proof (e.g., Aadhaar, Birth Certificate), and residence proof." },
      { stepNumber: 4, title: "Field Verification", details: "The Booth Level Officer (BLO) will visit your address to verify details before your Voter ID card is printed and shipped." }
    ],
    hi: [
      { stepNumber: 1, title: "वोटर पोर्टल पर जाएं", details: "voters.eci.gov.in (भारत निर्वाचन आयोग) पर जाएं और एक खाता बनाएं या लॉगिन करें।" },
      { stepNumber: 2, title: "फॉर्म 6 भरें", details: "'नए मतदाता के रूप में पंजीकरण करें' पर क्लिक करें और अपनी जनसांख्यिकीय और विधानसभा विवरण के साथ फॉर्म 6 भरें।" },
      { stepNumber: 3, title: "दस्तावेज अपलोड करें", details: "पासपोर्ट आकार का फोटो, आयु प्रमाण (जैसे, आधार, जन्म प्रमाण पत्र) और निवास प्रमाण अपलोड करें।" },
      { stepNumber: 4, title: "क्षेत्र सत्यापन", details: "वोटर आईडी कार्ड प्रिंट होने और भेजे जाने से पहले बूथ स्तर का अधिकारी (BLO) विवरण सत्यापित करने के लिए आपके पते पर आएगा।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਵੋਟਰ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", details: "voters.eci.gov.in (ਭਾਰਤ ਚੋਣ ਕਮਿਸ਼ਨ) 'ਤੇ ਜਾਓ ਅਤੇ ਇੱਕ ਖਾਤਾ ਬਣਾਓ ਜਾਂ ਲੌਗਇਨ ਕਰੋ।" },
      { stepNumber: 2, title: "ਫਾਰਮ 6 ਭਰੋ", details: "'Register as a New Voter' 'ਤੇ ਕਲਿੱਕ ਕਰੋ ਅਤੇ ਆਪਣੇ ਜਨਸੰਖਿਆ ਅਤੇ ਵਿਧਾਨ ਸਭਾ ਦੇ ਵੇਰਵਿਆਂ ਨਾਲ ਫਾਰਮ 6 ਸਹੀ-ਸਹੀ ਭਰੋ।" },
      { stepNumber: 3, title: "ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ ਕਰੋ", details: "ਪਾਸਪੋਰਟ ਸਾਈਜ਼ ਫੋਟੋ, ਉਮਰ ਦਾ ਸਬੂਤ (ਜਿਵੇਂ ਕਿ ਆਧਾਰ, ਜਨਮ ਸਰਟੀਫਿਕੇਟ) ਅਤੇ ਰਿਹਾਇਸ਼ ਦਾ ਸਬੂਤ ਅਪਲੋਡ ਕਰੋ।" },
      { stepNumber: 4, title: "ਫੀਲਡ ਵੈਰੀਫਿਕੇਸ਼ਨ", details: "ਵੋਟਰ ਆਈਡੀ ਕਾਰਡ ਪ੍ਰਿੰਟ ਅਤੇ ਭੇਜੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਬੂਥ ਲੈਵਲ ਅਫਸਰ (BLO) ਵੇਰਵਿਆਂ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨ ਲਈ ਤੁਹਾਡੇ ਪਤੇ 'ਤੇ ਆਵੇਗਾ।" }
    ]
  },
  "driving-license": {
    en: [
      { stepNumber: 1, title: "Visit Parivahan Portal", details: "Navigate to sarathi.parivahan.gov.in and select your state of residence." },
      { stepNumber: 2, title: "Apply for Learner's License", details: "Select 'Apply for Learner License', fill the application form, upload documents, and complete Aadhaar e-KYC." },
      { stepNumber: 3, title: "Book Slot & Appear for Test", details: "Book a slot for the learner's test, study traffic signs, and score at least 60% on the computer test." },
      { stepNumber: 4, title: "Apply for Permanent DL", details: "After 30 days of holding a Learner License, apply for a Permanent Driving License, book a driving test slot, and clear the practical driving test." }
    ],
    hi: [
      { stepNumber: 1, title: "परिवहन पोर्टल पर जाएं", details: "sarathi.parivahan.gov.in पर जाएं और अपने निवास स्थान के राज्य का चयन करें।" },
      { stepNumber: 2, title: "लर्नर लाइसेंस के लिए आवेदन करें", details: "'लर्नर लाइसेंस के लिए आवेदन करें' चुनें, आवेदन पत्र भरें, दस्तावेज अपलोड करें और आधार ई-केवाईसी पूरा करें।" },
      { stepNumber: 3, title: "स्लॉट बुक करें और टेस्ट दें", details: "लर्नर टेस्ट के लिए स्लॉट बुक करें, यातायात संकेतों का अध्ययन करें और कंप्यूटर टेस्ट में कम से कम 60% अंक प्राप्त करें।" },
      { stepNumber: 4, title: "स्थायी डीएल के लिए आवेदन करें", details: "लर्नर लाइसेंस प्राप्त करने के 30 दिनों के बाद, स्थायी ड्राइविंग लाइसेंस के लिए आवेदन करें, ड्राइविंग टेस्ट स्लॉट बुक करें और व्यावहारिक परीक्षा पास करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਪਰਿਵਹਨ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", details: "sarathi.parivahan.gov.in 'ਤੇ ਜਾਓ ਅਤੇ ਆਪਣੇ ਰਿਹਾਇਸ਼ੀ ਰਾਜ ਦੀ ਚੋਣ ਕਰੋ।" },
      { stepNumber: 2, title: "ਲਰਨਰ ਲਾਇਸੈਂਸ ਲਈ ਅਪਲਾਈ ਕਰੋ", details: "'Apply for Learner License' ਦੀ ਚੋਣ ਕਰੋ, ਐਪਲੀਕੇਸ਼ਨ ਫਾਰਮ ਭਰੋ, ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ ਕਰੋ ਅਤੇ ਆਧਾਰ e-KYC ਪੂਰਾ ਕਰੋ।" },
      { stepNumber: 3, title: "ਸਲਾਟ ਬੁੱਕ ਕਰੋ ਅਤੇ ਟੈਸਟ ਦਿਓ", details: "ਲਰਨਰ ਟੈਸਟ ਲਈ ਸਲਾਟ ਬੁੱਕ ਕਰੋ, ਟ੍ਰੈਫਿਕ ਚਿੰਨ੍ਹਾਂ ਦਾ ਅਧਿਐਨ ਕਰੋ ਅਤੇ ਕੰਪਿਊਟਰ ਟੈਸਟ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 60% ਅੰਕ ਪ੍ਰਾਪਤ ਕਰੋ।" },
      { stepNumber: 4, title: "ਪੱਕੇ DL ਲਈ ਅਪਲਾਈ ਕਰੋ", details: "ਲਰਨਰ ਲਾਇਸੈਂਸ ਪ੍ਰਾਪਤ ਕਰਨ ਦੇ 30 ਦਿਨਾਂ ਬਾਅਦ, ਪੱਕੇ ਡਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸ ਲਈ ਅਪਲਾਈ ਕਰੋ, ਡਰਾਈਵਿੰਗ ਟੈਸਟ ਸਲਾਟ ਬੁੱਕ ਕਰੋ ਅਤੇ ਪ੍ਰੈਕਟੀਕਲ ਡਰਾਈਵਿੰਗ ਟੈਸਟ ਪਾਸ ਕਰੋ।" }
    ]
  },
  "passport-seva": {
    en: [
      { stepNumber: 1, title: "Register on Passport Seva Portal", details: "Visit passportindia.gov.in and register a new account under the nearest Passport Office." },
      { stepNumber: 2, title: "Fill Application Online", details: "Log in, select 'Apply for Fresh Passport', fill in all details, and select 'Submit'." },
      { stepNumber: 3, title: "Schedule Appointment & Pay", details: "Click 'Pay and Schedule Appointment', choose a convenient Passport Seva Kendra (PSK) slot, and make the payment online." },
      { stepNumber: 4, title: "Visit Passport Seva Kendra", details: "Visit the selected PSK on your appointment date with all original documents, undergo biometric enrollment, and complete police verification afterwards." }
    ],
    hi: [
      { stepNumber: 1, title: "पासपोर्ट सेवा पोर्टल पर पंजीकरण करें", details: "passportindia.gov.in पर जाएं और निकटतम पासपोर्ट कार्यालय के अंतर्गत एक नया खाता पंजीकृत करें।" },
      { stepNumber: 2, title: "ऑनलाइन आवेदन पत्र भरें", details: "लॉग इन करें, 'नए पासपोर्ट के लिए आवेदन करें' चुनें, सभी विवरण भरें और 'जमा करें' चुनें।" },
      { stepNumber: 3, title: "अपॉइंटमेंट शेड्यूल करें और भुगतान करें", details: "'भुगतान करें और अपॉइंटमेंट शेड्यूल करें' पर क्लिक करें, एक सुविधाजनक पासपोर्ट सेवा केंद्र (PSK) स्लॉट चुनें और ऑनलाइन भुगतान करें।" },
      { stepNumber: 4, title: "पासपोर्ट सेवा केंद्र पर जाएं", details: "अपने अपॉइंटमेंट की तारीख पर सभी मूल दस्तावेजों के साथ चयनित PSK पर जाएं, बायोमेट्रिक नामांकन कराएं और उसके बाद पुलिस सत्यापन पूरा करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਪਾਸਪੋਰਟ ਸੇਵਾ ਪੋਰਟਲ 'ਤੇ ਰਜਿਸਟਰ ਕਰੋ", details: "passportindia.gov.in 'ਤੇ ਜਾਓ ਅਤੇ ਨਜ਼ਦੀਕੀ ਪਾਸਪੋਰਟ ਦਫ਼ਤਰ ਦੇ ਅਧੀਨ ਇੱਕ ਨਵਾਂ ਖਾਤਾ ਰਜਿਸਟਰ ਕਰੋ।" },
      { stepNumber: 2, title: "ਆਨਲਾਈਨ ਐਪਲੀਕੇਸ਼ਨ ਭਰੋ", details: "ਲੌਗ ਇਨ ਕਰੋ, 'Apply for Fresh Passport' ਦੀ ਚੋਣ ਕਰੋ, ਸਾਰੇ ਵੇਰਵੇ ਭਰੋ ਅਤੇ 'Submit' 'ਤੇ ਕਲਿੱਕ ਕਰੋ।" },
      { stepNumber: 3, title: "ਸਲਾਟ ਬੁੱਕ ਕਰੋ ਅਤੇ ਭੁਗਤਾਨ ਕਰੋ", details: "'Pay and Schedule Appointment' 'ਤੇ ਕਲਿੱਕ ਕਰੋ, ਆਪਣੀ ਪਸੰਦ ਦਾ Passport Seva Kendra (PSK) ਸਲਾਟ ਚੁਣੋ ਅਤੇ ਆਨਲਾਈਨ ਭੁਗਤਾਨ ਕਰੋ।" },
      { stepNumber: 4, title: "ਪਾਸਪੋਰਟ ਸੇਵਾ ਕੇਂਦਰ 'ਤੇ ਜਾਓ", details: "ਆਪਣੀ ਅਪਾਇੰਟਮੈਂਟ ਦੀ ਮਿਤੀ 'ਤੇ ਸਾਰੇ ਅਸਲ ਦਸਤਾਵੇਜ਼ਾਂ ਨਾਲ ਚੁਣੇ ਗਏ PSK 'ਤੇ ਜਾਓ, ਬਾਇਓਮੈਟ੍ਰਿਕ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾਓ ਅਤੇ ਇਸ ਤੋਂ ਬਾਅਦ ਪੁਲਿਸ ਵੈਰੀਫਿਕੇਸ਼ਨ ਪੂਰੀ ਕਰੋ।" }
    ]
  },
  "ayushman-bharat": {
    en: [
      { stepNumber: 1, title: "Verify PM-JAY Eligibility", details: "Visit beneficiary.nha.gov.in and log in with your mobile number to search your name in the SECC-2011 beneficiary list." },
      { stepNumber: 2, title: "Generate Ayushman Card", details: "Complete e-KYC using Aadhaar face auth or OTP, and download your Ayushman Card containing your unique 14-digit PM-JAY ID." },
      { stepNumber: 3, title: "Visit Empaneled Hospital", details: "Present your Ayushman Card at any empaneled government or private hospital during admission." },
      { stepNumber: 4, title: "Avail Cashless Treatment", details: "Contact the 'Ayushman Mitra' desk at the hospital to receive cashless treatment for up to ₹5 Lakh annually per family." }
    ],
    hi: [
      { stepNumber: 1, title: "PM-JAY पात्रता सत्यापित करें", details: "beneficiary.nha.gov.in पर जाएं और SECC-2011 लाभार्थी सूची में अपना नाम खोजने के लिए अपने मोबाइल नंबर से लॉग इन करें।" },
      { stepNumber: 2, title: "आयुष्मान कार्ड बनाएं", details: "आधार फेस ऑथ या ओटीपी का उपयोग करके ई-केवाईसी पूरा करें, और अपनी विशिष्ट 14-अंकीय PM-JAY आईडी वाला आयुष्मान कार्ड डाउनलोड करें।" },
      { stepNumber: 3, title: "सूचीबद्ध अस्पताल में जाएं", details: "भर्ती के समय किसी भी सूचीबद्ध सरकारी या निजी अस्पताल में अपना आयुष्मान कार्ड प्रस्तुत करें।" },
      { stepNumber: 4, title: "कैशलेस उपचार का लाभ उठाएं", details: "प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस उपचार प्राप्त करने के लिए अस्पताल में 'आयुष्मान मित्र' डेस्क से संपर्क करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "PM-JAY ਯੋਗਤਾ ਚੈੱਕ ਕਰੋ", details: "beneficiary.nha.gov.in 'ਤੇ ਜਾਓ ਅਤੇ SECC-2011 ਲਾਭਪਾਤਰੀ ਸੂਚੀ ਵਿੱਚ ਆਪਣਾ ਨਾਮ ਲੱਭਣ ਲਈ ਮੋਬਾਈਲ ਨੰਬਰ ਨਾਲ ਲੌਗਇਨ ਕਰੋ।" },
      { stepNumber: 2, title: "ਆਯੁਸ਼ਮਾਨ ਕਾਰਡ ਡਾਊਨਲੋਡ ਕਰੋ", details: "ਆਧਾਰ ਫੇਸ ਜਾਂ OTP ਦੀ ਵਰਤੋਂ ਕਰਕੇ e-KYC ਪੂਰਾ ਕਰੋ, ਅਤੇ ਆਪਣੀ ਵਿਲੱਖਣ 14-ਅੰਕੀ PM-JAY ID ਵਾਲਾ ਆਯੁਸ਼ਮਾਨ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ।" },
      { stepNumber: 3, title: "ਸੂਚੀਬੱਧ ਹਸਪਤਾਲ ਵਿੱਚ ਜਾਓ", details: "ਦਾਖਲੇ ਸਮੇਂ ਕਿਸੇ ਵੀ ਸਰਕਾਰੀ ਜਾਂ ਨਿੱਜੀ ਸੂਚੀਬੱਧ ਹਸਪਤਾਲ ਵਿੱਚ ਆਪਣਾ ਆਯੁਸ਼ਮਾਨ ਕਾਰਡ ਪੇਸ਼ ਕਰੋ।" },
      { stepNumber: 4, title: "ਮੁਫਤ ਇਲਾਜ ਦਾ ਲਾਭ ਲਓ", details: "ਪ੍ਰਤੀ ਪਰਿਵਾਰ ਸਾਲਾਨਾ ₹5 ਲੱਖ ਤੱਕ ਦਾ ਕੈਸ਼ਲੈੱਸ ਇਲਾਜ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਹਸਪਤਾਲ ਵਿੱਚ 'Ayushman Mitra' ਡੈਸਕ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।" }
    ]
  },
  "pm-kisan": {
    en: [
      { stepNumber: 1, title: "Visit PM Kisan Portal", details: "Open pmkisan.gov.in and click on 'New Farmer Registration' on the homepage." },
      { stepNumber: 2, title: "Fill Registration Form", details: "Enter your Aadhaar number, state, and mobile number. Fill in your personal information and bank details." },
      { stepNumber: 3, title: "Submit Land & Property Details", details: "Input details of your cultivable land holding, including survey/khasra numbers, and upload supporting land records." },
      { stepNumber: 4, title: "Direct Benefit Transfer", details: "Once verified by state authorities, receive ₹6,000 annually in three equal installments of ₹2,000 directly into your bank account." }
    ],
    hi: [
      { stepNumber: 1, title: "पीएम किसान पोर्टल पर जाएं", details: "pmkisan.gov.in खोलें और होमपेज पर 'न्यू फार्मर रजिस्ट्रेशन' पर क्लिक करें।" },
      { stepNumber: 2, title: "पंजीकरण फॉर्म भरें", details: "अपना आधार नंबर, राज्य और मोबाइल नंबर दर्ज करें। अपनी व्यक्तिगत जानकारी और बैंक विवरण भरें।" },
      { stepNumber: 3, title: "भूमि विवरण जमा करें", details: "अपनी कृषि योग्य भूमि का विवरण दर्ज करें, जिसमें सर्वेक्षण/खसरा संख्या शामिल है, और संबंधित भूमि रिकॉर्ड अपलोड करें।" },
      { stepNumber: 4, title: "सीधा लाभ हस्तांतरण", details: "राज्य अधिकारियों द्वारा सत्यापित होने के बाद, सीधे अपने बैंक खाते में ₹2,000 की तीन समान किश्तों में सालाना ₹6,000 प्राप्त करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਪੀਐਮ ਕਿਸਾਨ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", details: "pmkisan.gov.in ਖੋਲ੍ਹੋ ਅਤੇ ਹੋਮਪੇਜ 'ਤੇ 'New Farmer Registration' 'ਤੇ ਕਲਿੱਕ ਕਰੋ।" },
      { stepNumber: 2, title: "ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਫਾਰਮ ਭਰੋ", details: "ਆਪਣਾ ਆਧਾਰ ਨੰਬਰ, ਰਾਜ ਅਤੇ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ। ਆਪਣੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਅਤੇ ਬੈਂਕ ਦੇ ਵੇਰਵੇ ਭਰੋ।" },
      { stepNumber: 3, title: "ਜ਼ਮੀਨ ਦੇ ਵੇਰਵੇ ਜਮ੍ਹਾਂ ਕਰੋ", details: "ਆਪਣੀ ਵਾਹੀਯੋਗ ਜ਼ਮੀਨ ਦੇ ਵੇਰਵੇ ਦਰਜ ਕਰੋ, ਜਿਸ ਵਿੱਚ ਸਰਵੇਖਣ/ਖਸਰਾ ਨੰਬਰ ਸ਼ਾਮਲ ਹਨ, ਅਤੇ ਜ਼ਮੀਨੀ ਰਿਕਾਰਡ ਅਪਲੋਡ ਕਰੋ।" },
      { stepNumber: 4, title: "ਸਿੱਧਾ ਲਾਭ ਟ੍ਰਾਂਸਫਰ", details: "ਰਾਜ ਦੇ ਅਧਿਕਾਰੀਆਂ ਦੁਆਰਾ ਵੈਰੀਫਾਈ ਹੋਣ ਤੋਂ ਬਾਅਦ, ₹2,000 ਦੀਆਂ ਤਿੰਨ ਬਰਾਬਰ ਕਿਸ਼ਤਾਂ ਵਿੱਚ ਸਾਲਾਨਾ ₹6,000 ਸਿੱਧੇ ਆਪਣੇ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਪ੍ਰਾਪਤ ਕਰੋ।" }
    ]
  },
  "e-shram": {
    en: [
      { stepNumber: 1, title: "Access e-Shram Portal", details: "Visit register.eshram.gov.in on any internet-enabled device." },
      { stepNumber: 2, title: "Aadhaar Registration", details: "Enter your Aadhaar-linked mobile number and Captcha to trigger an OTP verification." },
      { stepNumber: 3, title: "Provide Profile Details", details: "Fill in educational qualifications, bank account details, occupation details, and address records." },
      { stepNumber: 4, title: "Download UAN Card", details: "Preview and submit your application to instantly download your e-Shram Universal Account Number (UAN) card." }
    ],
    hi: [
      { stepNumber: 1, title: "ई-श्रम पोर्टल पर जाएं", details: "किसी भी इंटरनेट-सक्षम डिवाइस पर register.eshram.gov.in पर जाएं।" },
      { stepNumber: 2, title: "आधार पंजीकरण", details: "ओटीपी सत्यापन शुरू करने के लिए अपना आधार-लिंक्ड मोबाइल नंबर और कैप्चा दर्ज करें।" },
      { stepNumber: 3, title: "प्रोफ़ाइल विवरण प्रदान करें", details: "शैक्षणिक योग्यता, बैंक खाता विवरण, व्यवसाय विवरण और पते का रिकॉर्ड भरें।" },
      { stepNumber: 4, title: "UAN कार्ड डाउनलोड करें", details: "अपने ई-श्रम यूनिवर्सल अकाउंट नंबर (UAN) कार्ड को तुरंत डाउनलोड करने के लिए अपने आवेदन का पूर्वावलोकन करें और जमा करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਈ-ਸ਼੍ਰਮ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", details: "ਕਿਸੇ ਵੀ ਇੰਟਰਨੈਟ-ਸਮਰੱਥ ਡਿਵਾਈਸ 'ਤੇ register.eshram.gov.in 'ਤੇ ਜਾਓ।" },
      { stepNumber: 2, title: "ਆਧਾਰ ਰਜਿਸਟ੍ਰੇਸ਼ਨ", details: "OTP ਵੈਰੀਫਿਕੇਸ਼ਨ ਲਈ ਆਪਣਾ ਆਧਾਰ-ਲਿੰਕਡ ਮੋਬਾਈਲ ਨੰਬਰ ਅਤੇ ਕੈਪਚਾ ਦਰਜ ਕਰੋ।" },
      { stepNumber: 3, title: "ਪ੍ਰੋਫਾਈਲ ਵੇਰਵੇ ਦਰਜ ਕਰੋ", details: "ਵਿੱਦਿਅਕ ਯੋਗਤਾ, ਬੈਂਕ ਖਾਤੇ ਦੇ ਵੇਰਵੇ, ਕੰਮ ਦੇ ਵੇਰਵੇ ਅਤੇ ਪਤੇ ਦਾ ਰਿਕਾਰਡ ਭਰੋ।" },
      { stepNumber: 4, title: "UAN ਕਾਰਡ ਡਾਊਨਲੋਡ ਕਰੋ", details: "ਆਪਣੇ ਈ-ਸ਼੍ਰਮ ਯੂਨੀਵਰਸਲ ਅਕਾਊਂਟ ਨੰਬਰ (UAN) ਕਾਰਡ ਨੂੰ ਤੁਰੰਤ ਡਾਊਨਲੋਡ ਕਰਨ ਲਈ ਆਪਣੀ ਐਪਲੀਕੇਸ਼ਨ ਜਮ੍ਹਾਂ ਕਰੋ।" }
    ]
  },
  "digilocker": {
    en: [
      { stepNumber: 1, title: "Create an Account", details: "Visit digilocker.gov.in or download the mobile app, click 'Sign Up' and enter your details." },
      { stepNumber: 2, title: "Verify with Aadhaar", details: "Provide your Aadhaar number and perform OTP verification to link your secure identity." },
      { stepNumber: 3, title: "Search and Fetch Documents", details: "Search for issuing authorities (e.g., CBSE, RTO, UIDAI) and fetch your certificates, Marksheets, or Driving License digitally." },
      { stepNumber: 4, title: "Share and Verify", details: "Present legally valid digital documents inside the app for verification during travel, boarding, or employment." }
    ],
    hi: [
      { stepNumber: 1, title: "एक खाता बनाएं", details: "digilocker.gov.in पर जाएं या मोबाइल ऐप डाउनलोड करें, 'साइन अप' पर क्लिक करें और अपना विवरण दर्ज करें।" },
      { stepNumber: 2, title: "आधार से सत्यापित करें", details: "अपनी सुरक्षित पहचान को जोड़ने के लिए अपना आधार नंबर प्रदान करें और ओटीपी सत्यापन करें।" },
      { stepNumber: 3, title: "दस्तावेज़ खोजें और प्राप्त करें", details: "दस्तावेज़ जारी करने वाले प्राधिकरणों (जैसे, सीबीएसई, आरटीओ, यूआईडीएआई) को खोजें और अपने प्रमाण पत्र, मार्कशीट या ड्राइविंग लाइसेंस डिजिटल रूप से प्राप्त करें।" },
      { stepNumber: 4, title: "साझा और सत्यापित करें", details: "यात्रा, बोर्डिंग या रोजगार के दौरान सत्यापन के लिए ऐप के भीतर कानूनी रूप से मान्य डिजिटल दस्तावेज प्रस्तुत करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਖਾਤਾ ਬਣਾਓ", details: "digilocker.gov.in 'ਤੇ ਜਾਓ ਜਾਂ ਮੋਬਾਈਲ ਐਪ ਡਾਊਨਲੋਡ ਕਰੋ, 'Sign Up' 'ਤੇ ਕਲਿੱਕ ਕਰੋ ਅਤੇ ਆਪਣੇ ਵੇਰਵੇ ਦਰਜ ਕਰੋ।" },
      { stepNumber: 2, title: "ਆਧਾਰ ਨਾਲ ਵੈਰੀਫਾਈ ਕਰੋ", details: "ਆਪਣਾ ਆਧਾਰ ਨੰਬਰ ਦਰਜ ਕਰੋ ਅਤੇ ਆਪਣੀ ਸੁਰੱਖਿਅਤ ਪਛਾਣ ਨੂੰ ਲਿੰਕ ਕਰਨ ਲਈ OTP ਵੈਰੀਫਿਕੇਸ਼ਨ ਕਰੋ।" },
      { stepNumber: 3, title: "ਦਸਤਾਵੇਜ਼ ਲੱਭੋ ਅਤੇ ਪ੍ਰਾਪਤ ਕਰੋ", details: "ਜਾਰੀਕਰਤਾ ਅਥਾਰਟੀਆਂ (ਜਿਵੇਂ ਕਿ CBSE, RTO, UIDAI) ਨੂੰ ਖੋਜੋ ਅਤੇ ਆਪਣੇ ਸਰਟੀਫਿਕੇਟ, ਮਾਰਕਸ਼ੀਟਾਂ ਜਾਂ ਡ੍ਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸ ਪ੍ਰਾਪਤ ਕਰੋ।" },
      { stepNumber: 4, title: "ਸਾਂਝਾ ਅਤੇ ਵੈਰੀਫਾਈ ਕਰੋ", details: "ਯਾਤਰਾ, ਬੋਰਡਿੰਗ ਜਾਂ ਨੌਕਰੀ ਦੌਰਾਨ ਵੈਰੀਫਿਕੇਸ਼ਨ ਲਈ ਐਪ ਦੇ ਅੰਦਰ ਕਾਨੂੰਨੀ ਤੌਰ 'ਤੇ ਵੈਧ ਡਿਜੀਟਲ ਦਸਤਾਵੇਜ਼ ਪੇਸ਼ ਕਰੋ।" }
    ]
  },
  "sukanya-samriddhi": {
    en: [
      { stepNumber: 1, title: "Visit Post Office/Bank", details: "Visit your nearest Post Office branch or any authorized public/private sector bank." },
      { stepNumber: 2, title: "Fill SSY Form", details: "Obtain and fill the Sukanya Samriddhi Yojana (SSY) account opening form with the girl child's details." },
      { stepNumber: 3, title: "Submit Birth Certificate", details: "Provide the girl child's primary Birth Certificate alongside the parents' identity and address proofs." },
      { stepNumber: 4, title: "Deposit Initial Amount", details: "Open the account with a minimum cash or cheque deposit of ₹250 (up to ₹1.5 Lakh per financial year)." }
    ],
    hi: [
      { stepNumber: 1, title: "डाकघर/बैंक जाएं", details: "अपने नजदीकी डाकघर शाखा या किसी भी अधिकृत सार्वजनिक/निजी क्षेत्र के बैंक में जाएं।" },
      { stepNumber: 2, title: "SSY फॉर्म भरें", details: "सुकन्या समृद्धि योजना (SSY) खाता खोलने का फॉर्म प्राप्त करें और उसमें बालिका के विवरण के साथ भरें।" },
      { stepNumber: 3, title: "जन्म प्रमाण पत्र जमा करें", details: "माता-पिता के पहचान और पते के प्रमाण के साथ बालिका का मूल जन्म प्रमाण पत्र प्रदान करें।" },
      { stepNumber: 4, title: "प्रारंभिक राशि जमा करें", details: "न्यूनतम ₹250 (प्रति वित्तीय वर्ष ₹1.5 लाख तक) के नकद या चेक जमा के साथ खाता खोलें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਡਾਕਘਰ/ਬੈਂਕ ਜਾਓ", details: "ਆਪਣੀ ਨਜ਼ਦੀਕੀ ਡਾਕਘਰ ਸ਼ਾਖਾ ਜਾਂ ਕਿਸੇ ਅਧਿਕਾਰਤ ਸਰਕਾਰੀ/ਪ੍ਰਾਈਵੇਟ ਬੈਂਕ ਵਿੱਚ ਜਾਓ।" },
      { stepNumber: 2, title: "SSY ਫਾਰਮ ਭਰੋ", details: "ਸੁਕੰਨਿਆ ਸਮ੍ਰਿਧੀ ਯੋਜਨਾ (SSY) ਖਾਤਾ ਖੋਲ੍ਹਣ ਦਾ ਫਾਰਮ ਪ੍ਰਾਪਤ ਕਰੋ ਅਤੇ ਲੜਕੀ ਦੇ ਵੇਰਵਿਆਂ ਨਾਲ ਭਰੋ।" },
      { stepNumber: 3, title: "ਜਨਮ ਸਰਟੀਫਿਕੇਟ ਜਮ੍ਹਾਂ ਕਰੋ", details: "ਮਾਤਾ-ਪਿਤਾ ਦੀ ਪਛਾਣ ਅਤੇ ਪਤੇ ਦੇ ਸਬੂਤ ਦੇ ਨਾਲ ਲੜਕੀ ਦਾ ਜਨਮ ਸਰਟੀਫਿਕੇਟ ਪੇਸ਼ ਕਰੋ।" },
      { stepNumber: 4, title: "ਸ਼ੁਰੂਆਤੀ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰੋ", details: "ਘੱਟੋ-ਘੱਟ ₹250 (ਪ੍ਰਤੀ ਵਿੱਤੀ ਸਾਲ ₹1.5 ਲੱਖ ਤੱਕ) ਨਕਦ ਜਾਂ ਚੈੱਕ ਜਮ੍ਹਾਂ ਕਰਵਾ ਕੇ ਖਾਤਾ ਖੋਲ੍ਹੋ।" }
    ]
  },
  "atal-pension": {
    en: [
      { stepNumber: 1, title: "Visit Bank/Post Office", details: "Visit the bank branch where you maintain your savings account." },
      { stepNumber: 2, title: "Fill APY Form", details: "Fill the Atal Pension Yojana (APY) application form with your mobile number and Aadhaar details." },
      { stepNumber: 3, title: "Select Contribution and Pension Slab", details: "Choose a guaranteed pension amount of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 per month starting from age 60." },
      { stepNumber: 4, title: "Auto-Debit Setup", details: "Authorize the bank to auto-debit the monthly/quarterly contribution amount from your savings account." }
    ],
    hi: [
      { stepNumber: 1, title: "बैंक/डाकघर जाएं", details: "उस बैंक शाखा में जाएं जहां आप अपना बचत खाता बनाए रखते हैं।" },
      { stepNumber: 2, title: "APY फॉर्म भरें", details: "अपने मोबाइल नंबर और आधार विवरण के साथ अटल पेंशन योजना (APY) आवेदन पत्र भरें।" },
      { stepNumber: 3, title: "योगदान और पेंशन स्लैब चुनें", details: "60 वर्ष की आयु से शुरू होने वाले प्रति माह ₹1,000, ₹2,000, ₹3,000, ₹4,000, या ₹5,000 की गारंटीकृत पेंशन राशि चुनें।" },
      { stepNumber: 4, title: "ऑटो-डेबिट सेटअप", details: "बैंक को आपके बचत खाते से मासिक/तिमाही योगदान राशि को ऑटो-डेबिट करने के लिए अधिकृत करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਬੈਂਕ/ਡਾਕਘਰ ਜਾਓ", details: "ਉਸ ਬੈਂਕ ਸ਼ਾਖਾ ਵਿੱਚ ਜਾਓ ਜਿੱਥੇ ਤੁਹਾਡਾ ਬੱਚਤ ਖਾਤਾ ਚੱਲ ਰਿਹਾ ਹੈ।" },
      { stepNumber: 2, title: "APY ਫਾਰਮ ਭਰੋ", details: "ਆਪਣੇ ਮੋਬਾਈਲ ਨੰਬਰ ਅਤੇ ਆਧਾਰ ਦੇ ਵੇਰਵਿਆਂ ਨਾਲ ਅਟਲ ਪੈਨਸ਼ਨ ਯੋਜਨਾ (APY) ਐਪਲੀਕੇਸ਼ਨ ਫਾਰਮ ਭਰੋ।" },
      { stepNumber: 3, title: "ਪੈਨਸ਼ਨ ਅਤੇ ਯੋਗਦਾਨ ਸਲੈਬ ਚੁਣੋ", details: "60 ਸਾਲ ਦੀ ਉਮਰ ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲੀ ₹1,000, ₹2,000, ₹3,000, ₹4,000, ਜਾਂ ₹5,000 ਪ੍ਰਤੀ ਮਹੀਨਾ ਦੀ ਗਾਰੰਟੀਸ਼ੁਦਾ ਪੈਨਸ਼ਨ ਚੁਣੋ।" },
      { stepNumber: 4, title: "ਆਟੋ-ਡੇਬਿਟ ਸੈੱਟਅੱਪ", details: "ਬੈਂਕ ਨੂੰ ਤੁਹਾਡੇ ਬੱਚਤ ਖਾਤੇ ਵਿੱਚੋਂ ਮਾਸਿਕ/ਤਿਮਾਹੀ ਯੋਗਦਾਨ ਦੀ ਰਕਮ ਆਟੋ-ਡੇਬਿਟ ਕਰਨ ਦਾ ਅਧਿਕਾਰ ਦਿਓ।" }
    ]
  },
  "mudra-loan": {
    en: [
      { stepNumber: 1, title: "Prepare Business Plan", details: "Draft a clear, detailed business project proposal outlining your operational model and capital needs." },
      { stepNumber: 2, title: "Identify Loan Category", details: "Determine which category fits: Shishu (up to ₹50,000), Kishore (₹50k to ₹5 Lakh), or Tarun (₹5 Lakh to ₹10 Lakh)." },
      { stepNumber: 3, title: "Visit Bank Branch", details: "Visit any commercial bank, regional rural bank, or cooperative bank to submit the PMMY application form." },
      { stepNumber: 4, title: "Loan Sanction & Disbursement", details: "Upon satisfactory verification of credit and business viability, the bank approves and disburses the credit." }
    ],
    hi: [
      { stepNumber: 1, title: "बिजनेस प्लान तैयार करें", details: "अपने परिचालन मॉडल और पूंजी आवश्यकताओं को रेखांकित करते हुए एक स्पष्ट, विस्तृत व्यावसायिक परियोजना प्रस्ताव तैयार करें।" },
      { stepNumber: 2, title: "ऋण श्रेणी की पहचान करें", details: "निर्धारित करें कि कौन सी श्रेणी फिट बैठती है: शिशु (₹50,000 तक), किशोर (₹50 हजार से ₹5 लाख), या तरुण (₹5 लाख से ₹10 लाख)।" },
      { stepNumber: 3, title: "बैंक शाखा में जाएं", details: "PMMY आवेदन पत्र जमा करने के लिए किसी भी वाणिज्यिक बैंक, क्षेत्रीय ग्रामीण बैंक या सहकारी बैंक में जाएं।" },
      { stepNumber: 4, title: "ऋण स्वीकृति और संवितरण", details: "क्रेडिट और व्यावसायिक व्यवहार्यता के संतोषजनक सत्यापन के बाद, बैंक ऋण को मंजूरी और वितरित करता है।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਬਿਜ਼ਨਸ ਪਲਾਨ ਤਿਆਰ ਕਰੋ", details: "ਆਪਣੇ ਕੰਮਕਾਜੀ ਮਾਡਲ ਅਤੇ ਪੂੰਜੀ ਦੀਆਂ ਲੋੜਾਂ ਨੂੰ ਦਰਸਾਉਂਦਾ ਇੱਕ ਸਪਸ਼ਟ, ਵਿਸਤ੍ਰਿਤ ਬਿਜ਼ਨਸ ਪ੍ਰੋਜੈਕਟ ਪ੍ਰਸਤਾਵ ਤਿਆਰ ਕਰੋ।" },
      { stepNumber: 2, title: "ਲੋਨ ਸ਼੍ਰੇਣੀ ਚੁਣੋ", details: "ਨਿਰਧਾਰਤ ਕਰੋ ਕਿ ਕਿਹੜੀ ਸ਼੍ਰੇਣੀ ਢੁਕਵੀਂ ਹੈ: ਸ਼ਿਸ਼ੂ (₹50,000 ਤੱਕ), ਕਿਸ਼ੋਰ (₹50,000 ਤੋਂ ₹5 ਲੱਖ), ਜਾਂ ਤਰੁਣ (₹5 ਲੱਖ ਤੋਂ ₹10 ਲੱਖ)।" },
      { stepNumber: 3, title: "ਬੈਂਕ ਸ਼ਾਖਾ ਵਿੱਚ ਜਾਓ", details: "PMMY ਐਪਲੀਕੇਸ਼ਨ ਫਾਰਮ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਲਈ ਕਿਸੇ ਵੀ ਵਪਾਰਕ ਬੈਂਕ, ਖੇਤਰੀ ਦਿਹਾਤੀ ਬੈਂਕ, ਜਾਂ ਸਹਿਕਾਰੀ ਬੈਂਕ ਵਿੱਚ ਜਾਓ।" },
      { stepNumber: 4, title: "ਲੋਨ ਮਨਜ਼ੂਰੀ ਅਤੇ ਵੰਡ", details: "ਕ੍ਰੈਡਿਟ ਅਤੇ ਬਿਜ਼ਨਸ ਦੀ ਯੋਗਤਾ ਦੀ ਤਸੱਲੀਬਖਸ਼ ਵੈਰੀਫਿਕੇਸ਼ਨ ਤੋਂ ਬਾਅਦ, ਬੈਂਕ ਲੋਨ ਮਨਜ਼ੂਰ ਕਰਕੇ ਜਾਰੀ ਕਰਦਾ ਹੈ।" }
    ]
  },
  "pm-awas-yojana": {
    en: [
      { stepNumber: 1, title: "Visit PMAY Portal", details: "Open the official portal pmaymis.gov.in and verify eligibility benchmarks." },
      { stepNumber: 2, title: "Apply Online", details: "Click 'Citizen Assessment', select your category (e.g., Slum Dwellers or Benefit under 3 Components) and enter Aadhaar details." },
      { stepNumber: 3, title: "Fill Details & Submit", details: "Provide exhaustive income, bank account, and demographic information before submitting." },
      { stepNumber: 4, title: "Verify Assessment Status", details: "Track your unique assessment application ID online to receive direct home loan interest subsidies." }
    ],
    hi: [
      { stepNumber: 1, title: "PMAY पोर्टल पर जाएं", details: "आधिकारिक पोर्टल pmaymis.gov.in खोलें और पात्रता मानदंडों को सत्यापित करें।" },
      { stepNumber: 2, title: "ऑनलाइन आवेदन करें", details: "'सिटिजन असेसमेंट' पर क्लिक करें, अपनी श्रेणी चुनें (जैसे, झुग्गी-झोपड़ी में रहने वाले) और आधार विवरण दर्ज करें।" },
      { stepNumber: 3, title: "विवरण भरें और सबमिट करें", details: "सबमिट करने से पहले विस्तृत आय, बैंक खाता और जनसांख्यिकीय जानकारी प्रदान करें।" },
      { stepNumber: 4, title: "मूल्यांकन स्थिति सत्यापित करें", details: "सीधे गृह ऋण ब्याज सब्सिडी प्राप्त करने के लिए अपनी विशिष्ट मूल्यांकन आवेदन आईडी को ऑनलाइन ट्रैक करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "PMAY ਪੋਰਟਲ 'ਤੇ ਜਾਓ", details: "ਅਧਿਕਾਰਤ ਪੋਰਟਲ pmaymis.gov.in ਖੋਲ੍ਹੋ ਅਤੇ ਆਪਣੀ ਯੋਗਤਾ ਦੇ ਮਾਪਦੰਡਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।" },
      { stepNumber: 2, title: "ਆਨਲਾਈਨ ਅਪਲਾਈ ਕਰੋ", details: "'Citizen Assessment' 'ਤੇ ਕਲਿੱਕ ਕਰੋ, ਆਪਣੀ ਸ਼੍ਰੇਣੀ ਚੁਣੋ ਅਤੇ ਆਪਣੇ ਆਧਾਰ ਦੇ ਵੇਰਵੇ ਦਰਜ ਕਰੋ।" },
      { stepNumber: 3, title: "ਵੇਰਵੇ ਭਰੋ ਅਤੇ ਜਮ੍ਹਾਂ ਕਰੋ", details: "ਜਮ੍ਹਾਂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਆਮਦਨ, ਬੈਂਕ ਖਾਤਾ, ਅਤੇ ਜਨਸੰਖਿਆ ਸੰਬੰਧੀ ਪੂਰੀ ਜਾਣਕਾਰੀ ਪ੍ਰਦਾਨ ਕਰੋ।" },
      { stepNumber: 4, title: "ਸਥਿਤੀ ਚੈੱਕ ਕਰੋ", details: "ਸਿੱਧੀ ਹੋਮ ਲੋਨ ਵਿਆਜ ਸਬਸਿਡੀ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੀ ਵਿਲੱਖਣ ਅਸੈਸਮੈਂਟ ਐਪਲੀਕੇਸ਼ਨ ID ਨੂੰ ਆਨਲਾਈਨ ਟਰੈਕ ਕਰੋ।" }
    ]
  },
  "birth-certificate": {
    en: [
      { stepNumber: 1, title: "Access Civil Registration System", details: "Visit crsorgi.gov.in or your state's online municipal service portal." },
      { stepNumber: 2, title: "Provide Discharge Summary", details: "Submit hospital-certified birth record details within 21 days of birth." },
      { stepNumber: 3, title: "Pay Municipal Fee", details: "Pay the nominal administrative fee (free within 21 days, small late fee applies thereafter)." },
      { stepNumber: 4, title: "Download Certificate", details: "After registrar approval, download the digitally signed, QR-coded Birth Certificate." }
    ],
    hi: [
      { stepNumber: 1, title: "नागरिक पंजीकरण प्रणाली पर जाएं", details: "crsorgi.gov.in या अपने राज्य के ऑनलाइन नगर निगम सेवा पोर्टल पर जाएं।" },
      { stepNumber: 2, title: "डिस्चार्ज सारांश प्रदान करें", details: "जन्म के 21 दिनों के भीतर अस्पताल द्वारा प्रमाणित जन्म रिकॉर्ड विवरण जमा करें।" },
      { stepNumber: 3, title: "नगर निगम शुल्क का भुगतान करें", details: "नाममात्र प्रशासनिक शुल्क का भुगतान करें (21 दिनों के भीतर मुफ्त, उसके बाद छोटा विलंब शुल्क लागू होता है)।" },
      { stepNumber: 4, title: "प्रमाण पत्र डाउनलोड करें", details: "रजिस्ट्रार की स्वीकृति के बाद, डिजिटल रूप से हस्ताक्षरित, क्यूआर-कोडेड जन्म प्रमाण पत्र डाउनलोड करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਸਿਵਲ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸਿਸਟਮ 'ਤੇ ਜਾਓ", details: "crsorgi.gov.in ਜਾਂ ਆਪਣੇ ਰਾਜ ਦੇ ਆਨਲਾਈਨ ਮਿਊਂਸੀਪਲ ਸਰਵਿਸ ਪੋਰਟਲ 'ਤੇ ਜਾਓ।" },
      { stepNumber: 2, title: "ਡਿਸਚਾਰਜ ਸਮਰੀ ਪੇਸ਼ ਕਰੋ", details: "ਜਨਮ ਦੇ 21 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਹਸਪਤਾਲ ਦੁਆਰਾ ਪ੍ਰਮਾਣਿਤ ਜਨਮ ਰਿਕਾਰਡ ਦੇ ਵੇਰਵੇ ਜਮ੍ਹਾਂ ਕਰੋ।" },
      { stepNumber: 3, title: "ਮਿਊਂਸੀਪਲ ਫੀਸ ਅਦਾ ਕਰੋ", details: "ਨਾਮਮਾਤਰ ਪ੍ਰਸ਼ਾਸਕੀ ਫੀਸ ਅਦਾ ਕਰੋ (21 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਮੁਫਤ, ਇਸ ਤੋਂ ਬਾਅਦ ਮਾਮੂਲੀ ਲੇਟ ਫੀਸ ਲੱਗਦੀ ਹੈ)।" },
      { stepNumber: 4, title: "ਸਰਟੀਫਿਕੇਟ ਡਾਊਨਲੋਡ ਕਰੋ", details: "ਰਜਿਸਟਰਾਰ ਦੀ ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਾਅਦ, ਡਿਜੀਟਲ ਤੌਰ 'ਤੇ ਦਸਤਖਤ ਕੀਤੇ, QR-ਕੋਡ ਵਾਲਾ ਜਨਮ ਸਰਟੀਫਿਕੇਟ ਡਾਊਨਲੋਡ ਕਰੋ।" }
    ]
  },
  "marriage-certificate": {
    en: [
      { stepNumber: 1, title: "Fill Registration Form", details: "Apply online via state e-district portals or download Form A/B from the registrar's portal." },
      { stepNumber: 2, title: "Book Registrar Appointment", details: "Schedule a physical appointment with the sub-registrar holding jurisdiction over your address." },
      { stepNumber: 3, title: "Visit Sub-Registrar Office", details: "Appear in person with your spouse, gazetted witnesses, and primary wedding proofs (photos, invitation card)." },
      { stepNumber: 4, title: "Collect Certificate", details: "Sign the registry and collect the legally recognized, signed Marriage Certificate." }
    ],
    hi: [
      { stepNumber: 1, title: "पंजीकरण फॉर्म भरें", details: "राज्य ई-डिस्ट्रिक्ट पोर्टल के माध्यम से ऑनलाइन आवेदन करें या रजिस्ट्रार के पोर्टल से फॉर्म ए/बी डाउनलोड करें।" },
      { stepNumber: 2, title: "रजिस्ट्रार अपॉइंटमेंट बुक करें", details: "अपने पते पर अधिकार क्षेत्र रखने वाले उप-रजिस्ट्रार के साथ भौतिक अपॉइंटमेंट निर्धारित करें।" },
      { stepNumber: 3, title: "उप-रजिस्ट्रार कार्यालय जाएं", details: "अपने जीवनसाथी, राजपत्रित गवाहों और प्राथमिक शादी के प्रमाणों (फोटो, निमंत्रण पत्र) के साथ व्यक्तिगत रूप से उपस्थित हों।" },
      { stepNumber: 4, title: "प्रमाण पत्र प्राप्त करें", details: "रजिस्ट्री पर हस्ताक्षर करें और कानूनी रूप से मान्यता प्राप्त, हस्ताक्षरित विवाह प्रमाण पत्र प्राप्त करें।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਫਾਰਮ ਭਰੋ", details: "ਰਾਜ ਦੇ ਈ-ਡਿਸਟ੍ਰਿਕਟ ਪੋਰਟਲ ਰਾਹੀਂ ਆਨਲਾਈਨ ਅਪਲਾਈ ਕਰੋ ਜਾਂ ਰਜਿਸਟਰਾਰ ਦੇ ਪੋਰਟਲ ਤੋਂ ਫਾਰਮ A/B ਡਾਊਨਲੋਡ ਕਰੋ।" },
      { stepNumber: 2, title: "ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ", details: "ਆਪਣੇ ਪਤੇ ਦੇ ਅਧਿਕਾਰ ਖੇਤਰ ਵਾਲੇ ਸਬ-ਰਜਿਸਟਰਾਰ ਨਾਲ ਮੁਲਾਕਾਤ ਦਾ ਸਮਾਂ ਤੈਅ ਕਰੋ।" },
      { stepNumber: 3, title: "ਸਬ-ਰਜਿਸਟਰਾਰ ਦਫਤਰ ਜਾਓ", details: "ਆਪਣੇ ਜੀਵਨ ਸਾਥੀ, ਗਜ਼ਟਿਡ ਗਵਾਹਾਂ ਅਤੇ ਵਿਆਹ ਦੇ ਮੁੱਖ ਸਬੂਤਾਂ (ਫੋਟੋਆਂ, ਸੱਦਾ ਪੱਤਰ) ਨਾਲ ਨਿੱਜੀ ਤੌਰ 'ਤੇ ਪੇਸ਼ ਹੋਵੋ।" },
      { stepNumber: 4, title: "ਸਰਟੀਫਿਕੇਟ ਪ੍ਰਾਪਤ ਕਰੋ", details: "ਰਜਿਸਟਰੀ 'ਤੇ ਦਸਤਖਤ ਕਰੋ ਅਤੇ ਕਾਨੂੰਨੀ ਤੌਰ 'ਤੇ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਵਿਆਹ ਸਰਟੀਫਿਕੇਟ ਪ੍ਰਾਪਤ ਕਰੋ।" }
    ]
  },
  "caste-certificate": {
    en: [
      { stepNumber: 1, title: "Visit State ServicePlus/E-District Portal", details: "Go to your state's digital service delivery portal or ServicePlus." },
      { stepNumber: 2, title: "Submit Ancestral Lineage Proofs", details: "Fill the application form, providing your father's or blood relative's valid caste certificate." },
      { stepNumber: 3, title: "Tehsildar Ground Check", details: "The application is reviewed and forwarded to the local Tehsildar or Revenue Inspector for community verification." },
      { stepNumber: 4, title: "Obtain Digitally Signed Certificate", details: "Once verified, download your caste certificate online, useful for educational quotas and government recruitment." }
    ],
    hi: [
      { stepNumber: 1, title: "राज्य सर्विसप्लस/ई-डिस्ट्रिक्ट पोर्टल पर जाएं", details: "अपने राज्य के डिजिटल सेवा वितरण पोर्टल या सर्विसप्लस पर जाएं।" },
      { stepNumber: 2, title: "पैतृक वंशावली प्रमाण जमा करें", details: "आवेदन पत्र भरें, अपने पिता या रक्त संबंधी का वैध जाति प्रमाण पत्र प्रदान करें।" },
      { stepNumber: 3, title: "तहसीलदार ग्राउंड चेक", details: "आवेदन की समीक्षा की जाती है और सामुदायिक सत्यापन के लिए स्थानीय तहसीलदार या राजस्व निरीक्षक को भेज दिया जाता है।" },
      { stepNumber: 4, title: "डिजिटल रूप से हस्ताक्षरित प्रमाण पत्र प्राप्त करें", details: "सत्यापन के बाद, अपना जाति प्रमाण पत्र ऑनलाइन डाउनलोड करें, जो शैक्षिक कोटा और सरकारी भर्ती के लिए उपयोगी है।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਸਰਵਿਸਪਲੱਸ/ਈ-ਡਿਸਟ੍ਰਿਕਟ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", details: "ਆਪਣੇ ਰਾਜ ਦੇ ਡਿਜੀਟਲ ਸੇਵਾ ਪੋਰਟਲ ਜਾਂ ServicePlus 'ਤੇ ਜਾਓ।" },
      { stepNumber: 2, title: "ਪਿਤਾ ਪੁਰਖੀ ਜਾਤੀ ਦੇ ਸਬੂਤ ਪੇਸ਼ ਕਰੋ", details: "ਆਪਣੇ ਪਿਤਾ ਜਾਂ ਖੂਨੀ ਰਿਸ਼ਤੇਦਾਰ ਦਾ ਜਾਤੀ ਸਰਟੀਫਿਕੇਟ ਪ੍ਰਦਾਨ ਕਰਦਿਆਂ ਐਪਲੀਕੇਸ਼ਨ ਫਾਰਮ ਭਰੋ।" },
      { stepNumber: 3, title: "ਤਹਿਸੀਲਦਾਰ ਦੁਆਰਾ ਵੈਰੀਫਿਕੇਸ਼ਨ", details: "ਐਪਲੀਕੇਸ਼ਨ ਦੀ ਜਾਂਚ ਸਥਾਨਕ ਤਹਿਸੀਲਦਾਰ ਜਾਂ ਮਾਲ ਨਿਰੀਖਕ ਦੁਆਰਾ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।" },
      { stepNumber: 4, title: "ਸਰਟੀਫਿਕੇਟ ਡਾਊਨਲੋਡ ਕਰੋ", details: "ਵੈਰੀਫਾਈ ਹੋਣ ਤੋਂ ਬਾਅद, ਆਪਣਾ ਜਾਤੀ ਸਰਟੀਫਿਕੇਟ ਆਨਲਾਈਨ ਡਾਊਨਲੋਡ ਕਰੋ, ਜੋ ਸਿੱਖਿਆ ਅਤੇ ਸਰਕਾਰੀ ਨੌਕਰੀਆਂ ਲਈ ਲਾਹੇਵੰਦ ਹੈ।" }
    ]
  },
  "income-certificate": {
    en: [
      { stepNumber: 1, title: "Apply via E-District", details: "Log into your state's municipal e-District portal and select 'Income Certificate'." },
      { stepNumber: 2, title: "Upload Salary Slips/ITR Records", details: "Attach verified income sources, salary certificates, pension statements, or ITR returns." },
      { stepNumber: 3, title: "Undergo Revenue Verification", details: "The local Patwari or municipal officer conducts field verification to validate stated earnings." },
      { stepNumber: 4, title: "Collect Valid Certificate", details: "Download the official digitally certified Income Certificate, valid for one financial year." }
    ],
    hi: [
      { stepNumber: 1, title: "ई-डिस्ट्रिक्ट के माध्यम से आवेदन करें", details: "अपने राज्य के नगर निगम ई-डिस्ट्रिक्ट पोर्टल पर लॉग इन करें और 'आय प्रमाण पत्र' चुनें।" },
      { stepNumber: 2, title: "सैलरी स्लिप/ITR रिकॉर्ड अपलोड करें", details: "सत्यापित आय स्रोत, वेतन प्रमाण पत्र, पेंशन विवरण, या आईटीआर रिटर्न संलग्न करें।" },
      { stepNumber: 3, title: "राजस्व सत्यापन से गुजरें", details: "घोषित कमाई को सत्यापित करने के लिए स्थानीय पटवारी या नगर निगम अधिकारी क्षेत्र सत्यापन करते हैं।" },
      { stepNumber: 4, title: "वैध प्रमाण पत्र प्राप्त करें", details: "आधिकारिक डिजिटल प्रमाणित आय प्रमाण पत्र डाउनलोड करें, जो एक वित्तीय वर्ष के लिए वैध है।" }
    ],
    pa: [
      { stepNumber: 1, title: "E-District ਰਾਹੀਂ ਅਪਲਾਈ ਕਰੋ", details: "ਆਪਣੇ ਰਾਜ ਦੇ ਈ-ਡਿਸਟ੍ਰਿਕਟ ਪੋਰਟਲ 'ਤੇ ਲੌਗਇਨ ਕਰੋ ਅਤੇ 'Income Certificate' ਚੁਣੋ।" },
      { stepNumber: 2, title: "ਤਨਖਾਹ ਸਲਿੱਪ/ITR ਰਿਕਾਰਡ ਅਪਲੋਡ ਕਰੋ", details: "ਆਪਣੀ ਆਮਦਨ ਦੇ ਸਬੂਤ, ਸੈਲਰੀ ਸਲਿੱਪਾਂ ਜਾਂ ITR ਰਿਕਾਰਡ ਨੱਥੀ ਕਰੋ।" },
      { stepNumber: 3, title: "ਮਾਲ ਵਿਭਾਗ ਦੁਆਰਾ ਵੈਰੀਫਿਕੇਸ਼ਨ", details: "ਸਥਾਨਕ ਪਟਵਾਰੀ ਜਾਂ ਨਗਰ ਨਿਗਮ ਅਧਿਕਾਰੀ ਘੋਸ਼ਿਤ ਆਮਦਨ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨ ਲਈ ਜਾਂਚ ਕਰਦਾ ਹੈ।" },
      { stepNumber: 4, title: "ਸਰਟੀਫਿਕੇਟ ਪ੍ਰਾਪਤ ਕਰੋ", details: "ਆਧਿਕਾਰਤ ਡਿਜੀਟਲ ਦਸਤਖਤ ਵਾਲਾ ਆਮਦਨ ਸਰਟੀਫਿਕੇਟ ਡਾਊਨਲੋਡ ਕਰੋ, ਜੋ ਇੱਕ ਵਿੱਤੀ ਸਾਲ ਲਈ ਵੈਧ ਹੁੰਦਾ ਹੈ।" }
    ]
  },
  "ration-card": {
    en: [
      { stepNumber: 1, title: "Apply to Food & Civil Supplies Dept", details: "Submit a physical application at the FCS department circle office or through your state e-district portal." },
      { stepNumber: 2, title: "Undergo Field Inspection", details: "The Area Inspector visits your residence to check your family size, occupation, and cooking gas connection status." },
      { stepNumber: 3, title: "Collect Ration Card", details: "Receive your physical or digital NFSA/Non-NFSA Ration Card, enabling subsidized food grain purchase at fair price shops." }
    ],
    hi: [
      { stepNumber: 1, title: "खाद्य और नागरिक आपूर्ति विभाग में आवेदन करें", details: "एफसीएस विभाग के सर्कल कार्यालय में या अपने राज्य के ई-डिस्ट्रिक्ट पोर्टल के माध्यम से एक भौतिक आवेदन जमा करें।" },
      { stepNumber: 2, title: "क्षेत्रीय निरीक्षण से गुजरें", details: "क्षेत्रीय निरीक्षक आपके परिवार के आकार, व्यवसाय और रसोई गैस कनेक्शन की स्थिति की जांच करने के लिए आपके निवास पर आते हैं।" },
      { stepNumber: 3, title: "राशन कार्ड प्राप्त करें", details: "अपना भौतिक या डिजिटल एनएफएसए/गैर-एनएफएसए राशन कार्ड प्राप्त करें, जिससे उचित मूल्य की दुकानों पर सब्सिडी वाला खाद्यान्न खरीदा जा सके।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਖੁਰਾਕ ਤੇ ਸਿਵਲ ਸਪਲਾਈ ਵਿਭਾਗ ਨੂੰ ਅਪਲਾਈ ਕਰੋ", details: "FCS ਵਿਭਾਗ ਦੇ ਸਰਕਲ ਦਫ਼ਤਰ ਵਿੱਚ ਜਾਂ ਆਪਣੇ ਰਾਜ ਦੇ ਈ-ਡਿਸਟ੍ਰਿਕਟ ਪੋਰਟਲ ਰਾਹੀਂ ਐਪਲੀਕੇਸ਼ਨ ਜਮ੍ਹਾਂ ਕਰੋ।" },
      { stepNumber: 2, title: "ਫੀਲਡ ਇੰਸਪੈਕਸ਼ਨ", details: "ਏਰੀਆ ਇੰਸਪੈਕਟਰ ਤੁਹਾਡੇ ਪਰਿਵਾਰ ਦੇ ਮੈਂਬਰਾਂ, ਕੰਮ ਅਤੇ ਰਸੋਈ ਗੈਸ ਕੁਨੈਕਸ਼ਨ ਦੀ ਜਾਂਚ ਕਰਨ ਲਈ ਤੁਹਾਡੇ ਘਰ ਆਉਂਦਾ ਹੈ।" },
      { stepNumber: 3, title: "ਰਾਸ਼ਨ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ", details: "ਆਪਣਾ ਭੌਤਿਕ ਜਾਂ ਡਿਜੀਟਲ ਰਾਸ਼ਨ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ, ਜਿਸ ਨਾਲ ਸਰਕਾਰੀ ਡਿਪੂਆਂ ਤੋਂ ਸਸਤਾ ਅਨਾਜ ਮਿਲਦਾ ਹੈ।" }
    ]
  },
  "mgnrega-jobcard": {
    en: [
      { stepNumber: 1, title: "Submit Request at Gram Panchayat", details: "Submit an oral or written registration request to the local Gram Panchayat showing your willingness for manual labor." },
      { stepNumber: 2, title: "Undergo Verification Process", details: "The Panchayat Secretary verifies your residence and adult age criteria across household members." },
      { stepNumber: 3, title: "Collect MGNREGA Job Card", details: "Receive your Job Card within 15 days of application, entitling you to 100 days of guaranteed annual wage work." }
    ],
    hi: [
      { stepNumber: 1, title: "ग्राम पंचायत में अनुरोध जमा करें", details: "शारीरिक श्रम के लिए अपनी इच्छा व्यक्त करते हुए स्थानीय ग्राम पंचायत में मौखिक या लिखित पंजीकरण अनुरोध जमा करें।" },
      { stepNumber: 2, title: "सत्यापन प्रक्रिया से गुजरें", details: "पंचायत सचिव परिवार के सदस्यों के निवास और वयस्क होने के मानदंडों का सत्यापन करते हैं।" },
      { stepNumber: 3, title: "मनरेगा जॉब कार्ड प्राप्त करें", details: "आवेदन के 15 दिनों के भीतर अपना जॉब कार्ड प्राप्त करें, जिससे आप सालाना 100 दिनों के गारंटीकृत मजदूरी कार्य के हकदार होंगे।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਵਿੱਚ ਅਪਲਾਈ ਕਰੋ", details: "ਸਰੀਰਕ ਮਜ਼ਦੂਰੀ ਕਰਨ ਦੀ ਇੱਛਾ ਜ਼ਾਹਰ ਕਰਦਿਆਂ ਸਥਾਨਕ ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਕੋਲ ਜ਼ੁਬਾਨੀ ਜਾਂ ਲਿਖਤੀ ਬੇਨਤੀ ਜਮ੍ਹਾਂ ਕਰੋ।" },
      { stepNumber: 2, title: "ਵੈਰੀਫਿਕੇਸ਼ਨ ਪ੍ਰਕਿਰਿਆ", details: "ਪੰਚਾਇਤ ਸਕੱਤਰ ਤੁਹਾਡੇ ਰਿਹਾਇਸ਼ੀ ਵੇਰਵਿਆਂ ਅਤੇ ਬਾਲਗ ਉਮਰ ਦੇ ਮਾਪਦੰਡਾਂ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ।" },
      { stepNumber: 3, title: "ਮਨਰੇਗਾ ਜੌਬ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ", details: "ਅਪਲਾਈ ਕਰਨ ਦੇ 15 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਆਪਣਾ ਜੌਬ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ, ਜੋ ਸਾਲ ਵਿੱਚ 100 ਦਿਨਾਂ ਦੇ ਰੁਜ਼ਗਾਰ ਦੀ ਗਾਰੰਟੀ ਦਿੰਦਾ ਹੈ।" }
    ]
  },
  "swamitva-scheme": {
    en: [
      { stepNumber: 1, title: "Participate in Drone Surveying", details: "Ensure physical boundaries are marked before survey drones capture spatial village mapping." },
      { stepNumber: 2, title: "Undergo Land Verification Checks", details: "The survey data is displayed publicly in the village, allowing claims or objections to be resolved by revenue officers." },
      { stepNumber: 3, title: "Collect Property Ghar-Adhikar Card", details: "Collect your official property deed card, which acts as sound collateral for bank loans and clears land disputes." }
    ],
    hi: [
      { stepNumber: 1, title: "ड्रोन सर्वेक्षण में भाग लें", details: "सुनिश्चित करें कि सर्वेक्षण ड्रोन द्वारा गांव की स्थानिक मैपिंग से पहले भौतिक सीमाएं चिह्नित की गई हैं।" },
      { stepNumber: 2, title: "भूमि सत्यापन जांच से गुजरें", details: "सर्वेक्षण डेटा को गांव में सार्वजनिक रूप से प्रदर्शित किया जाता है, जिससे राजस्व अधिकारियों द्वारा दावों या आपत्तियों का समाधान किया जा सके।" },
      { stepNumber: 3, title: "संपत्ति घर-अधिकार कार्ड प्राप्त करें", details: "अपना आधिकारिक संपत्ति डीड कार्ड प्राप्त करें, जो बैंक ऋण के लिए सुरक्षित संपार्श्विक के रूप में कार्य करता है और भूमि विवादों को समाप्त करता है।" }
    ],
    pa: [
      { stepNumber: 1, title: "ਡ੍ਰੋਨ ਸਰਵੇਖਣ ਵਿੱਚ ਭਾਗ ਲਓ", details: "ਡ੍ਰੋਨ ਦੁਆਰਾ ਪਿੰਡ ਦੀ ਨਕਸ਼ਾ-ਨਵੀਸੀ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੀਆਂ ਜਾਇਦਾਦਾਂ ਦੀਆਂ ਹੱਦਾਂ ਸਹੀ ਤਰੀਕੇ ਨਾਲ ਮਾਰਕ ਕਰੋ।" },
      { stepNumber: 2, title: "ਜ਼ਮੀਨੀ ਵੈਰੀਫਿਕੇਸ਼ਨ", details: "ਸਰਵੇਖਣ ਦਾ ਡੇਟਾ ਪਿੰਡ ਵਿੱਚ ਜਨਤਕ ਤੌਰ 'ਤੇ ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ ਤਾਂ ਜੋ ਕਿਸੇ ਵੀ ਇਤਰਾਜ਼ ਦਾ ਨਿਪਟਾਰਾ ਮਾਲ ਅਧਿਕਾਰੀਆਂ ਦੁਆਰਾ ਕੀਤਾ ਜਾ ਸਕੇ।" },
      { stepNumber: 3, title: "ਪ੍ਰਾਪਰਟੀ ਘਰ-ਅਧਿਕਾਰ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ", details: "ਆਪਣਾ ਅਧਿਕਾਰਤ ਪ੍ਰਾਪਰਟੀ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ, ਜੋ ਬੈਂਕਾਂ ਤੋਂ ਕਰਜ਼ਾ ਲੈਣ ਵਿੱਚ ਮਦਦਗਾਰ ਹੁੰਦਾ ਹੈ ਅਤੇ ਝਗੜੇ ਮੁਕਾਉਂਦਾ ਹੈ।" }
    ]
  }
};

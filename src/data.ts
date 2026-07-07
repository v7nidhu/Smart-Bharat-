import { GovService } from "./types";

export const servicesData: GovService[] = [
  {
    id: "aadhaar-update",
    category: "identity",
    title: {
      en: "Aadhaar Update/Correction",
      hi: "आधार अपडेट/सुधार",
      pa: "ਆਧਾਰ ਅਪਡੇਟ/ਸੋਧ"
    },
    description: {
      en: "Update your name, address, date of birth, or mobile number on your Aadhaar card.",
      hi: "अपने आधार कार्ड पर अपना नाम, पता, जन्म तिथि या मोबाइल नंबर अपडेट करें।",
      pa: "ਆਪਣੇ ਆਧਾਰ ਕਾਰਡ 'ਤੇ ਆਪਣਾ ਨਾਮ, ਪਤਾ, ਜਨਮ ਮਿਤੀ ਜਾਂ ਮੋਬਾਈਲ ਨੰਬਰ ਅਪਡੇਟ ਕਰੋ।"
    },
    eligibility: {
      en: ["All residents of India holding an Aadhaar card."],
      hi: ["आधार कार्ड रखने वाले भारत के सभी निवासी।"],
      pa: ["ਆਧਾਰ ਕਾਰਡ ਰੱਖਣ ਵਾਲੇ ਭਾਰਤ ਦੇ ਸਾਰੇ ਨਿਵਾਸੀ।"]
    },
    documents: {
      en: ["Proof of Identity", "Proof of Address", "Date of Birth proof"],
      hi: ["पहचान का प्रमाण", "पते का प्रमाण", "जन्म तिथि का प्रमाण"],
      pa: ["ਪਛਾਣ ਦਾ ਸਬੂਤ", "ਪਤੇ ਦਾ ਸਬੂਤ", "ਜਨਮ ਮਿਤੀ ਦਾ ਸਬੂਤ"]
    },
    steps: {
      en: ["Visit UIDAI portal", "Select Update Aadhaar", "Verify with OTP", "Upload documents"],
      hi: ["UIDAI पोर्टल पर जाएं", "आधार अपडेट चुनें", "ओटीपी से सत्यापित करें", "दस्तावेज अपलोड करें"],
      pa: ["UIDAI ਪੋਰਟਲ 'ਤੇ ਜਾਓ", "ਆਧਾਰ ਅਪਡੇਟ ਚੁਣੋ", "ਓਟੀਪੀ ਨਾਲ ਵੈਰੀਫਾਈ ਕਰੋ", "ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ ਕਰੋ"]
    },
    link: "https://myaadhaar.uidai.gov.in/",
    searchKeywords: {
      en: ["aadhaar", "update"],
      hi: ["आधार", "सुधार"],
      pa: ["ਆਧਾਰ", "ਸੋਧ"]
    }
  },
  {
    id: "pan-card",
    category: "identity",
    title: {
      en: "New PAN Card",
      hi: "नया पैन कार्ड",
      pa: "ਨਵਾਂ ਪੈਨ ਕਾਰਡ"
    },
    description: {
      en: "Apply for a Permanent Account Number for financial transactions.",
      hi: "वित्तीय लेनदेन के लिए स्थायी खाता संख्या के लिए आवेदन करें।",
      pa: "ਵਿੱਤੀ ਲੈਣ-ਦੇਣ ਲਈ ਸਥਾਈ ਖਾਤਾ ਨੰਬਰ ਲਈ ਅਪਲਾਈ ਕਰੋ।"
    },
    eligibility: {
      en: ["Indian citizens and entities paying taxes."],
      hi: ["भारतीय नागरिक और कर भुगतान करने वाली संस्थाएं।"],
      pa: ["ਭਾਰਤੀ ਨਾਗਰਿਕ ਅਤੇ ਟੈਕਸ ਅਦਾ ਕਰਨ ਵਾਲੀਆਂ ਸੰਸਥਾਵਾਂ।"]
    },
    documents: {
      en: ["Aadhaar Card", "Recent Photo"],
      hi: ["आधार कार्ड", "हाल की फोटो"],
      pa: ["ਆਧਾਰ ਕਾਰਡ", "ਤਾਜ਼ਾ ਫੋਟੋ"]
    },
    steps: {
      en: ["Visit NSDL/UTIITSL", "Fill Form 49A", "Pay fee", "Receive by post"],
      hi: ["NSDL/UTIITSL पर जाएं", "फॉर्म 49A भरें", "शुल्क भुगतान करें", "डाक से प्राप्त करें"],
      pa: ["NSDL/UTIITSL 'ਤੇ ਜਾਓ", "ਫਾਰਮ 49A ਭਰੋ", "ਫੀਸ ਅਦਾ ਕਰੋ", "ਡਾਕ ਰਾਹੀਂ ਪ੍ਰਾਪਤ ਕਰੋ"]
    },
    link: "https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html",
    searchKeywords: {
      en: ["pan", "tax"],
      hi: ["पैन", "टैक्स"],
      pa: ["ਪੈਨ", "ਟੈਕਸ"]
    }
  },
  {
    id: "voter-id",
    category: "identity",
    title: {
      en: "Voter ID Registration",
      hi: "वोटर आईडी पंजीकरण",
      pa: "ਵੋਟਰ ਆਈਡੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ"
    },
    description: {
      en: "Register as a new voter or update details in your existing Voter ID card.",
      hi: "नए मतदाता के रूप में पंजीकरण करें या अपने मौजूदा वोटर आईडी कार्ड में विवरण अपडेट करें।",
      pa: "ਨਵੇਂ ਵੋਟਰ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰੋ ਜਾਂ ਆਪਣੇ ਮੌਜੂਦਾ ਵੋਟਰ ਆਈਡੀ ਕਾਰਡ ਵਿੱਚ ਵੇਰਵੇ ਅਪਡੇਟ ਕਰੋ।"
    },
    eligibility: {
      en: ["Indian citizens aged 18 or above."],
      hi: ["18 वर्ष या उससे अधिक आयु के भारतीय नागरिक।"],
      pa: ["18 ਸਾਲ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਉਮਰ ਦੇ ਭਾਰਤੀ ਨਾਗਰਿਕ।"]
    },
    documents: {
      en: ["Age proof", "Address proof", "Passport size photo"],
      hi: ["आयु प्रमाण", "पते का प्रमाण", "पासपोर्ट आकार की फोटो"],
      pa: ["ਉਮਰ ਦਾ ਸਬੂਤ", "ਪਤੇ ਦਾ ਸਬੂਤ", "ਪਾਸਪੋਰਟ ਸਾਈਜ਼ ਫੋਟੋ"]
    },
    steps: {
      en: ["Visit Voter Portal", "Fill Form 6", "Upload documents", "Field verification"],
      hi: ["वोटर पोर्टल पर जाएं", "फॉर्म 6 भरें", "दस्तावेज अपलोड करें", "क्षेत्र सत्यापन"],
      pa: ["ਵੋਟਰ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", "ਫਾਰਮ 6 ਭਰੋ", "ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ ਕਰੋ", "ਫੀਲਡ ਵੈਰੀਫਿਕੇਸ਼ਨ"]
    },
    link: "https://voters.eci.gov.in/",
    searchKeywords: {
      en: ["voter", "election"],
      hi: ["वोटर", "चुनाव"],
      pa: ["ਵੋਟਰ", "ਚੋਣਾਂ"]
    }
  },
  {
    id: "driving-license",
    category: "identity",
    title: {
      en: "Driving License",
      hi: "ड्राइविंग लाइसेंस",
      pa: "ਡਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸ"
    },
    description: {
      en: "Apply for a learner's or permanent driving license through Sarathi Parivahan.",
      hi: "सारथी परिवहन के माध्यम से लर्नर या स्थायी ड्राइविंग लाइसेंस के लिए आवेदन करें।",
      pa: "ਸਾਰਥੀ ਪਰਿਵਹਨ ਰਾਹੀਂ ਲਰਨਰ ਜਾਂ ਸਥਾਈ ਡਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸ ਲਈ ਅਪਲਾਈ ਕਰੋ।"
    },
    eligibility: {
      en: ["Aged 16 for gearless, 18 for geared vehicles."],
      hi: ["बिना गियर वाले वाहनों के लिए 16 वर्ष, गियर वाले वाहनों के लिए 18 वर्ष।"],
      pa: ["ਬਿਨਾਂ ਗੇਅਰ ਵਾਲੇ ਵਾਹਨਾਂ ਲਈ 16 ਸਾਲ, ਗੇਅਰ ਵਾਲੇ ਵਾਹਨਾਂ ਲਈ 18 ਸਾਲ।"]
    },
    documents: {
      en: ["Address proof", "Age proof", "Learner's License (for permanent)"],
      hi: ["पते का प्रमाण", "आयु प्रमाण", "लर्नर लाइसेंस (स्थायी के लिए)"],
      pa: ["ਪਤੇ ਦਾ ਸਬੂਤ", "ਉਮਰ ਦਾ ਸਬੂਤ", "ਲਰਨਰ ਲਾਇਸੈਂਸ (ਸਥਾਈ ਲਈ)"]
    },
    steps: {
      en: ["Visit Parivahan portal", "Apply for Learners", "Book Slot", "Appear for Test"],
      hi: ["परिवहन पोर्टल पर जाएं", "लर्नर के लिए आवेदन करें", "स्लॉट बुक करें", "टेस्ट के लिए उपस्थित हों"],
      pa: ["ਪਰਿਵਹਨ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", "ਲਰਨਰ ਲਈ ਅਪਲਾਈ ਕਰੋ", "ਸਲਾਟ ਬੁੱਕ ਕਰੋ", "ਟੈਸਟ ਲਈ ਪੇਸ਼ ਹੋਵੋ"]
    },
    link: "https://sarathi.parivahan.gov.in/",
    searchKeywords: {
      en: ["license", "driving", "rto"],
      hi: ["लाइसेंस", "ड्राइविंग"],
      pa: ["ਲਾਇਸੈਂਸ", "ਡਰਾਈਵਿੰਗ"]
    }
  },
  {
    id: "passport-seva",
    category: "identity",
    title: {
      en: "Passport Seva",
      hi: "पासपोर्ट सेवा",
      pa: "ਪਾਸਪੋਰਟ ਸੇਵਾ"
    },
    description: {
      en: "Apply for a fresh passport or reissue an existing one.",
      hi: "नए पासपोर्ट के लिए आवेदन करें या मौजूदा पासपोर्ट को फिर से जारी कराएं।",
      pa: "ਨਵੇਂ ਪਾਸਪੋਰਟ ਲਈ ਅਪਲਾਈ ਕਰੋ ਜਾਂ ਮੌਜੂਦਾ ਪਾਸਪੋਰਟ ਨੂੰ ਦੁਬਾਰਾ ਜਾਰੀ ਕਰਵਾਓ।"
    },
    eligibility: {
      en: ["All Indian citizens."],
      hi: ["सभी भारतीय नागरिक।"],
      pa: ["ਸਾਰੇ ਭਾਰਤੀ ਨਾਗਰਿਕ।"]
    },
    documents: {
      en: ["Aadhaar Card", "Birth Certificate", "Utility Bills"],
      hi: ["आधार कार्ड", "जन्म प्रमाण पत्र", "उपयोगिता बिल"],
      pa: ["ਆਧਾਰ ਕਾਰਡ", "ਜਨਮ ਸਰਟੀਫਿਕੇਟ", "ਬਿਜਲੀ/ਪਾਣੀ ਦਾ ਬਿੱਲ"]
    },
    steps: {
      en: ["Register on portal", "Fill application", "Pay fee", "Visit PSK"],
      hi: ["पोर्टल पर पंजीकरण करें", "आवेदन भरें", "शुल्क भुगतान करें", "PSK पर जाएं"],
      pa: ["ਪੋਰਟਲ 'ਤੇ ਰਜਿਸਟਰ ਕਰੋ", "ਐਪਲੀਕੇਸ਼ਨ ਭਰੋ", "ਫੀਸ ਅਦਾ ਕਰੋ", "PSK 'ਤੇ ਜਾਓ"]
    },
    link: "https://www.passportindia.gov.in/",
    searchKeywords: {
      en: ["passport", "travel"],
      hi: ["पासपोर्ट", "यात्रा"],
      pa: ["ਪਾਸਪੋਰਟ", "ਯਾਤਰਾ"]
    }
  },
  {
    id: "ayushman-bharat",
    category: "health",
    title: {
      en: "Ayushman Bharat (PM-JAY)",
      hi: "आयुष्मान भारत (PM-JAY)",
      pa: "ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ (PM-JAY)"
    },
    description: {
      en: "Free health insurance coverage up to ₹5 lakh per family per year.",
      hi: "प्रति वर्ष प्रति परिवार ₹5 लाख तक का मुफ्त स्वास्थ्य बीमा कवरेज।",
      pa: "ਪ੍ਰਤੀ ਪਰਿਵਾਰ ਪ੍ਰਤੀ ਸਾਲ ₹5 ਲੱਖ ਤੱਕ ਦਾ ਮੁਫਤ ਸਿਹਤ ਬੀਮਾ ਕਵਰੇਜ।"
    },
    eligibility: {
      en: ["Identified through SECC 2011 data."],
      hi: ["SECC 2011 डेटा के माध्यम से पहचाना गया।"],
      pa: ["SECC 2011 ਡੇਟਾ ਰਾਹੀਂ ਪਛਾਣ ਕੀਤੀ ਗਈ।"]
    },
    documents: {
      en: ["Aadhaar Card", "Ration Card"],
      hi: ["आधार कार्ड", "राशन कार्ड"],
      pa: ["ਆਧਾਰ ਕਾਰਡ", "ਰਾਸ਼ਨ ਕਾਰਡ"]
    },
    steps: {
      en: ["Check eligibility", "Get Ayushman Card", "Visit empaneled hospital"],
      hi: ["पात्रता जांचें", "आयुष्मान कार्ड प्राप्त करें", "सूचीबद्ध अस्पताल में जाएं"],
      pa: ["ਯੋਗਤਾ ਚੈੱਕ ਕਰੋ", "ਆਯੁਸ਼ਮਾਨ ਕਾਰਡ ਪ੍ਰਾਪਤ ਕਰੋ", "ਸੂਚੀਬੱਧ ਹਸਪਤਾਲ ਵਿੱਚ ਜਾਓ"]
    },
    link: "https://beneficiary.nha.gov.in/",
    searchKeywords: {
      en: ["health", "insurance", "ayushman"],
      hi: ["स्वास्थ्य", "बीमा", "आयुष्मान"],
      pa: ["ਸਿਹਤ", "ਬੀਮਾ", "ਆਯੁਸ਼ਮਾਨ"]
    }
  },
  {
    id: "pm-kisan",
    category: "finance",
    title: {
      en: "PM Kisan Samman Nidhi",
      hi: "पीएम किसान सम्मान निधि",
      pa: "ਪੀਐਮ ਕਿਸਾਨ ਸਨਮਾਨ ਨਿਧੀ"
    },
    description: {
      en: "Income support of ₹6,000 per year to small and marginal farmer families.",
      hi: "छोटे और सीमांत किसान परिवारों को प्रति वर्ष ₹6,000 की आय सहायता।",
      pa: "ਛੋਟੇ ਅਤੇ ਸੀਮਾਂਤ ਕਿਸਾਨ ਪਰਿਵਾਰਾਂ ਨੂੰ ਪ੍ਰਤੀ ਸਾਲ ₹6,000 ਦੀ ਆਮਦਨ ਸਹਾਇਤਾ।"
    },
    eligibility: {
      en: ["Small and marginal farmers owning cultivable land."],
      hi: ["खेती योग्य भूमि के स्वामी छोटे और सीमांत किसान।"],
      pa: ["ਛੋਟੇ ਅਤੇ ਸੀਮਾਂਤ ਕਿਸਾਨ ਜਿਨ੍ਹਾਂ ਕੋਲ ਵਾਹੀਯੋਗ ਜ਼ਮੀਨ ਹੈ।"]
    },
    documents: {
      en: ["Aadhaar Card", "Land holding documents", "Bank account details"],
      hi: ["आधार कार्ड", "भूमि के दस्तावेज", "बैंक खाता विवरण"],
      pa: ["ਆਧਾਰ ਕਾਰਡ", "ਜ਼ਮੀਨ ਦੇ ਦਸਤਾਵੇਜ਼", "ਬੈਂਕ ਖਾਤੇ ਦੇ ਵੇਰਵੇ"]
    },
    steps: {
      en: ["Register on PM Kisan portal", "Submit Land Details", "Verify Aadhaar", "Direct Benefit Transfer"],
      hi: ["पीएम किसान पोर्टल पर पंजीकरण करें", "भूमि विवरण जमा करें", "आधार सत्यापित करें", "सीधा लाभ हस्तांतरण"],
      pa: ["ਪੀਐਮ ਕਿਸਾਨ ਪੋਰਟਲ 'ਤੇ ਰਜਿਸਟਰ ਕਰੋ", "ਜ਼ਮੀਨ ਦੇ ਵੇਰਵੇ ਜਮ੍ਹਾਂ ਕਰੋ", "ਆਧਾਰ ਵੈਰੀਫਾਈ ਕਰੋ", "ਸਿੱਧਾ ਲਾਭ ਟ੍ਰਾਂਸਫਰ"]
    },
    link: "https://pmkisan.gov.in/",
    searchKeywords: {
      en: ["farmer", "kisan", "money"],
      hi: ["किसान", "पैसा"],
      pa: ["ਕਿਸਾਨ", "ਪੈਸੇ"]
    }
  },
  {
    id: "e-shram",
    category: "finance",
    title: {
      en: "e-Shram Card",
      hi: "ई-श्रम कार्ड",
      pa: "ਈ-ਸ਼੍ਰਮ ਕਾਰਡ"
    },
    description: {
      en: "National Database of Unorganized Workers for social security benefits.",
      hi: "सामाजिक सुरक्षा लाभों के लिए असंगठित श्रमिकों का राष्ट्रीय डेटाबेस।",
      pa: "ਸਮਾਜਿਕ ਸੁਰੱਖਿਆ ਲਾਭਾਂ ਲਈ ਅਸੰਗਠਿਤ ਕਾਮਿਆਂ ਦਾ ਰਾਸ਼ਟਰੀ ਡੇਟਾਬੇਸ।"
    },
    eligibility: {
      en: ["Unorganized workers aged 16-59."],
      hi: ["16-59 वर्ष की आयु के असंगठित श्रमिक।"],
      pa: ["16-59 ਸਾਲ ਦੀ ਉਮਰ ਦੇ ਅਸੰਗਠਿਤ ਕਾਮੇ।"]
    },
    documents: {
      en: ["Aadhaar Card", "Bank Account Details", "Mobile Number"],
      hi: ["आधार कार्ड", "बैंक खाता विवरण", "मोबाइल नंबर"],
      pa: ["ਆਧਾਰ ਕਾਰਡ", "ਬੈਂਕ ਖਾਤੇ ਦੇ ਵੇਰਵੇ", "ਮੋਬਾਈਲ ਨੰਬਰ"]
    },
    steps: {
      en: ["Visit e-Shram portal", "Self-registration", "Verify Mobile", "Download UAN Card"],
      hi: ["ई-श्रम पोर्टल पर जाएं", "स्व-पंजीकरण", "मोबाइल सत्यापित करें", "UAN कार्ड डाउनलोड करें"],
      pa: ["ਈ-ਸ਼੍ਰਮ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", "ਸਵੈ-ਰਜਿਸਟ੍ਰੇਸ਼ਨ", "ਮੋਬਾਈਲ ਵੈਰੀਫਾਈ ਕਰੋ", "UAN ਕਾਰਡ ਡਾਊਨਲੋਡ ਕਰੋ"]
    },
    link: "https://eshram.gov.in/",
    searchKeywords: {
      en: ["worker", "labor", "shram"],
      hi: ["श्रमिक", "मजदूर", "श्रम"],
      pa: ["ਕਾਮਾ", "ਮਜ਼ਦੂਰ", "ਸ਼੍ਰਮ"]
    }
  },
  {
    id: "digilocker",
    category: "identity",
    title: {
      en: "DigiLocker",
      hi: "डिजिलॉकर",
      pa: "ਡਿਜੀਲੌਕਰ"
    },
    description: {
      en: "Secure cloud-based platform for storage and verification of documents.",
      hi: "दस्तावेजों के भंडारण और सत्यापन के लिए सुरक्षित क्लाउड-आधारित प्लेटफॉर्म।",
      pa: "ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸਟੋਰੇਜ ਅਤੇ ਵੈਰੀਫਿਕੇਸ਼ਨ ਲਈ ਸੁਰੱਖਿਅਤ ਕਲਾਉਡ-ਆਧਾਰਿਤ ਪਲੇਟਫਾਰਮ।"
    },
    eligibility: {
      en: ["Every Aadhaar holder."],
      hi: ["प्रत्येक आधार धारक।"],
      pa: ["ਹਰ ਆਧਾਰ ਧਾਰਕ।"]
    },
    documents: {
      en: ["Aadhaar Card"],
      hi: ["आधार कार्ड"],
      pa: ["ਆਧਾਰ ਕਾਰਡ"]
    },
    steps: {
      en: ["Sign up", "Sync Aadhaar", "Fetch Documents", "Share Digitally"],
      hi: ["साइन अप करें", "आधार सिंक करें", "दस्तावेज प्राप्त करें", "डिजिटल रूप से साझा करें"],
      pa: ["ਸਾਈਨ ਅੱਪ ਕਰੋ", "ਆਧਾਰ ਸਿੰਕ ਕਰੋ", "ਦਸਤਾਵੇਜ਼ ਪ੍ਰਾਪਤ ਕਰੋ", "ਡਿਜੀਟਲ ਤੌਰ 'ਤੇ ਸਾਂਝਾ ਕਰੋ"]
    },
    link: "https://www.digilocker.gov.in/",
    searchKeywords: {
      en: ["locker", "documents", "online"],
      hi: ["लॉकर", "दस्तावेज"],
      pa: ["ਲੌਕਰ", "ਦਸਤਾਵੇਜ਼"]
    }
  },
  {
    id: "sukanya-samriddhi",
    category: "finance",
    title: {
      en: "Sukanya Samriddhi Yojana",
      hi: "सुकन्या समृद्धि योजना",
      pa: "ਸੁਕੰਨਿਆ ਸਮ੍ਰਿਧੀ ਯੋਜਨਾ"
    },
    description: {
      en: "Savings scheme for the girl child with high interest and tax benefits.",
      hi: "बालिकाओं के लिए उच्च ब्याज और कर लाभ वाली बचत योजना।",
      pa: "ਲੜਕੀਆਂ ਲਈ ਉੱਚ ਵਿਆਜ ਅਤੇ ਟੈਕਸ ਲਾਭ ਵਾਲੀ ਬੱਚਤ ਯੋਜਨਾ।"
    },
    eligibility: {
      en: ["Girl child below 10 years."],
      hi: ["10 वर्ष से कम आयु की बालिका।"],
      pa: ["10 ਸਾਲ ਤੋਂ ਘੱਟ ਉਮਰ ਦੀ ਲੜਕੀ।"]
    },
    documents: {
      en: ["Birth Certificate", "Parent's Identity Proof", "Address Proof"],
      hi: ["जन्म प्रमाण पत्र", "माता-पिता का पहचान प्रमाण", "पते का प्रमाण"],
      pa: ["ਜਨਮ ਸਰਟੀਫਿਕੇਟ", "ਮਾਤਾ-ਪਿਤਾ ਦੀ ਪਛਾਣ ਦਾ ਸਬੂਤ", "ਪਤੇ ਦਾ ਸਬੂਤ"]
    },
    steps: {
      en: ["Visit Post Office/Bank", "Fill SSY Form", "Deposit Initial Amount"],
      hi: ["डाकघर/बैंक जाएं", "SSY फॉर्म भरें", "प्रारंभिक राशि जमा करें"],
      pa: ["ਡਾਕਘਰ/ਬੈਂਕ ਜਾਓ", "SSY ਫਾਰਮ ਭਰੋ", "ਸ਼ੁਰੂਆਤੀ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰੋ"]
    },
    link: "https://www.indiapost.gov.in/",
    searchKeywords: {
      en: ["girl", "savings", "daughter"],
      hi: ["बेटी", "बचत"],
      pa: ["ਧੀ", "ਬੱਚਤ"]
    }
  },
  {
    id: "atal-pension",
    category: "finance",
    title: {
      en: "Atal Pension Yojana",
      hi: "अटल पेंशन योजना",
      pa: "ਅਟਲ ਪੈਨਸ਼ਨ ਯੋਜਨਾ"
    },
    description: {
      en: "Pension scheme for unorganized sector workers for stable post-retirement income.",
      hi: "सेवानिवृत्ति के बाद स्थिर आय के लिए असंगठित क्षेत्र के श्रमिकों के लिए पेंशन योजना।",
      pa: "ਸੇਵਾਮੁਕਤੀ ਤੋਂ ਬਾਅਦ ਸਥਿਰ ਆਮਦਨ ਲਈ ਅਸੰਗਠਿਤ ਖੇਤਰ ਦੇ ਕਾਮਿਆਂ ਲਈ ਪੈਨਸ਼ਨ ਯੋਜਨਾ।"
    },
    eligibility: {
      en: ["Indian citizens aged 18-40."],
      hi: ["18-40 वर्ष की आयु के भारतीय नागरिक।"],
      pa: ["18-40 ਸਾਲ ਦੀ ਉਮਰ ਦੇ ਭਾਰਤੀ ਨਾਗਰਿਕ।"]
    },
    documents: {
      en: ["Bank Account", "Aadhaar Card"],
      hi: ["बैंक खाता", "आधार कार्ड"],
      pa: ["ਬੈਂਕ ਖਾਤਾ", "ਆਧਾਰ ਕਾਰਡ"]
    },
    steps: {
      en: ["Visit Bank", "Fill APY form", "Choose monthly contribution", "Auto-debit setup"],
      hi: ["बैंक जाएं", "APY फॉर्म भरें", "मासिक योगदान चुनें", "ऑटो-डेबिट सेटअप"],
      pa: ["ਬੈਂਕ ਜਾਓ", "APY ਫਾਰਮ ਭਰੋ", "ਮਾਸਿਕ ਯੋਗਦਾਨ ਚੁਣੋ", "ਆਟੋ-ਡੇਬਿਟ ਸੈੱਟਅੱਪ"]
    },
    link: "https://www.npscra.nsdl.co.in/scheme-details.php",
    searchKeywords: {
      en: ["pension", "retirement", "atal"],
      hi: ["पेंशन", "रिटायरमेंट"],
      pa: ["ਪੈਨਸ਼ਨ", "ਰਿਟਾਇਰਮੈਂਟ"]
    }
  },
  {
    id: "mudra-loan",
    category: "finance",
    title: {
      en: "Mudra Loan (PMMY)",
      hi: "मुद्रा ऋण (PMMY)",
      pa: "ਮੁਦਰਾ ਲੋਨ (PMMY)"
    },
    description: {
      en: "Loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises.",
      hi: "गैर-कॉर्पोरेट, गैर-कृषि लघु/सूक्ष्म उद्यमों को ₹10 लाख तक का ऋण।",
      pa: "ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਸੂਖਮ ਉਦਯੋਗਾਂ ਨੂੰ ₹10 ਲੱਖ ਤੱਕ ਦਾ ਕਰਜ਼ਾ।"
    },
    eligibility: {
      en: ["Small business owners", "Entrepreneurs."],
      hi: ["छोटे व्यवसाय के मालिक", "उद्यमी।"],
      pa: ["ਛੋਟੇ ਕਾਰੋਬਾਰੀ", "ਉੱਦਮੀ।"]
    },
    documents: {
      en: ["Identity Proof", "Address Proof", "Business Plan", "Quotation"],
      hi: ["पहचान का प्रमाण", "पते का प्रमाण", "बिजनेस प्लान", "कोटेशन"],
      pa: ["ਪਛਾਣ ਦਾ ਸਬੂਤ", "ਪਤੇ ਦਾ ਸਬੂਤ", "ਬਿਜ਼ਨਸ ਪਲਾਨ", "ਕੋਟੇਸ਼ਨ"]
    },
    steps: {
      en: ["Prepare business plan", "Visit bank", "Apply for Shishu/Kishore/Tarun", "Loan approval"],
      hi: ["बिजनेस प्लान तैयार करें", "बैंक जाएं", "शिशु/किशोर/तरुण के लिए आवेदन करें", "ऋण स्वीकृति"],
      pa: ["ਬਿਜ਼ਨਸ ਪਲਾਨ ਤਿਆਰ ਕਰੋ", "ਬੈਂਕ ਜਾਓ", "ਸ਼ਿਸ਼ੂ/ਕਿਸ਼ੋਰ/ਤਰੁਣ ਲਈ ਅਪਲਾਈ ਕਰੋ", "ਕਰਜ਼ਾ ਮਨਜ਼ੂਰੀ"]
    },
    link: "https://www.mudra.org.in/",
    searchKeywords: {
      en: ["loan", "business", "money"],
      hi: ["ऋण", "बिजनेस", "पैसा"],
      pa: ["ਕਰਜ਼ਾ", "ਬਿਜ਼ਨਸ", "ਪੈਸੇ"]
    }
  },
  {
    id: "pm-awas-yojana",
    category: "housing",
    title: {
      en: "PM Awas Yojana",
      hi: "प्रधानमंत्री आवास योजना",
      pa: "ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਆਵਾਸ ਯੋਜਨਾ"
    },
    description: {
      en: "Affordable housing for all with interest subsidy on home loans.",
      hi: "होम लोन पर ब्याज सब्सिडी के साथ सभी के लिए किफायती आवास।",
      pa: "ਘਰ ਦੇ ਕਰਜ਼ਿਆਂ 'ਤੇ ਵਿਆਜ ਸਬਸਿਡੀ ਦੇ ਨਾਲ ਸਾਰਿਆਂ ਲਈ ਕਿਫਾਇਤੀ ਰਿਹਾਇਸ਼।"
    },
    eligibility: {
      en: ["EWS, LIG, and MIG families.", "Must not own a pucca house."],
      hi: ["EWS, LIG और MIG परिवार।", "पक्का घर नहीं होना चाहिए।"],
      pa: ["EWS, LIG ਅਤੇ MIG ਪਰਿਵਾਰ।", "ਪੱਕਾ ਘਰ ਨਹੀਂ ਹੋਣਾ ਚਾਹੀਦਾ।"]
    },
    documents: {
      en: ["Aadhaar Card", "Income Certificate", "Bank Details"],
      hi: ["आधार कार्ड", "आय प्रमाण पत्र", "बैंक विवरण"],
      pa: ["ਆਧਾਰ ਕਾਰਡ", "ਆਮਦਨ ਸਰਟੀਫਿਕੇਟ", "ਬੈਂਕ ਵੇਰਵੇ"]
    },
    steps: {
      en: ["Visit PMAY portal", "Apply Online", "Check status", "Subsidy credit"],
      hi: ["PMAY पोर्टल पर जाएं", "ऑनलाइन आवेदन करें", "स्थिति जांचें", "सब्सिडी क्रेडिट"],
      pa: ["PMAY ਪੋਰਟਲ 'ਤੇ ਜਾਓ", "ਆਨਲਾਈਨ ਅਪਲਾਈ ਕਰੋ", "ਸਥਿਤੀ ਚੈੱਕ ਕਰੋ", "ਸਬਸਿਡੀ ਕ੍ਰੈਡਿਟ"]
    },
    link: "https://pmaymis.gov.in/",
    searchKeywords: {
      en: ["house", "home", "awas"],
      hi: ["घर", "आवास"],
      pa: ["ਘਰ", "ਆਵਾਸ"]
    }
  },
  {
    id: "birth-certificate",
    category: "identity",
    title: {
      en: "Birth Certificate",
      hi: "जन्म प्रमाण पत्र",
      pa: "ਜਨਮ ਸਰਟੀਫਿਕੇਟ"
    },
    description: {
      en: "Apply for a birth certificate from the Municipal Corporation.",
      hi: "नगर निगम से जन्म प्रमाण पत्र के लिए आवेदन करें।",
      pa: "ਨਗਰ ਨਿਗਮ ਤੋਂ ਜਨਮ ਸਰਟੀਫਿਕੇਟ ਲਈ ਅਪਲਾਈ ਕਰੋ।"
    },
    eligibility: {
      en: ["Every child born in India."],
      hi: ["भारत में पैदा होने वाला हर बच्चा।"],
      pa: ["ਭਾਰਤ ਵਿੱਚ ਪੈਦਾ ਹੋਇਆ ਹਰ ਬੱਚਾ।"]
    },
    documents: {
      en: ["Hospital Discharge Summary", "Parents' Identity Proof"],
      hi: ["अस्पताल डिस्चार्ज सारांश", "माता-पिता का पहचान प्रमाण"],
      pa: ["ਹਸਪਤਾਲ ਡਿਸਚਾਰਜ ਸਮਰੀ", "ਮਾਤਾ-ਪਿਤਾ ਦੀ ਪਛਾਣ ਦਾ ਸਬੂਤ"]
    },
    steps: {
      en: ["Register on Civil Registration portal", "Submit proof", "Pay fee", "Download Certificate"],
      hi: ["सिविल पंजीकरण पोर्टल पर पंजीकरण करें", "प्रमाण जमा करें", "शुल्क भुगतान करें", "प्रमाण पत्र डाउनलोड करें"],
      pa: ["ਸਿਵਲ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਪੋਰਟਲ 'ਤੇ ਰਜਿਸਟਰ ਕਰੋ", "ਸਬੂਤ ਜਮ੍ਹਾਂ ਕਰੋ", "ਫੀਸ ਅਦਾ ਕਰੋ", "ਸਰਟੀਫਿਕੇਟ ਡਾਊਨਲੋਡ ਕਰੋ"]
    },
    link: "https://crsorgi.gov.in/",
    searchKeywords: {
      en: ["birth", "certificate", "child"],
      hi: ["जन्म", "प्रमाण पत्र"],
      pa: ["ਜਨਮ", "ਸਰਟੀਫਿਕੇਟ"]
    }
  },
  {
    id: "marriage-certificate",
    category: "identity",
    title: {
      en: "Marriage Certificate",
      hi: "विवाह प्रमाण पत्र",
      pa: "ਵਿਆਹ ਸਰਟੀਫਿਕੇਟ"
    },
    description: {
      en: "Legally register your marriage through the Registrar of Marriages.",
      hi: "विवाह रजिस्ट्रार के माध्यम से अपने विवाह को कानूनी रूप से पंजीकृत करें।",
      pa: "ਮੈਰਿਜ ਰਜਿਸਟਰਾਰ ਰਾਹੀਂ ਆਪਣੇ ਵਿਆਹ ਨੂੰ ਕਾਨੂੰਨੀ ਤੌਰ 'ਤੇ ਰਜਿਸਟਰ ਕਰੋ।"
    },
    eligibility: {
      en: ["Married couples with age proof."],
      hi: ["आयु प्रमाण वाले विवाहित जोड़े।"],
      pa: ["ਵਿਆਹੇ ਜੋੜੇ ਉਮਰ ਦੇ ਸਬੂਤ ਦੇ ਨਾਲ।"]
    },
    documents: {
      en: ["Wedding Photos", "Invitation Card", "Identity Proof", "Witnesses"],
      hi: ["शादी की फोटो", "निमंत्रण पत्र", "पहचान प्रमाण", "गवाह"],
      pa: ["ਵਿਆਹ ਦੀਆਂ ਫੋਟੋਆਂ", "ਸੱਦਾ ਪੱਤਰ", "ਪਛਾਣ ਦਾ ਸਬੂਤ", "ਗਵਾਹ"]
    },
    steps: {
      en: ["Apply online/offline", "Book slot", "Visit Registrar Office", "Get certificate"],
      hi: ["ऑनलाइन/ऑफलाइन आवेदन करें", "स्लॉट बुक करें", "रजिस्ट्रार कार्यालय जाएं", "प्रमाण पत्र प्राप्त करें"],
      pa: ["ਆਨਲਾਈਨ/ਆਫਲਾਈਨ ਅਪਲਾਈ ਕਰੋ", "ਸਲਾਟ ਬੁੱਕ ਕਰੋ", "ਰਜਿਸਟਰਾਰ ਦਫਤਰ ਜਾਓ", "ਸਰਟੀਫਿਕੇਟ ਪ੍ਰਾਪਤ ਕਰੋ"]
    },
    link: "https://serviceonline.gov.in/",
    searchKeywords: {
      en: ["marriage", "shaadi", "registry"],
      hi: ["विवाह", "शादी"],
      pa: ["ਵਿਆਹ", "ਸ਼ਾਦੀ"]
    }
  },
  {
    id: "caste-certificate",
    category: "identity",
    title: {
      en: "Caste Certificate",
      hi: "जाति प्रमाण पत्र",
      pa: "ਜਾਤੀ ਸਰਟੀਫਿਕੇਟ"
    },
    description: {
      en: "Apply for SC/ST/OBC certificate for education and job benefits.",
      hi: "शिक्षा और नौकरी के लाभ के लिए एससी/एसटी/ओबीसी प्रमाण पत्र के लिए आवेदन करें।",
      pa: "ਸਿੱਖਿਆ ਅਤੇ ਨੌਕਰੀ ਦੇ ਲਾਭਾਂ ਲਈ SC/ST/OBC ਸਰਟੀਫਿਕੇਟ ਲਈ ਅਪਲਾਈ ਕਰੋ।"
    },
    eligibility: {
      en: ["Residents belonging to reserved categories."],
      hi: ["आरक्षित श्रेणियों के निवासी।"],
      pa: ["ਰਾਖਵੀਂ ਸ਼੍ਰੇਣੀਆਂ ਨਾਲ ਸਬੰਧਤ ਨਿਵਾਸੀ।"]
    },
    documents: {
      en: ["Identity Proof", "Father's Caste Certificate", "Residence Proof"],
      hi: ["पहचान का प्रमाण", "पिता का जाति प्रमाण पत्र", "निवास प्रमाण"],
      pa: ["ਪਛਾਣ ਦਾ ਸਬੂਤ", "ਪਿਤਾ ਦਾ ਜਾਤੀ ਸਰਟੀਫਿਕੇਟ", "ਰਿਹਾਇਸ਼ ਦਾ ਸਬੂਤ"]
    },
    steps: {
      en: ["Visit ServicePlus portal", "Fill application", "Verification by Tehsildar", "Download Certificate"],
      hi: ["सर्विसप्लस पोर्टल पर जाएं", "आवेदन भरें", "तहसीलदार द्वारा सत्यापन", "प्रमाण पत्र डाउनलोड करें"],
      pa: ["ਸਰਵਿਸਪਲੱਸ ਪੋਰਟਲ 'ਤੇ ਜਾਓ", "ਐਪਲੀਕੇਸ਼ਨ ਭਰੋ", "ਤਹਿਸੀਲਦਾਰ ਦੁਆਰਾ ਵੈਰੀਫਿਕੇਸ਼ਨ", "ਸਰਟੀਫਿਕੇਟ ਡਾਊਨਲੋਡ ਕਰੋ"]
    },
    link: "https://serviceonline.gov.in/",
    searchKeywords: {
      en: ["caste", "obc", "sc", "st"],
      hi: ["जाति", "ओबीसी"],
      pa: ["ਜਾਤੀ", "OBC"]
    }
  },
  {
    id: "income-certificate",
    category: "identity",
    title: {
      en: "Income Certificate",
      hi: "आय प्रमाण पत्र",
      pa: "ਆਮਦਨ ਸਰਟੀਫਿਕੇਟ"
    },
    description: {
      en: "Proof of annual income for scholarships and government schemes.",
      hi: "छात्रवृत्ति और सरकारी योजनाओं के लिए वार्षिक आय का प्रमाण।",
      pa: "ਵਜ਼ੀਫੇ ਅਤੇ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਲਈ ਸਾਲਾਨਾ ਆਮਦਨ ਦਾ ਸਬੂਤ।"
    },
    eligibility: {
      en: ["Individuals needing income verification."],
      hi: ["आय सत्यापन की आवश्यकता वाले व्यक्ति।"],
      pa: ["ਵਿਅਕਤੀ ਜਿਨ੍ਹਾਂ ਨੂੰ ਆਮਦਨ ਦੀ ਵੈਰੀਫਿਕੇਸ਼ਨ ਦੀ ਲੋੜ ਹੈ।"]
    },
    documents: {
      en: ["Identity Proof", "Salary Slip/ITR", "Affidavit"],
      hi: ["पहचान का प्रमाण", "सैलरी स्लिप/ITR", "शपथ पत्र"],
      pa: ["ਪਛਾਣ ਦਾ ਸਬੂਤ", "ਸੈਲਰੀ ਸਲਿੱਪ/ITR", "ਹਲਫਨਾਮਾ"]
    },
    steps: {
      en: ["Apply on E-District", "Document upload", "Local verification", "Issuance"],
      hi: ["ई-डिस्ट्रिक्ट पर आवेदन करें", "दस्तावेज अपलोड", "स्थानीय सत्यापन", "जारी करना"],
      pa: ["E-District 'ਤੇ ਅਪਲਾਈ ਕਰੋ", "ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ", "ਸਥਾਨਕ ਵੈਰੀਫਿਕੇਸ਼ਨ", "ਜਾਰੀ ਕਰਨਾ"]
    },
    link: "https://serviceonline.gov.in/",
    searchKeywords: {
      en: ["income", "salary", "certificate"],
      hi: ["आय", "वेतन"],
      pa: ["ਆਮਦਨ", "ਤਨਖਾਹ"]
    }
  },
  {
    id: "ration-card",
    category: "finance",
    title: {
      en: "Ration Card",
      hi: "राशन कार्ड",
      pa: "ਰਾਸ਼ਨ ਕਾਰਡ"
    },
    description: {
      en: "Subsidized food grains through Public Distribution System.",
      hi: "सार्वजनिक वितरण प्रणाली के माध्यम से सब्सिडी वाला खाद्यान्न।",
      pa: "ਜਨਤਕ ਵੰਡ ਪ੍ਰਣਾਲੀ ਰਾਹੀਂ ਸਬਸਿਡੀ ਵਾਲਾ ਅਨਾਜ।"
    },
    eligibility: {
      en: ["BPL, AAY, and NFSA families."],
      hi: ["BPL, AAY और NFSA परिवार।"],
      pa: ["BPL, AAY ਅਤੇ NFSA ਪਰਿਵਾਰ।"]
    },
    documents: {
      en: ["Aadhaar Cards", "Income Certificate", "Residence Proof"],
      hi: ["आधार कार्ड", "आय प्रमाण पत्र", "निवास प्रमाण"],
      pa: ["ਆਧਾਰ ਕਾਰਡ", "ਆਮਦਨ ਸਰਟੀਫਿਕੇਟ", "ਰਿਹਾਇਸ਼ ਦਾ ਸਬੂਤ"]
    },
    steps: {
      en: ["Apply to Food Dept", "Field inspection", "Card issuance"],
      hi: ["खाद्य विभाग में आवेदन करें", "क्षेत्र निरीक्षण", "कार्ड जारी करना"],
      pa: ["ਫੂਡ ਵਿਭਾਗ ਨੂੰ ਅਪਲਾਈ ਕਰੋ", "ਫੀਲਡ ਇੰਸਪੈਕਸ਼ਨ", "ਕਾਰਡ ਜਾਰੀ ਕਰਨਾ"]
    },
    link: "https://nfsa.gov.in/",
    searchKeywords: {
      en: ["food", "ration"],
      hi: ["भोजन", "राशन"],
      pa: ["ਭੋਜਨ", "ਰਾਸ਼ਨ"]
    }
  },
  {
    id: "mgnrega-jobcard",
    category: "finance",
    title: {
      en: "MGNREGA Job Card",
      hi: "मनरेगा जॉब कार्ड",
      pa: "ਮਨਰੇਗਾ ਜੌਬ ਕਾਰਡ"
    },
    description: {
      en: "100 days of guaranteed wage employment in rural areas.",
      hi: "ग्रामीण क्षेत्रों में 100 दिनों के गारंटीकृत मजदूरी रोजगार।",
      pa: "ਪੇਂਡੂ ਖੇਤਰਾਂ ਵਿੱਚ 100 ਦਿਨਾਂ ਦੇ ਗਾਰੰਟੀਸ਼ੁਦਾ ਉਜਰਤ ਰੁਜ਼ਗਾਰ।"
    },
    eligibility: {
      en: ["Adult members of rural households."],
      hi: ["ग्रामीण परिवारों के वयस्क सदस्य।"],
      pa: ["ਪੇਂਡੂ ਪਰਿਵਾਰਾਂ ਦੇ ਬਾਲਗ ਮੈਂਬਰ।"]
    },
    documents: {
      en: ["Identity Proof", "Address Proof", "Photo"],
      hi: ["पहचान का प्रमाण", "पते का प्रमाण", "फोटो"],
      pa: ["ਪਛਾਣ ਦਾ ਸਬੂਤ", "ਪਤੇ ਦਾ ਸਬੂਤ", "ਫੋਟੋ"]
    },
    steps: {
      en: ["Apply at Gram Panchayat", "Verification", "Job card issuance"],
      hi: ["ग्राम पंचायत में आवेदन करें", "सत्यापन", "जॉब कार्ड जारी करना"],
      pa: ["ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਵਿੱਚ ਅਪਲਾਈ ਕਰੋ", "ਵੈਰੀਫਿਕੇਸ਼ਨ", "ਜੌਬ ਕਾਰਡ ਜਾਰੀ ਕਰਨਾ"]
    },
    link: "https://nrega.nic.in/",
    searchKeywords: {
      en: ["job", "work", "nrega"],
      hi: ["नौकरी", "काम", "मनरेगा"],
      pa: ["ਨੌਕਰੀ", "ਕੰਮ", "ਨਰੇਗਾ"]
    }
  },
  {
    id: "swamitva-scheme",
    category: "housing",
    title: {
      en: "SWAMITVA Scheme",
      hi: "स्वामित्व योजना",
      pa: "ਸਵਾਮਿਤਵਾ ਯੋਜਨਾ"
    },
    description: {
      en: "Property cards for rural homeowners for identification and credit.",
      hi: "पहचान और क्रेडिट के लिए ग्रामीण घर मालिकों के लिए संपत्ति कार्ड।",
      pa: "ਪਛਾਣ ਅਤੇ ਕ੍ਰੈਡਿਟ ਲਈ ਪੇਂਡੂ ਘਰਾਂ ਦੇ ਮਾਲਕਾਂ ਲਈ ਪ੍ਰਾਪਰਟੀ ਕਾਰਡ।"
    },
    eligibility: {
      en: ["Rural residential property owners."],
      hi: ["ग्रामीण आवासीय संपत्ति के मालिक।"],
      pa: ["ਪੇਂਡੂ ਰਿਹਾਇਸ਼ੀ ਜਾਇਦਾਦ ਦੇ ਮਾਲਕ।"]
    },
    documents: {
      en: ["Aadhaar", "Existing Land Records"],
      hi: ["आधार", "मौजूदा भूमि रिकॉर्ड"],
      pa: ["ਆਧਾਰ", "ਮੌਜੂਦਾ ਜ਼ਮੀਨੀ ਰਿਕਾਰਡ"]
    },
    steps: {
      en: ["Drone Survey", "Verification", "Property card issuance"],
      hi: ["ड्रोन सर्वेक्षण", "सत्यापन", "संपत्ति कार्ड जारी करना"],
      pa: ["ਡਰੋਨ ਸਰਵੇਖਣ", "ਵੈਰੀਫਿਕੇਸ਼ਨ", "ਪ੍ਰਾਪਰਟੀ ਕਾਰਡ ਜਾਰੀ ਕਰਨਾ"]
    },
    link: "https://svamitva.nic.in/",
    searchKeywords: {
      en: ["property", "land", "village"],
      hi: ["संपत्ति", "भूमि", "गांव"],
      pa: ["ਜਾਇਦਾਦ", "ਜ਼ਮੀਨ", "ਪਿੰਡ"]
    }
  }
];

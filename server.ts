import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// 1. Security Headers Middleware (Defense against Clickjacking, XSS, and MIME-sniffing)
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Content-Security-Policy", "default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://generativelanguage.googleapis.com https://beneficiary.nha.gov.in https://pmkisan.gov.in https://voters.eci.gov.in https://sarathi.parivahan.gov.in;");
  next();
});

// 2. Custom Memory-Efficient Rate Limiter to prevent brute-force and API key abuse
const rateLimitWindow = 60 * 1000; // 1 minute window
const rateLimitMaxRequests = 100; // 100 requests per minute
const ipRequestCounts = new Map<string, { count: number; resetTime: number }>();

function rateLimiter(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = (req.ip || req.headers['x-forwarded-for'] || 'unknown') as string;
  const now = Date.now();
  const rateLimitInfo = ipRequestCounts.get(ip);

  if (!rateLimitInfo || now > rateLimitInfo.resetTime) {
    ipRequestCounts.set(ip, { count: 1, resetTime: now + rateLimitWindow });
    next();
  } else {
    if (rateLimitInfo.count >= rateLimitMaxRequests) {
      return res.status(429).json({ error: "Too many requests. Please try again after a minute." });
    }
    rateLimitInfo.count++;
    next();
  }
}

// 3. Input Sanitization Helpers to neutralize any XSS payloads
function sanitizeString(str: any): string {
  if (typeof str !== 'string') return '';
  // Basic script and tag removal
  return str.replace(/<[^>]*>/g, '').trim();
}

app.use('/api/', rateLimiter);

// Shared Gemini client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Fallback generator functions
function getFallbackSchemes(userData: any, language: string) {
  userData = userData || {};
  const isHi = language === 'Hindi';
  const isPa = language === 'Punjabi';

  const occ = (userData.occupation || '').toLowerCase();
  const cat = (userData.category || '').toUpperCase();
  const age = parseInt(userData.age || '0', 10);

  const list: any[] = [];

  if (isHi) {
    if (occ.includes('farm') || occ.includes('kisan') || occ.includes('किसान') || occ.includes('खेती')) {
      list.push({
        name: "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)",
        description: "भारत सरकार की एक पहल जो सभी राज्यों और केंद्र शासित प्रदेशों में छोटे और सीमांत किसानों को प्रति वर्ष ₹6,000 की वित्तीय सहायता प्रदान करती है।",
        eligibilityReason: `आपके किसान (${userData.occupation}) होने के नाते आप सीधे इस योजना के लिए पात्र हैं।`,
        link: "https://pmkisan.gov.in/"
      });
    }

    if (occ.includes('student') || occ.includes('छात्र') || occ.includes('पढ़') || occ.includes('school') || occ.includes('college') || cat === 'SC' || cat === 'ST' || cat === 'OBC') {
      list.push({
        name: "पोस्ट-मैट्रिक छात्रवृत्ति योजना",
        description: "मैट्रिक या माध्यमिक शिक्षा के बाद के पाठ्यक्रमों के लिए वित्तीय सहायता, ताकि उच्च शिक्षा को बढ़ावा दिया जा सके।",
        eligibilityReason: `आपकी श्रेणी (${userData.category}) और प्रोफ़ाइल के आधार पर आप छात्रवृत्ति के हकदार हैं।`,
        link: "https://scholarships.gov.in/"
      });
    }

    if (occ.includes('business') || occ.includes('shop') || occ.includes('व्यापार') || occ.includes('दुकान') || occ.includes('self') || occ.includes('काम')) {
      list.push({
        name: "प्रधानमंत्री मुद्रा योजना (PMMY)",
        description: "गैर-कॉर्पोरेट, गैर-कृषि लघु और सूक्ष्म उद्यमों को शुरू करने या बढ़ाने के लिए ₹10 लाख तक का ऋण प्रदान करना।",
        eligibilityReason: `आपके व्यवसाय/कार्य प्रोफ़ाइल (${userData.occupation}) के लिए मुद्रा ऋण अत्यंत उपयुक्त है।`,
        link: "https://www.mudra.org.in/"
      });
    }

    if (age >= 18 && age <= 40) {
      list.push({
        name: "अटल पेंशन योजना (APY)",
        description: "असंगठित क्षेत्र के श्रमिकों के लिए न्यूनतम गारंटीकृत मासिक पेंशन योजना जो सेवानिवृत्ति के बाद वित्तीय सुरक्षा प्रदान करती है।",
        eligibilityReason: `आपकी आयु ${userData.age} वर्ष (18-40 सीमा) है, जो इस योजना के लिए बिल्कुल उपयुक्त है।`,
        link: "https://www.npscra.nsdl.co.in/"
      });
    }

    list.push({
      name: "आयुष्मान भारत (PM-JAY)",
      description: "दुनिया की सबसे बड़ी सरकारी स्वास्थ्य बीमा योजना जो प्रति परिवार प्रति वर्ष ₹5 लाख तक का मुफ्त इलाज प्रदान करती है।",
      eligibilityReason: `आपकी राज्य स्थिति (${userData.state || 'भारत'}) और वार्षिक आय प्रोफ़ाइल के तहत यह स्वास्थ्य कवर उपलब्ध है।`,
      link: "https://pmjay.gov.in/"
    });

  } else if (isPa) {
    if (occ.includes('farm') || occ.includes('kisan') || occ.includes('ਕਿਸਾਨ') || occ.includes('ਖੇਤੀ')) {
      list.push({
        name: "ਪੀਐਮ-ਕਿਸਾਨ (ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਕਿਸਾਨ ਸਨਮਾਨ ਨਿਧੀ)",
        description: "ਭਾਰਤ ਸਰਕਾਰ ਦੀ ਇੱਕ ਪਹਿਲਕਦਮੀ ਜੋ ਛੋਟੇ ਅਤੇ ਸੀਮਾਂਤ ਕਿਸਾਨਾਂ ਨੂੰ ਪ੍ਰਤੀ ਸਾਲ ₹6,000 ਦੀ ਵਿੱਤੀ ਸਹਾਇਤਾ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।",
        eligibilityReason: `ਤੁਹਾਡੇ ਕਿਸਾਨ (${userData.occupation}) ਹੋਣ ਦੇ ਨਾਤੇ ਤੁਸੀਂ ਸਿੱਧੇ ਇਸ ਯੋਜਨਾ ਲਈ ਯੋਗ ਹੋ।`,
        link: "https://pmkisan.gov.in/"
      });
    }

    if (occ.includes('student') || occ.includes('ਵਿਦਿਆਰਥੀ') || occ.includes('ਪੜ੍ਹ') || occ.includes('school') || occ.includes('college') || cat === 'SC' || cat === 'ST' || cat === 'OBC') {
      list.push({
        name: "ਪੋਸਟ-ਮੈਟ੍ਰਿਕ ਸਕਾਲਰਸ਼ਿਪ ਸਕੀਮ",
        description: "ਮੈਟ੍ਰਿਕ ਜਾਂ ਉੱਚ ਸਿੱਖਿਆ ਤੋਂ ਬਾਅਦ ਦੇ ਕੋਰਸਾਂ ਲਈ ਵਿੱਤੀ ਸਹਾਇਤਾ, ਤਾਂ ਜੋ ਪੜ੍ਹਾਈ ਨੂੰ ਬਿਨਾਂ ਰੁਕਾਵਟ ਜਾਰੀ ਰੱਖਿਆ ਜਾ ਸਕੇ।",
        eligibilityReason: `ਤੁਹਾਡੀ ਸ਼੍ਰੇਣੀ (${userData.category}) ਅਤੇ ਪ੍ਰੋਫਾਈਲ ਦੇ ਅਧਾਰ 'ਤੇ ਤੁਸੀਂ ਵਜ਼ੀਫ਼ੇ ਦੇ ਯੋਗ ਹੋ।`,
        link: "https://scholarships.gov.in/"
      });
    }

    if (occ.includes('business') || occ.includes('shop') || occ.includes('ਵਪਾਰ') || occ.includes('ਦੁਕਾਨ') || occ.includes('self') || occ.includes('ਕੰਮ')) {
      list.push({
        name: "ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਮੁਦਰਾ ਯੋਜਨਾ (PMMY)",
        description: "ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ ਅਤੇ ਸੂਖਮ ਉਦਯੋਗਾਂ ਨੂੰ ਸ਼ੁਰੂ ਕਰਨ ਜਾਂ ਵਧਾਉਣ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦਾ ਕਰਜ਼ਾ ਪ੍ਰਦਾਨ ਕਰਨਾ।",
        eligibilityReason: `ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ/ਕੰਮ ਪ੍ਰੋਫਾਈਲ (${userData.occupation}) ਲਈ ਮੁਦਰਾ ਲੋਨ ਬਹੁਤ ਲਾਭਦਾਇਕ ਹੈ।`,
        link: "https://www.mudra.org.in/"
      });
    }

    if (age >= 18 && age <= 40) {
      list.push({
        name: "ਅਟਲ ਪੈਨਸ਼ਨ ਯੋਜਨਾ (APY)",
        description: "ਅਸੰਗਠਿਤ ਖੇਤਰ ਦੇ ਕਾਮਿਆਂ ਲਈ ਘੱਟੋ-ਘੱਟ ਗਾਰੰਟੀਸ਼ੁਦਾ ਮਾਸਿਕ ਪੈਨਸ਼ਨ ਸਕੀਮ ਜੋ ਬੁਢਾਪੇ ਵਿੱਚ ਵਿੱਤੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।",
        eligibilityReason: `ਤੁਹਾਡੀ ਉਮਰ ${userData.age} ਸਾਲ (18-40 ਸੀਮਾ) ਹੈ, ਜੋ ਇਸ ਸਕੀਮ ਲਈ ਬਿਲਕੁਲ ਸਹੀ ਹੈ।`,
        link: "https://www.npscra.nsdl.co.in/"
      });
    }

    list.push({
      name: "ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ (PM-JAY)",
      description: "ਵਿਸ਼ਵ ਦੀ ਸਭ ਤੋਂ ਵੱਡੀ ਸਰਕਾਰੀ ਸਿਹਤ ਬੀਮਾ ਯੋਜਨਾ ਜੋ ਪ੍ਰਤੀ ਪਰਿਵਾਰ ਪ੍ਰਤੀ ਸਾਲ ₹5 ਲੱਖ ਤੱਕ ਦਾ ਮੁਫਤ ਇਲਾਜ ਪ੍ਰਦਾਨ ਕਰਦੀ ਹੈ।",
      eligibilityReason: `ਤੁਹਾਡੀ ਰਾਜ ਸਥਿਤੀ (${userData.state || 'ਪੰਜਾਬ'}) ਅਤੇ ਸਾਲਾਨਾ ਆਮਦਨ ਦੇ ਅਧਾਰ 'ਤੇ ਇਹ ਸਿਹਤ ਕਵਰ ਉਪਲਬਧ ਹੈ।`,
      link: "https://pmjay.gov.in/"
    });

  } else {
    if (occ.includes('farm') || occ.includes('kisan') || occ.includes('farmer') || occ.includes('agriculture')) {
      list.push({
        name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
        description: "An initiative by the Government of India that provides up to ₹6,000 per year in three equal installments to small and marginal farmers.",
        eligibilityReason: `As a farmer (${userData.occupation}), you qualify directly for this income support.`,
        link: "https://pmkisan.gov.in/"
      });
    }

    if (occ.includes('student') || occ.includes('study') || occ.includes('college') || occ.includes('school') || cat === 'SC' || cat === 'ST' || cat === 'OBC') {
      list.push({
        name: "Post-Matric Scholarship Scheme",
        description: "Financial assistance for post-matriculation or post-secondary courses to support higher education for eligible students.",
        eligibilityReason: `Based on your category (${userData.category}) and profile, you qualify for post-matric financial support.`,
        link: "https://scholarships.gov.in/"
      });
    }

    if (occ.includes('business') || occ.includes('shop') || occ.includes('self') || occ.includes('merchant') || occ.includes('trade')) {
      list.push({
        name: "Pradhan Mantri Mudra Yojana (PMMY)",
        description: "Provides loans up to ₹10 Lakh to non-corporate, non-farm small/micro enterprises to help start or expand business.",
        eligibilityReason: `Your business/occupation profile (${userData.occupation}) makes you eligible for customized Mudra loan categories.`,
        link: "https://www.mudra.org.in/"
      });
    }

    if (age >= 18 && age <= 40) {
      list.push({
        name: "Atal Pension Yojana (APY)",
        description: "A pension scheme for citizens of India focused on the unorganized sector workers, offering guaranteed minimum pension of ₹1,000 to ₹5,000 after 60.",
        eligibilityReason: `Your age of ${userData.age} is within the required 18 to 40 age group for subscription.`,
        link: "https://www.npscra.nsdl.co.in/"
      });
    }

    list.push({
      name: "Ayushman Bharat (PM-JAY)",
      description: "The largest health assurance scheme in the world aiming to provide a health cover of ₹5 lakhs per family per year for secondary/tertiary hospitalization.",
      eligibilityReason: `Based on your residency in ${userData.state || 'India'} and income range, you are eligible for cashless health coverage.`,
      link: "https://pmjay.gov.in/"
    });
  }

  return list.slice(0, 4);
}

function getFallbackSteps(title: string, steps: any[], targetLangName: string) {
  const isHi = targetLangName === 'Hindi';
  const isPa = targetLangName === 'Punjabi';

  const defaultSteps = steps || [
    { title: "Visit Portal", details: "Go to the official website of the scheme." },
    { title: "Fill Details", details: "Enter your Aadhaar, age, state and income details accurately." },
    { title: "Upload Documents", details: "Upload soft copies of mandatory files." },
    { title: "Submit", details: "Review your application form and submit." }
  ];

  return defaultSteps.map((step: any, index: number) => {
    let sTitle = step.title || `Step ${index + 1}`;
    let sDetails = step.details || '';

    if (isHi) {
      if (sTitle.toLowerCase().includes('visit') || sTitle.toLowerCase().includes('portal')) {
        sTitle = "आधिकारिक पोर्टल पर जाएं";
        sDetails = "योजना की आधिकारिक सरकारी वेबसाइट पर जाएं और आवश्यक दिशा-निर्देशों को ध्यान से पढ़ें।";
      } else if (sTitle.toLowerCase().includes('fill') || sTitle.toLowerCase().includes('form')) {
        sTitle = "आवेदन पत्र भरें";
        sDetails = "अपने व्यक्तिगत विवरण जैसे कि आधार नंबर, आयु, राज्य और आय की जानकारी ध्यानपूर्वक दर्ज करें।";
      } else if (sTitle.toLowerCase().includes('document') || sTitle.toLowerCase().includes('upload')) {
        sTitle = "दस्तावेज अपलोड करें";
        sDetails = "अपने सहायक दस्तावेजों (जैसे आय प्रमाण पत्र, आधार कार्ड, श्रेणी प्रमाण पत्र) की स्कैन कॉपी अपलोड करें।";
      } else if (sTitle.toLowerCase().includes('submit') || sTitle.toLowerCase().includes('apply')) {
        sTitle = "आवेदन जमा करें";
        sDetails = "अपने भरे हुए विवरणों की जांच करें, 'सबमिट' बटन पर क्लिक करें और भविष्य के संदर्भ के लिए रसीद प्रिंट करें।";
      } else {
        sTitle = `चरण ${index + 1}: ${sTitle}`;
        sDetails = `${sDetails} - कृपया आधिकारिक पोर्टल पर जाकर इसे पूरा करें।`;
      }
    } else if (isPa) {
      if (sTitle.toLowerCase().includes('visit') || sTitle.toLowerCase().includes('portal')) {
        sTitle = "ਅਧਿਕਾਰਤ ਪੋਰਟਲ 'ਤੇ ਜਾਓ";
        sDetails = "ਯੋਜਨਾ ਦੀ ਅਧਿਕਾਰਤ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ 'ਤੇ ਜਾਓ ਅਤੇ ਦਿੱਤੇ ਗਏ ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼ਾਂ ਨੂੰ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ।";
      } else if (sTitle.toLowerCase().includes('fill') || sTitle.toLowerCase().includes('form')) {
        sTitle = "ਬੇਨਤੀ ਫਾਰਮ ਭਰੋ";
        sDetails = "ਆਪਣੇ ਨਿੱਜੀ ਵੇਰਵੇ ਜਿਵੇਂ ਕਿ ਆਧਾਰ ਨੰਬਰ, ਉਮਰ, ਰਾਜ ਅਤੇ ਆਮਦਨ ਦੀ ਜਾਣਕਾਰੀ ਧਿਆਨ ਨਾਲ ਦਰਜ ਕਰੋ।";
      } else if (sTitle.toLowerCase().includes('document') || sTitle.toLowerCase().includes('upload')) {
        sTitle = "ਦਸਤਾਵੇਜ਼ ਅੱਪਲੋਡ ਕਰੋ";
        sDetails = "ਆਪਣੇ ਸਹਾਇਕ ਦਸਤਾਵੇਜ਼ਾਂ (ਜਿਵੇਂ ਆਮਦਨ ਪ੍ਰਮਾਣ ਪੱਤਰ, ਆਧਾਰ ਕਾਰਡ, ਸ਼੍ਰੇਣੀ ਸਰਟੀਫਿਕੇਟ) ਦੀਆਂ ਸਕੈਨ ਕੀਤੀਆਂ ਕਾਪੀਆਂ ਅੱਪਲੋਡ ਕਰੋ।";
      } else if (sTitle.toLowerCase().includes('submit') || sTitle.toLowerCase().includes('apply')) {
        sTitle = "ਬਿਨੈ-ਪੱਤਰ ਜਮ੍ਹ ਕਰੋ";
        sDetails = "ਆਪਣੇ ਭਰੇ ਹੋਏ ਵੇਰਵਿਆਂ ਦੀ ਜਾਂਚ ਕਰੋ, 'ਸਬਮਿਟ' ਬਟਨ 'ਤੇ ਕਲਿੱਕ ਕਰੋ ਅਤੇ ਭਵਿੱਖ ਦੇ ਹਵਾਲੇ ਲਈ ਰਸੀਦ ਪ੍ਰਿੰਟ ਕਰੋ।";
      } else {
        sTitle = `ਕਦਮ ${index + 1}: ${sTitle}`;
        sDetails = `${sDetails} - ਕਿਰਪਾ ਕਰਕੇ ਅਧਿਕਾਰਤ ਪੋਰਟਲ 'ਤੇ ਜਾ ਕੇ ਇਸਨੂੰ ਪੂਰਾ ਕਰੋ।`;
      }
    } else {
      if (sTitle.toLowerCase().includes('visit') || sTitle.toLowerCase().includes('portal')) {
        sTitle = "Visit Official Portal";
        sDetails = "Navigate to the official government website of the scheme and review the user manual.";
      } else if (sTitle.toLowerCase().includes('fill') || sTitle.toLowerCase().includes('form')) {
        sTitle = "Fill out Application Form";
        sDetails = "Provide your personal details including Aadhaar number, age, state, and income accurately.";
      } else if (sTitle.toLowerCase().includes('document') || sTitle.toLowerCase().includes('upload')) {
        sTitle = "Upload Supporting Documents";
        sDetails = "Scan and upload copies of required certificates (Income certificate, Aadhaar, Caste certificate, etc.).";
      } else if (sTitle.toLowerCase().includes('submit') || sTitle.toLowerCase().includes('apply')) {
        sTitle = "Verify and Submit";
        sDetails = "Review your application, accept the declaration, hit the 'Submit' button, and print the acknowledgement receipt.";
      } else {
        sTitle = `Step ${index + 1}: ${sTitle}`;
        sDetails = `${sDetails} - Please complete this step on the official portal.`;
      }
    }

    return {
      stepNumber: index + 1,
      title: sTitle,
      details: sDetails
    };
  });
}

// API routes
app.post("/api/chat", async (req, res) => {
  const message = sanitizeString(req.body.message);
  const language = sanitizeString(req.body.language) || 'English';
  const history = req.body.history || [];
  try {
    
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not defined. Using local fallback chat response.");
      const isHi = language === 'Hindi';
      const isPa = language === 'Punjabi';
      let text = "Welcome! I am your Smart Bharat assistant. How can I help you today with government schemes, documentation, or civic services?";
      if (isHi) {
        text = "स्वागत है! मैं आपका स्मार्ट भारत सहायक हूँ। आज मैं सरकारी योजनाओं, आवश्यक दस्तावेजों या नागरिक सेवाओं के बारे में आपकी कैसे सहायता कर सकता हूँ?";
      } else if (isPa) {
        text = "ਜੀ ਆਇਆਂ ਨੂੰ! ਮੈਂ ਤੁਹਾਡਾ ਸਮਾਰਟ ਭਾਰਤ ਸਹਾਇਕ ਹਾਂ। ਅੱਜ ਮੈਂ ਸਰਕਾਰੀ ਸਕੀਮਾਂ, ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਜਾਂ ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ ਬਾਰੇ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?";
      }
      return res.json({ text });
    }

    const systemInstruction = `You are Smart Bharat's civic assistant. Answer questions about Indian government schemes, documents required (Aadhaar, PAN, ration card, birth certificate, etc.), how to report civic issues, and how to use this app. 
    Keep answers simple and step-by-step, and mention which in-app section can help further. If unsure, say so honestly and suggest the official portal.
    CRITICAL: Respond ENTIRELY in ${language}. Do not use English words except for proper nouns/scheme names with no standard translation. Maintain a formal, respectful, professional government-service tone.`;

    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
      },
      history: history || [],
    });

    const response = await chat.sendMessage({ message });
    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Error:", error);
    const isHi = language === 'Hindi';
    const isPa = language === 'Punjabi';
    let text = "Welcome! I am your Smart Bharat assistant. How can I help you today with government schemes, documentation, or civic services?";
    if (isHi) {
      text = "स्वागत है! मैं आपका स्मार्ट भारत सहायक हूँ। आज मैं सरकारी योजनाओं, आवश्यक दस्तावेजों या नागरिक सेवाओं के बारे में आपकी कैसे सहायता कर सकता हूँ?";
    } else if (isPa) {
      text = "ਜੀ ਆਇਆਂ ਨੂੰ! ਮੈਂ ਤੁਹਾਡਾ ਸਮਾਰਟ ਭਾਰਤ ਸਹਾਇਕ ਹਾਂ। ਅੱਜ ਮੈਂ ਸਰਕਾਰੀ ਸਕੀਮਾਂ, ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਜਾਂ ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ ਬਾਰੇ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?";
    }
    res.json({ text });
  }
});

app.post("/api/recommend-schemes", async (req, res) => {
  const language = sanitizeString(req.body.language) || 'English';
  const rawUserData = req.body.userData || {};
  const userData = {
    age: sanitizeString(rawUserData.age),
    occupation: sanitizeString(rawUserData.occupation),
    income: sanitizeString(rawUserData.income),
    state: sanitizeString(rawUserData.state),
    category: sanitizeString(rawUserData.category)
  };
  try {
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not defined. Using local fallback recommendations.");
      return res.json(getFallbackSchemes(userData, language));
    }
    
    const prompt = `Based on the following user profile, recommend 3-5 relevant Indian government schemes. 
    User Profile:
    - Age: ${userData.age}
    - Occupation: ${userData.occupation}
    - Income: ${userData.income}
    - State: ${userData.state}
    - Category: ${userData.category}

    Provide the results in a JSON array of objects with fields: "name", "description", "eligibilityReason", "link".
    Respond ENTIRELY in ${language}.
    Eligibility reasoning should be simple and clear.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `You are a government scheme expert. Respond ENTIRELY in ${language}. Format the output as a valid JSON array.`,
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "[]";
    try {
      res.json(JSON.parse(text));
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError, "Original text:", text);
      res.json(getFallbackSchemes(userData, language));
    }
  } catch (error: any) {
    console.error("Gemini Error:", error);
    res.json(getFallbackSchemes(userData, language));
  }
});

app.post("/api/detailed-steps", async (req, res) => {
  const title = sanitizeString(req.body.title);
  const description = sanitizeString(req.body.description);
  const language = sanitizeString(req.body.language);
  const steps = Array.isArray(req.body.steps) ? req.body.steps.map((s: any) => ({
    title: sanitizeString(s.title),
    details: sanitizeString(s.details)
  })) : [];

  const targetLangName = language === 'hi' ? 'Hindi' : language === 'pa' ? 'Punjabi' : 'English';
  try {
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not defined. Using local fallback steps.");
      return res.json(getFallbackSteps(title, steps, targetLangName));
    }

    const systemInstruction = `You are a warm, helpful, and highly encouraging Indian government civic guide. Your goal is to explain a short list of technical steps for a government service in very simple, detailed, and reassuring language that a common, non-tech-savvy citizen can understand.
    For each step, explain exactly:
    1. WHAT they need to do.
    2. WHERE they need to go (which link or physical office, e.g. "myaadhaar.uidai.gov.in" or "Post Office").
    3. HOW they can do it (e.g. click "Update Aadhaar", enter OTP, etc.).
    4. Safety or helpful tips (e.g. keep your registered phone nearby, don't share passwords).
    
    CRITICAL:
    - Respond ENTIRELY in ${targetLangName}. Do NOT use difficult English words without explaining them in ${targetLangName}.
    - Format your output strictly as a JSON array of objects, where each object has "stepNumber" (number), "title" (string, simple translation of the step), and "details" (string, the rich detailed explanation in extremely simple words).
    - Provide exactly one object for each of the ${steps?.length || 4} steps in the exact order.`;

    const prompt = `Service: ${title}
    Description: ${description}
    Brief steps to expand:
    ${JSON.stringify(steps)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              details: { type: Type.STRING }
            },
            required: ["stepNumber", "title", "details"]
          }
        }
      }
    });

    const text = response.text || "[]";
    res.json(JSON.parse(text));
  } catch (error: any) {
    console.error("Gemini detailed-steps Error:", error);
    res.json(getFallbackSteps(title, steps, targetLangName));
  }
});

// Vite middleware for development
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupServer();

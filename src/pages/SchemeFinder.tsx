import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, ArrowRight, Loader2, CheckCircle, ExternalLink, Sparkles, RefreshCw, Sparkle, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

interface RecommendedScheme {
  name: string;
  description: string;
  eligibilityReason: string;
  link: string;
}

export const SchemeFinder: React.FC = () => {
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<RecommendedScheme[]>([]);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  
  const [userData, setUserData] = useState({
    age: '',
    occupation: '',
    income: '',
    state: '',
    category: ''
  });

  const [stateSearch, setStateSearch] = useState('');
  const [isAgeOpen, setIsAgeOpen] = useState(false);
  const [isStateOpen, setIsStateOpen] = useState(false);

  const ageDropdownRef = useRef<HTMLDivElement>(null);
  const stateDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ageDropdownRef.current && !ageDropdownRef.current.contains(event.target as Node)) {
        setIsAgeOpen(false);
      }
      if (stateDropdownRef.current && !stateDropdownRef.current.contains(event.target as Node)) {
        setIsStateOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
    "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", 
    "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", 
    "Lakshadweep", "Puducherry"
  ];

  const categoriesData = [
    { id: 'General', labels: { en: 'General', hi: 'सामान्य', pa: 'ਜਨਰਲ' } },
    { id: 'SC', labels: { en: 'SC', hi: 'अनुसूचित जाति (SC)', pa: 'ਐਸਸੀ (SC)' } },
    { id: 'ST', labels: { en: 'ST', hi: 'अनुसूचित जनजाति (ST)', pa: 'ਐਸਟੀ (ST)' } },
    { id: 'OBC', labels: { en: 'OBC', hi: 'ओबीसी (OBC)', pa: 'ਓਬੀਸੀ (OBC)' } }
  ];

  const ageOptions = Array.from({ length: 63 }, (_, i) => (i + 18).toString()); // 18 to 80

  const filteredStates = indianStates.filter(st => 
    st.toLowerCase().includes(stateSearch.toLowerCase())
  );

  const placeholders = {
    en: {
      age: "Select your age",
      occupation: "e.g., Farmer, Student, Shopkeeper",
      income: "e.g., ₹2,50,000 (annual income)",
      state: "Select state in India",
      category: "Select Category"
    },
    hi: {
      age: "अपनी उम्र चुनें",
      occupation: "जैसे, किसान, छात्र, दुकानदार",
      income: "जैसे, ₹2,50,000 (वार्षिक आय)",
      state: "भारत में राज्य चुनें",
      category: "श्रेणी चुनें"
    },
    pa: {
      age: "ਆਪਣੀ ਉਮਰ ਚੁਣੋ",
      occupation: "ਜਿਵੇਂ, ਕਿਸਾਨ, ਵਿਦਿਆਰਥੀ, ਦੁਕਾਨਦਾਰ",
      income: "ਜਿਵੇਂ, ₹2,50,000 (ਸਾਲਾਨਾ ਆਮਦਨ)",
      state: "ਭਾਰਤ ਵਿੱਚ ਰਾਜ ਚੁਣੋ",
      category: "ਸ਼੍ਰੇਣੀ ਚੁਣੋ"
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!userData.age || !userData.occupation || !userData.income || !userData.state || !userData.category) {
      setError(language === 'en' ? 'Please fill out all the fields' : language === 'hi' ? 'कृपया सभी फ़ील्ड भरें' : 'ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਖੇਤਰ ਭਰੋ');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/recommend-schemes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userData,
          language: language === 'hi' ? 'Hindi' : language === 'pa' ? 'Punjabi' : 'English'
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch recommendations');
      }

      const data = await response.json();
      
      if (Array.isArray(data)) {
        setResults(data);
        // Scroll to results beautifully
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (error) {
      console.error(error);
      setError('Something went wrong while finding schemes. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUserData({
      age: '',
      occupation: '',
      income: '',
      state: '',
      category: ''
    });
    setResults([]);
    setError(null);
    setStateSearch('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-accent/20 border border-accent/40 px-3 py-1 rounded-full mb-2">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span className="text-[10px] font-black text-accent uppercase tracking-wider">AI Powered</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-black text-primary-dark tracking-tight">{t('schemes.title')}</h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto">{t('schemes.subtitle')}</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        {/* Banner header for the form */}
        <div className="bg-primary-dark p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkle className="w-5 h-5 text-accent animate-spin" style={{ animationDuration: '8s' }} />
            <h2 className="text-sm font-black uppercase tracking-widest text-white">
              {language === 'en' ? 'Eligibility Profile' : language === 'hi' ? 'पात्रता प्रोफ़ाइल' : 'ਪਾਤਰਤਾ ਪ੍ਰੋਫਾਈਲ'}
            </h2>
          </div>
        </div>

        {/* Unified Form */}
        <form onSubmit={handleFormSubmit} className="p-6 md:p-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Age Dropdown */}
            <div className="space-y-2 text-left md:col-span-1" ref={ageDropdownRef}>
              <label htmlFor="age" className="block text-xs font-black text-primary-dark uppercase tracking-wider">
                {t('schemes.quiz.age')} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <button
                  type="button"
                  id="age"
                  aria-haspopup="listbox"
                  aria-expanded={isAgeOpen}
                  aria-label={t('schemes.quiz.age')}
                  onClick={() => setIsAgeOpen(!isAgeOpen)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-accent outline-none text-slate-900 font-bold text-sm transition-all text-left flex justify-between items-center cursor-pointer"
                >
                  <span className={userData.age ? "text-slate-900 font-bold" : "text-slate-500 font-normal"}>
                    {userData.age ? userData.age : placeholders[language].age}
                  </span>
                  <ChevronDown className={cn("w-4 h-4 text-slate-500 transition-transform duration-250", isAgeOpen && "rotate-180")} />
                </button>
                
                <AnimatePresence>
                  {isAgeOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg z-30 max-h-56 overflow-y-auto"
                    >
                      {ageOptions.map((ageOption) => (
                        <button
                          key={ageOption}
                          type="button"
                          onClick={() => {
                            setUserData({ ...userData, age: ageOption });
                            setIsAgeOpen(false);
                          }}
                          className={cn(
                            "w-full text-left px-4 py-2 text-xs font-bold transition-all border-b border-slate-50 last:border-b-0 cursor-pointer hover:bg-slate-50",
                            userData.age === ageOption ? "bg-accent/15 text-primary-dark font-black" : "text-slate-700"
                          )}
                        >
                          {ageOption}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* 2. Occupation Input */}
            <div className="space-y-2 text-left md:col-span-1">
              <label htmlFor="occupation" className="block text-xs font-black text-primary-dark uppercase tracking-wider">
                {t('schemes.quiz.occupation')} <span className="text-rose-500">*</span>
              </label>
              <input
                id="occupation"
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-accent outline-none text-slate-900 font-bold text-sm transition-all placeholder:text-slate-500"
                placeholder={placeholders[language].occupation}
                value={userData.occupation}
                onChange={(e) => setUserData({ ...userData, occupation: e.target.value })}
              />
            </div>

            {/* 3. Income Input */}
            <div className="space-y-2 text-left md:col-span-1">
              <label htmlFor="income" className="block text-xs font-black text-primary-dark uppercase tracking-wider">
                {t('schemes.quiz.income')} <span className="text-rose-500">*</span>
              </label>
              <input
                id="income"
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-accent outline-none text-slate-900 font-bold text-sm transition-all placeholder:text-slate-500"
                placeholder={placeholders[language].income}
                value={userData.income}
                onChange={(e) => setUserData({ ...userData, income: e.target.value })}
              />
            </div>

            {/* 4. Category Radio Buttons (Smaller & Side-by-side with Income Input) */}
            <div className="space-y-2 text-left md:col-span-1">
              <label className="block text-xs font-black text-primary-dark uppercase tracking-wider">
                {t('schemes.quiz.category')} <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {categoriesData.map((cat) => {
                  const isSelected = userData.category.toLowerCase() === cat.id.toLowerCase();
                  return (
                    <label
                      key={cat.id}
                      className={cn(
                        "flex items-center gap-1.5 px-2 py-2 rounded-lg border transition-all cursor-pointer relative select-none",
                        isSelected 
                          ? "bg-accent/10 border-accent text-primary-dark font-black shadow-xs" 
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100/50"
                      )}
                    >
                      <input
                        type="radio"
                        name="category"
                        value={cat.id}
                        checked={isSelected}
                        onChange={() => setUserData({ ...userData, category: cat.id })}
                        className="sr-only"
                      />
                      <div className={cn(
                        "w-2.5 h-2.5 rounded-full border flex items-center justify-center shrink-0 transition-all",
                        isSelected ? "border-accent bg-accent text-primary-dark" : "border-slate-300"
                      )}>
                        {isSelected && (
                          <div className="w-1 h-1 rounded-full bg-primary-dark" />
                        )}
                      </div>
                      <span className="text-[10px] tracking-tight leading-none font-bold">{cat.labels[language]}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 5. State Dropdown (Full width, positioned at the BOTTOM) */}
            <div className="space-y-2 text-left md:col-span-2" ref={stateDropdownRef}>
              <label htmlFor="state" className="block text-xs font-black text-primary-dark uppercase tracking-wider">
                {t('schemes.quiz.state')} <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <button
                  type="button"
                  id="state"
                  aria-haspopup="listbox"
                  aria-expanded={isStateOpen}
                  aria-label={t('schemes.quiz.state')}
                  onClick={() => setIsStateOpen(!isStateOpen)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-accent outline-none text-slate-900 font-bold text-sm transition-all text-left flex justify-between items-center cursor-pointer"
                >
                  <span className={userData.state ? "text-slate-900 font-bold" : "text-slate-500 font-normal"}>
                    {userData.state || placeholders[language].state}
                  </span>
                  <ChevronDown className={cn("w-4 h-4 text-slate-500 transition-transform duration-250", isStateOpen && "rotate-180")} />
                </button>
                
                <AnimatePresence>
                  {isStateOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg z-30 overflow-hidden flex flex-col"
                    >
                      <div className="p-2 border-b border-slate-100 bg-slate-50 shrink-0">
                        <input
                          type="text"
                          placeholder={language === 'en' ? "Search state..." : language === 'hi' ? "राज्य खोजें..." : "ਰਾਜ ਖੋਜੋ..."}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs outline-none focus:ring-1 focus:ring-accent font-medium text-slate-900 bg-white"
                          value={stateSearch}
                          onChange={(e) => setStateSearch(e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          id="state-search-input"
                        />
                      </div>
                      <div className="max-h-56 overflow-y-auto">
                        {filteredStates.length > 0 ? (
                          filteredStates.map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => {
                                setUserData({ ...userData, state: st });
                                setIsStateOpen(false);
                                setStateSearch('');
                              }}
                              className={cn(
                                "w-full text-left px-4 py-2.5 text-xs font-bold transition-all border-b border-slate-50 last:border-b-0 cursor-pointer hover:bg-slate-50",
                                userData.state === st ? "bg-accent/15 text-primary-dark font-black" : "text-slate-700"
                              )}
                            >
                              {st}
                            </button>
                          ))
                        ) : (
                          <div className="p-3 text-center text-xs text-slate-500 font-bold">
                            {language === 'en' ? "No states found" : language === 'hi' ? "कोई राज्य नहीं मिला" : "ਕੋਈ ਰਾਜ ਨਹੀਂ ਮਿਲਿਆ"}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-4 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all cursor-pointer"
            >
              {language === 'en' ? 'Clear Profile' : language === 'hi' ? 'प्रोफ़ाइल साफ़ करें' : 'ਪ੍ਰੋਫਾਈਲ ਸਾਫ਼ ਕਰੋ'}
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-white hover:bg-slate-50 border-2 border-primary-dark/20 text-primary-dark font-black text-sm py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
              id="quiz-submit-btn"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-primary-dark" />
                  <span>{t('assistant.loading')}</span>
                </>
              ) : (
                <>
                  <span>{t('schemes.quiz.findSchemes')}</span>
                  <ArrowRight className="w-4 h-4 text-primary-dark" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Error Output */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-100 p-6 rounded-2xl text-center space-y-2"
        >
          <p className="text-red-700 font-bold text-sm">{error}</p>
        </motion.div>
      )}

      {/* Results Section */}
      <div ref={resultsRef} className="pt-2">
        <AnimatePresence>
          {results.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div>
                  <h2 className="text-sm font-black text-primary-dark uppercase tracking-widest">{t('schemes.results.title')}</h2>
                  <p className="text-xs text-slate-500">
                    {language === 'en' 
                      ? `Found ${results.length} matched schemes for your profile.` 
                      : language === 'hi' 
                      ? `आपकी प्रोफ़ाइल के लिए ${results.length} मिलान योजनाएं मिलीं।`
                      : `ਤੁਹਾਡੀ ਪ੍ਰੋਫਾਈਲ ਲਈ ${results.length} ਮੇਲ ਖਾਂਦੀਆਂ ਯੋਜਨਾਵਾਂ ਮਿਲੀਆਂ।`}
                  </p>
                </div>
                <button 
                  onClick={handleReset} 
                  className="text-[10px] font-black text-primary-dark bg-accent hover:bg-amber-400 px-4 py-2 rounded-xl transition-all uppercase tracking-widest shadow-sm cursor-pointer"
                >
                  {t('schemes.results.retake')}
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((scheme, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md space-y-4 group hover:border-accent transition-all flex flex-col justify-between"
                    id={`scheme-result-${i}`}
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <div className="px-2.5 py-0.5 bg-accent/25 text-primary-dark text-[9px] font-black rounded uppercase tracking-widest w-fit border border-accent/40">
                            {t('schemes.results.recommended')}
                          </div>
                          <h3 className="font-display font-bold text-lg text-primary-dark group-hover:text-accent transition-colors leading-snug">{scheme.name}</h3>
                        </div>
                        <a 
                          href={scheme.link} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="p-3 bg-slate-50 rounded-xl text-primary-dark hover:bg-warm hover:scale-115 transition-all border border-slate-200 shadow-sm cursor-pointer"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      <p className="text-slate-600 text-xs leading-relaxed">{scheme.description}</p>
                    </div>

                    <div className="p-4 bg-warm border border-orange-100 rounded-2xl space-y-1.5 mt-2">
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{t('schemes.results.reason')}</p>
                      <p className="text-xs text-slate-800 font-bold leading-relaxed">{scheme.eligibilityReason}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { useLanguage } from '../LanguageContext';
import { servicesData } from '../data';
import { preloadedDetailedSteps } from '../detailedStepsData';
import { 
  Search, 
  ExternalLink, 
  ChevronRight, 
  FileText, 
  CheckCircle, 
  X, 
  Sparkles,
  Fingerprint, 
  CreditCard, 
  UserCheck, 
  Award, 
  Globe, 
  HeartPulse, 
  Sprout, 
  ShieldCheck, 
  Lock, 
  Coins, 
  TrendingUp, 
  Landmark as BankIcon, 
  Home as HomeIcon, 
  Baby, 
  Heart, 
  Scale, 
  Wheat, 
  Briefcase, 
  MapPin 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Services: React.FC = () => {
  const { t, language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = [
    { id: 'all', label: t('services.categories.all') },
    { id: 'identity', label: t('services.categories.identity') },
    { id: 'health', label: t('services.categories.health') },
    { id: 'finance', label: t('services.categories.finance') },
    { id: 'housing', label: t('services.categories.housing') },
  ];

  const localText = {
    en: {
      stepByStepGuide: "Step-by-Step Guide",
      viewDetails: "View Details & Guide",
      close: "Close",
      selectCategory: "Select Category",
    },
    hi: {
      stepByStepGuide: "चरण-दर-चरण मार्गदर्शिका",
      viewDetails: "विवरण और मार्गदर्शिका देखें",
      close: "बंद करें",
      selectCategory: "श्रेणी चुनें",
    },
    pa: {
      stepByStepGuide: "ਕਦਮ-ਦਰ-ਕਦਮ ਮਾਰਗਦਰਸ਼ਕ",
      viewDetails: "ਵੇਰਵੇ ਅਤੇ ਮਾਰਗਦਰਸ਼ਕ ਦੇਖੋ",
      close: "ਬੰਦ ਕਰੋ",
      selectCategory: "ਸ਼੍ਰੇਣੀ ਚੁਣੋ",
    }
  };

  const filteredServices = useMemo(() => {
    return servicesData.filter(s => {
      const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
      const matchesSearch = 
        s.title[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.description[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.searchKeywords[language].some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, activeCategory, language]);

  const currentService = useMemo(() => {
    return servicesData.find(s => s.id === selectedServiceId);
  }, [selectedServiceId]);

  const getServiceIcon = (id: string) => {
    const props = { className: "absolute -right-4 -bottom-4 w-32 h-32 text-slate-150 opacity-10 -rotate-12 pointer-events-none group-hover:scale-110 group-hover:opacity-15 transition-all duration-500" };
    switch (id) {
      case 'aadhaar-update': return <Fingerprint {...props} />;
      case 'pan-card': return <CreditCard {...props} />;
      case 'voter-id': return <UserCheck {...props} />;
      case 'driving-license': return <Award {...props} />;
      case 'passport-seva': return <Globe {...props} />;
      case 'ayushman-bharat': return <HeartPulse {...props} />;
      case 'pm-kisan': return <Sprout {...props} />;
      case 'e-shram': return <ShieldCheck {...props} />;
      case 'digilocker': return <Lock {...props} />;
      case 'sukanya-samriddhi': return <Coins {...props} />;
      case 'atal-pension': return <TrendingUp {...props} />;
      case 'mudra-loan': return <BankIcon {...props} />;
      case 'pm-awas-yojana': return <HomeIcon {...props} />;
      case 'birth-certificate': return <Baby {...props} />;
      case 'marriage-certificate': return <Heart {...props} />;
      case 'caste-certificate': return <Scale {...props} />;
      case 'income-certificate': return <FileText {...props} />;
      case 'ration-card': return <Wheat {...props} />;
      case 'mgnrega-jobcard': return <Briefcase {...props} />;
      case 'swamitva-scheme': return <MapPin {...props} />;
      default: return <FileText {...props} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-display font-bold text-primary-dark">{t('services.title')}</h1>
        <p className="text-slate-600 text-sm max-w-2xl mx-auto">{t('services.subtitle')}</p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder={t('services.searchPlaceholder')}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-200 shadow-sm focus:ring-2 focus:ring-accent outline-none text-sm transition-all text-primary-dark placeholder:text-slate-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="services-search"
          />
        </div>

        {/* Desktop category tabs */}
        <div className="hidden md:flex gap-2 w-auto shrink-0">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all border cursor-pointer",
                activeCategory === cat.id
                  ? "bg-primary-dark text-white border-primary-dark shadow-md"
                  : "bg-white text-slate-700 border-slate-200 hover:border-accent"
              )}
              id={`cat-btn-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Mobile category dropdown */}
        <div className="relative w-full md:hidden">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-bold text-primary-dark cursor-pointer focus:ring-2 focus:ring-accent outline-none"
            id="mobile-category-dropdown-trigger"
          >
            <span>{categories.find(c => c.id === activeCategory)?.label || t('services.categories.all')}</span>
            <ChevronRight className={cn("w-4 h-4 text-slate-500 transition-transform duration-200", isDropdownOpen ? "rotate-90" : "rotate-0")} />
          </button>
          
          <AnimatePresence>
            {isDropdownOpen && (
              <>
                {/* Click outside backdrop to close */}
                <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
                
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-lg z-20 overflow-hidden"
                >
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setIsDropdownOpen(false);
                      }}
                      className={cn(
                        "w-full text-left px-4 py-3 text-sm font-bold transition-all border-b border-slate-50 last:border-b-0 cursor-pointer",
                        activeCategory === cat.id
                          ? "bg-warm text-primary-dark font-black"
                          : "text-slate-700 hover:bg-slate-50"
                      )}
                      id={`mobile-cat-option-${cat.id}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.length > 0 ? (
          filteredServices.map(service => (
            <motion.div
              key={service.id}
              layoutId={`service-card-container-${service.id}`}
              onClick={() => setSelectedServiceId(service.id)}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between transition-all hover:border-accent hover:shadow-lg cursor-pointer group relative overflow-hidden min-h-[220px]"
              id={`service-card-${service.id}`}
            >
              {/* Service Logo watermark background */}
              {getServiceIcon(service.id)}

              {/* Category tag */}
              <div className="flex justify-between items-start mb-4 relative z-10">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  service.category === 'identity' && "bg-blue-50 text-blue-600 border border-blue-100",
                  service.category === 'health' && "bg-green-50 text-green-600 border border-green-100",
                  service.category === 'finance' && "bg-amber-50 text-amber-600 border border-amber-100",
                  service.category === 'housing' && "bg-purple-50 text-purple-600 border border-purple-100"
                )}>
                  {t(`services.categories.${service.category}`)}
                </span>
              </div>

              <div className="space-y-2 flex-1 mb-6 relative z-10">
                <h3 className="font-display font-bold text-lg text-primary-dark group-hover:text-accent transition-colors">
                  {service.title[language]}
                </h3>
                <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed max-w-[85%]">
                  {service.description[language]}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto relative z-10 bg-white/70 backdrop-blur-[2px] rounded-b-xl">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  {(preloadedDetailedSteps[service.id]?.[language] || service.steps[language]).length} {language === 'en' ? 'Steps' : language === 'hi' ? 'चरण' : 'ਕਦਮ'}
                </span>
                <span className="text-xs font-bold text-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  {localText[language].viewDetails}
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full p-16 text-center bg-white rounded-3xl border border-dashed border-slate-200">
            <FileText className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-700 text-sm font-bold">{t('services.noResults')}</p>
          </div>
        )}
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedServiceId && currentService && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedServiceId(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
            >
              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden relative"
                id="service-detail-modal"
              >
                {/* Modal Header */}
                <div className="p-6 md:p-8 border-b border-slate-100 flex justify-between items-start shrink-0 bg-surface-soft">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        currentService.category === 'identity' && "bg-blue-50 text-blue-600 border border-blue-100",
                        currentService.category === 'health' && "bg-green-50 text-green-600 border border-green-100",
                        currentService.category === 'finance' && "bg-amber-50 text-amber-600 border border-amber-100",
                        currentService.category === 'housing' && "bg-purple-50 text-purple-600 border border-purple-100"
                      )}>
                        {t(`services.categories.${currentService.category}`)}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-primary-dark tracking-tight">
                      {currentService.title[language]}
                    </h2>
                    <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">
                      {currentService.description[language]}
                    </p>
                  </div>
                  
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedServiceId(null)}
                    className="p-2.5 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-all shadow-sm cursor-pointer ml-4"
                    aria-label="Close details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar">
                  
                  {/* Eligibility & Documents Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
                    {/* Eligibility */}
                    <div className="bg-surface-soft p-6 rounded-2xl border border-slate-100 space-y-4">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-teal-500" />
                        {t('services.details.eligibility')}
                      </h4>
                      <ul className="space-y-2.5 text-sm text-slate-800">
                        {currentService.eligibility[language].map((item, i) => (
                          <li key={i} className="flex gap-2 items-start leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Required Documents */}
                    <div className="bg-surface-soft p-6 rounded-2xl border border-slate-100 space-y-4">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-500" />
                        {t('services.details.documents')}
                      </h4>
                      <ul className="space-y-2.5 text-sm text-slate-800">
                        {currentService.documents[language].map((item, i) => (
                          <li key={i} className="flex gap-2 items-start leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Step-by-Step Guide Section (Fully Preloaded, detailed, simple language) */}
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-primary-dark uppercase tracking-wider flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-accent" />
                        {localText[language].stepByStepGuide}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {language === 'en' 
                          ? "Follow these clear and detailed instructions to complete your application smoothly." 
                          : language === 'hi'
                          ? "अपने आवेदन को सुचारू रूप से पूरा करने के लिए इन स्पष्ट और विस्तृत निर्देशों का पालन करें।"
                          : "ਆਪਣੀ ਅਰਜ਼ੀ ਨੂੰ ਸੁਚਾਰੂ ਢੰਗ ਨਾਲ ਪੂਰਾ ਕਰਨ ਲਈ ਇਹਨਾਂ ਸਪਸ਼ਟ ਅਤੇ ਵਿਸਤ੍ਰਿਤ ਨਿਰਦੇਸ਼ਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।"}
                      </p>
                    </div>

                    {/* Preloaded Detailed Steps List */}
                    <div className="grid grid-cols-1 gap-4">
                      {(preloadedDetailedSteps[currentService.id]?.[language] || currentService.steps[language].map((step, idx) => ({
                        stepNumber: idx + 1,
                        title: step,
                        details: language === 'en' 
                          ? `Complete the step to successfully register or update details for ${currentService.title[language]}.`
                          : language === 'hi'
                          ? `${currentService.title[language]} के लिए सफलतापूर्वक पंजीकरण या विवरण अपडेट करने हेतु यह चरण पूरा करें।`
                          : `${currentService.title[language]} ਲਈ ਸਫਲਤਾਪੂਰਵਕ ਰਜਿਸਟਰ ਜਾਂ ਵੇਰਵੇ ਅਪਡੇਟ ਕਰਨ ਲਈ ਇਹ ਕਦਮ ਪੂਰਾ ਕਰੋ।`
                      }))).map((step, idx) => (
                        <div key={idx} className="flex gap-4 p-5 bg-warm border border-orange-100 rounded-2xl shadow-sm relative overflow-hidden group">
                          {/* Step number block */}
                          <div className="bg-primary-dark text-white w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-sm shadow-md shrink-0 border border-slate-700 mt-0.5">
                            {step.stepNumber}
                          </div>
                          <div className="space-y-1.5 flex-1">
                            <h5 className="font-display font-bold text-sm text-primary-dark group-hover:text-accent transition-colors">
                              {step.title}
                            </h5>
                            <p className="text-slate-800 text-xs leading-relaxed font-medium">
                              {step.details}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-6 border-t border-slate-100 bg-surface-soft flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
                  <span className="text-xs text-slate-500 font-bold max-w-sm text-center sm:text-left">
                    {language === 'en'
                      ? "Make sure to have your Aadhaar Card and registered mobile phone nearby when applying."
                      : language === 'hi'
                      ? "आवेदन करते समय अपने पास आधार कार्ड और पंजीकृत मोबाइल फोन अवश्य रखें।"
                      : "ਅਪਲਾਈ ਕਰਦੇ ਸਮੇਂ ਆਪਣਾ ਆਧਾਰ ਕਾਰਡ ਅਤੇ ਰਜਿਸਟਰਡ ਮੋਬਾਈਲ ਫੋਨ ਕੋਲ ਰੱਖਣਾ ਯਕੀਨੀ ਬਣਾਓ।"}
                  </span>
                  
                  <a
                    href={currentService.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-primary-dark text-white px-8 py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-800 active:scale-95 transition-all shadow-lg hover:shadow-xl cursor-pointer shrink-0"
                  >
                    {t('services.details.applyNow')}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import { motion } from 'motion/react';
import { Search, FileText, AlertCircle, MessageSquare, Briefcase, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Complaint } from '../types';
import { cn } from '../lib/utils';
import heroImage from '../assets/images/smart_bharat_hero_1783407620577.jpg';

export const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('complaints') || '[]');
    setComplaints(saved);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    const displayName = user ? user.name : 'Guest';
    
    if (language === 'hi') {
      const greetingText = hour < 12 ? 'शुभ प्रभात' : hour < 17 ? 'शुभ दोपहर' : 'शुभ संध्या';
      return `${greetingText}, ${displayName}!`;
    } else if (language === 'pa') {
      const greetingText = hour < 12 ? 'ਸ਼ੁਭ ਪ੍ਰਭਾਤ' : hour < 17 ? 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ' : 'ਸ਼ੁਭ ਸ਼ਾਮ';
      return `${greetingText}, ${displayName}!`;
    } else {
      const greetingText = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
      return `${greetingText}, ${displayName}!`;
    }
  };

  const actions = [
    { 
      title: t('services.categories.identity'), 
      icon: Search, 
      color: 'bg-primary', 
      path: '/services',
      desc: t('home.actionIdentityDesc')
    },
    { 
      title: t('home.actionCertificates'), 
      icon: FileText, 
      color: 'bg-accent', 
      path: '/services',
      desc: t('home.actionCertificatesDesc')
    },
    { 
      title: t('home.actionRation'), 
      icon: Briefcase, 
      color: 'bg-primary', 
      path: '/services',
      desc: t('home.actionRationDesc')
    },
    { 
      title: t('report.title'), 
      icon: AlertCircle, 
      color: 'bg-accent', 
      path: '/report',
      desc: t('home.actionReportDesc')
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Premium Hero Welcome Block with background image & gradient overlay */}
      <section 
        className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-800 flex flex-col justify-end min-h-[280px] md:min-h-[420px] p-6 md:p-12 transition-all duration-350"
        id="home-hero-section"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Smart Bharat - Empowered Citizens" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-700"
          />
          {/* High-contrast gradient overlay to protect text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent md:bg-gradient-to-r md:from-slate-950 md:via-slate-950/80 md:to-slate-900/30" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="flex items-center gap-1.5 bg-yellow-100/95 border border-yellow-300/60 px-3 py-1 rounded-full w-fit shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-yellow-700" />
              <span className="text-[10px] font-black text-yellow-950 uppercase tracking-wider">
                {language === 'en' ? 'Digital India Portal' : language === 'hi' ? 'डिजिटल भारत पोर्टल' : 'ਡਿਜੀਟਲ ਭਾਰਤ ਪੋਰਟਲ'}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight drop-shadow-md">
              {getGreeting()}
            </h1>
            
            <p className="text-slate-200 text-sm md:text-base font-medium max-w-xl leading-relaxed drop-shadow-sm">
              {t('home.assist')}
            </p>
          </div>

          {/* Search bar pinned beautifully */}
          <div className="relative w-full md:w-96 shrink-0">
            <input 
              type="text" 
              placeholder={t('home.searchPlaceholder')}
              className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-sm focus:ring-2 focus:ring-accent outline-none text-white placeholder:text-slate-300 focus:bg-white/15 transition-all shadow-lg"
              id="home-search"
            />
            <Search className="absolute left-4 top-4.5 text-slate-300 w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link
              to={action.path}
              className="group block p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-warm transition-all"
              id={`service-card-${idx}`}
            >
              <div className={`${action.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white group-hover:bg-primary-dark transition-colors`}>
                <action.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-primary-dark mb-1 text-lg">{action.title}</h3>
              <p className="text-sm text-slate-700 leading-tight">{action.desc}</p>
            </Link>
          </motion.div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Complaints Preview */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col h-fit">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-primary-dark">{t('home.recentActivity')}</h2>
            <Link to="/track" className="text-xs font-bold text-primary hover:underline">{t('home.viewAll')}</Link>
          </div>
          {complaints.length > 0 ? (
            <div className="space-y-3">
              {complaints.slice(0, 3).map((complaint) => (
                <div 
                  key={complaint.id}
                  className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 border-l-4 border-l-accent"
                >
                  <div className="flex-1">
                    <p className="text-sm font-bold text-primary-dark">
                      {complaint.id}: <span className="capitalize">{t(`report.categories.${complaint.category}`)}</span> - {complaint.location}
                    </p>
                    <p className="text-xs text-slate-600">Submitted: {new Date(complaint.timestamp).toLocaleDateString()}</p>
                  </div>
                  <div className={cn(
                    "px-3 py-1 text-[10px] font-bold rounded-full uppercase border shadow-sm shrink-0",
                    complaint.status === 'resolved' ? 'bg-green-100 text-green-700 border-green-200' :
                    complaint.status === 'inReview' ? 'bg-accent/20 text-primary-dark border-accent/30' :
                    'bg-slate-100 text-slate-750 border-slate-250'
                  )}>
                    {t(`track.status.${complaint.status}`)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center space-y-3">
              <AlertCircle className="w-8 h-8 text-slate-300" />
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {language === 'en' ? 'No recent activity' : language === 'hi' ? 'कोई हालिया गतिविधि नहीं' : 'ਕੋਈ ਹਾਲੀਆ ਗਤੀਵਿਧੀ ਨਹੀਂ'}
                </p>
                <p className="text-[10px] text-slate-600">
                  {language === 'en' ? 'Grievance complaints you report will appear here.' : language === 'hi' ? 'आपके द्वारा रिपोर्ट की गई शिकायतें यहाँ दिखाई देंगी।' : 'ਤੁਹਾਡੇ ਦੁਆਰਾ ਰਿਪੋਰਟ ਕੀਤੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਇੱਥੇ ਦਿਖਾਈ ਦੇਣਗੀਆਂ।'}
                </p>
              </div>
              <Link 
                to="/report" 
                className="text-xs font-bold px-4 py-2 bg-primary-dark hover:bg-slate-800 text-white rounded-xl transition-all shadow-md"
              >
                {language === 'en' ? 'File a Complaint' : language === 'hi' ? 'एक शिकायत दर्ज करें' : 'ਇੱਕ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ'}
              </Link>
            </div>
          )}
        </div>

        {/* AI Assistant Promo */}
        <div className="bg-primary-dark rounded-2xl p-6 text-white flex flex-col justify-between relative overflow-hidden group">
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm font-bold">{t('home.assistantOnline')}</span>
            </div>
            <h2 className="text-2xl font-bold leading-tight">{t('home.assistantPromoTitle')}</h2>
            <p className="text-white/80 text-sm">{t('home.assistantPromoDesc')}</p>
          </div>
          <Link 
            to="/assistant" 
            className="mt-8 relative z-10 w-full py-3 bg-accent text-primary-dark font-bold rounded-xl text-center group-hover:scale-105 transition-transform"
          >
            {t('home.startChatting')}
          </Link>
          <MessageSquare className="absolute -bottom-4 -right-4 w-32 h-32 text-white/5 rotate-12" />
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { useLanguage } from '../LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="h-12 bg-white border-t border-slate-200 flex items-center justify-center px-4 sm:px-8 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
      <div>
        <span>{t('footer.copyright').replace('{{year}}', new Date().getFullYear().toString())}</span>
      </div>
    </footer>
  );
};

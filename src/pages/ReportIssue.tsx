import React, { useState, useRef } from 'react';
import { useLanguage } from '../LanguageContext';
import { Camera, MapPin, Send, CheckCircle2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Complaint } from '../types';
import { cn } from '../lib/utils';

export const ReportIssue: React.FC = () => {
  const { t, language } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    category: 'pothole',
    description: '',
    location: '',
    photo: null as string | null
  });
  const [submitted, setSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const sanitizeInput = (text: string) => {
    return text.replace(/<[^>]*>/g, '').trim();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleUploadClick();
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData(prev => ({ ...prev, photo: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitizedDesc = sanitizeInput(formData.description);
    const sanitizedLoc = sanitizeInput(formData.location);

    const newComplaint: Complaint = {
      id: `COMP-${Math.floor(Math.random() * 1000000)}`,
      category: formData.category,
      description: sanitizedDesc,
      location: sanitizedLoc,
      timestamp: Date.now(),
      status: 'submitted',
      photo: formData.photo
    };

    const existing = JSON.parse(localStorage.getItem('complaints') || '[]');
    localStorage.setItem('complaints', JSON.stringify([newComplaint, ...existing]));

    setSubmitted(true);
    setFormData({ category: 'pothole', description: '', location: '', photo: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  const categories = [
    { id: 'pothole', label: t('report.categories.pothole') },
    { id: 'streetlight', label: t('report.categories.streetlight') },
    { id: 'garbage', label: t('report.categories.garbage') },
    { id: 'water', label: t('report.categories.water') },
    { id: 'other', label: t('report.categories.other') },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-primary-dark">{t('report.title')}</h1>
        <p className="text-slate-700 text-sm">{t('report.subtitle')}</p>
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-accent/20 border border-accent text-primary-dark p-4 rounded-xl flex items-center gap-3 shadow-sm"
            id="success-toast"
          >
            <CheckCircle2 className="w-5 h-5 text-accent" />
            <span className="text-sm font-bold">{t('report.form.success')}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">{t('report.form.category')}</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFormData({ ...formData, category: cat.id })}
                className={`px-4 py-3 rounded-xl text-xs font-bold border transition-all ${
                  formData.category === cat.id 
                    ? 'bg-primary-dark text-white border-primary-dark shadow-md' 
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-primary/50'
                }`}
                id={`form-cat-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block" htmlFor="desc-input">{t('report.form.description')}</label>
          <textarea
            id="desc-input"
            required
            placeholder={t('report.form.descPlaceholder')}
            className="w-full px-4 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-accent outline-none h-32 text-sm transition-all text-primary-dark placeholder:text-slate-500"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2" htmlFor="loc-input">
              <MapPin className="w-3 h-3" />
              {t('report.form.location')}
            </label>
            <input
              id="loc-input"
              type="text"
              required
              placeholder={t('report.form.locPlaceholder')}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-accent outline-none text-sm transition-all text-primary-dark placeholder:text-slate-500"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Camera className="w-3 h-3" />
              {t('report.form.photo')}
            </label>
            
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
              id="photo-upload-input"
            />

            {formData.photo ? (
              <div className="relative rounded-xl overflow-hidden border border-slate-200 group aspect-video bg-slate-50 flex items-center justify-center max-h-[140px] w-full">
                <img
                  src={formData.photo}
                  alt="Uploaded issue preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={removePhoto}
                  className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-rose-600 text-white rounded-full transition-all cursor-pointer shadow-md"
                  title="Remove photo"
                  id="remove-photo-btn"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div 
                onClick={handleUploadClick}
                onKeyDown={handleKeyDown}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                tabIndex={0}
                role="button"
                aria-label={t('report.form.uploadPhoto')}
                className={cn(
                  "border rounded-xl p-3 flex items-center gap-3 cursor-pointer transition-all group outline-none focus:ring-2 focus:ring-accent",
                  isDragging 
                    ? "bg-accent/15 border-accent scale-[1.02]" 
                    : "bg-slate-50 border-slate-200 border-dashed hover:border-accent"
                )}
                id="photo-upload-trigger"
              >
                <div className="bg-white w-10 h-10 rounded-lg flex items-center justify-center border border-slate-200 group-hover:scale-105 transition-transform">
                  <Camera className="w-5 h-5 text-slate-600" />
                </div>
                <span className="text-xs text-slate-700 font-bold">
                  {isDragging ? (language === 'hi' ? 'छवि यहाँ छोड़ें...' : language === 'pa' ? 'ਤਸਵੀਰ ਇੱਥੇ ਸੁੱਟੋ...' : 'Drop image here...') : t('report.form.uploadPhoto')}
                </span>
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-primary-dark text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-primary transition-all shadow-lg active:scale-95"
          id="submit-report"
        >
          <Send className="w-4 h-4" />
          {t('report.form.submit')}
        </button>
      </form>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { motion } from 'motion/react';
import { Complaint } from '../types';
import { ClipboardList, Clock, Search, MapPin, FileText, ChevronRight, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

export const TrackComplaints: React.FC = () => {
  const { t } = useLanguage();
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('complaints') || '[]');
    setComplaints(saved);
  }, []);

  const getStatusColor = (status: Complaint['status']) => {
    switch (status) {
      case 'submitted': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'inReview': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'resolved': return 'bg-accent/20 text-primary-dark border-accent/30';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getProgressWidth = (status: Complaint['status']) => {
    switch (status) {
      case 'submitted': return '33%';
      case 'inReview': return '66%';
      case 'resolved': return '100%';
      default: return '0%';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-primary-dark">{t('track.title')}</h1>
        <p className="text-slate-700 text-sm">{t('track.subtitle')}</p>
      </div>

      <div className="space-y-4">
        {complaints.length > 0 ? (
          complaints.map((complaint, idx) => (
            <motion.div
              key={complaint.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 group hover:border-accent transition-all"
              id={`complaint-card-${complaint.id}`}
            >
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{complaint.id}</span>
                    <div className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm border",
                      complaint.status === 'resolved' ? 'bg-green-100 text-green-700 border-green-200' :
                      complaint.status === 'inReview' ? 'bg-accent/20 text-primary-dark border-accent/30' :
                      'bg-slate-100 text-slate-700 border-slate-200'
                    )}>
                      {t(`track.status.${complaint.status}`)}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-primary-dark capitalize">
                    {t(`report.categories.${complaint.category}`)}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {complaint.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(complaint.timestamp).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 items-start pt-1">
                    <p className="text-sm text-slate-800 leading-relaxed flex-1">{complaint.description}</p>
                    {complaint.photo && (
                      <div className="w-24 h-24 rounded-xl overflow-hidden border border-slate-200 shadow-sm shrink-0 bg-slate-50">
                        <img
                          src={complaint.photo}
                          alt="Reported grievance evidence"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: getProgressWidth(complaint.status) }}
                    className="h-full bg-accent"
                  />
                </div>
                <div className="flex justify-between text-[8px] font-bold text-slate-600 uppercase tracking-widest px-1">
                  <span>{t('track.status.submitted')}</span>
                  <span>{t('track.status.inReview')}</span>
                  <span>{t('track.status.resolved')}</span>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300 space-y-4">
            <ClipboardList className="w-12 h-12 mx-auto opacity-10 text-primary" />
            <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">{t('track.empty')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

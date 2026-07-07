import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { Send, MessageSquare, User, Bot, Loader2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'model';
  parts: [{ text: string }];
}

export const AIAssistant: React.FC = () => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', parts: [{ text }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language: language === 'hi' ? 'Hindi' : language === 'pa' ? 'Punjabi' : 'English',
          history: messages.map(m => ({ role: m.role, parts: m.parts }))
        })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch AI response');
      }

      const data = await response.json();
      if (data.text) {
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: data.text }] }]);
      } else {
        throw new Error('Empty response');
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: t('assistant.error') }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = t('assistant.suggestions') as string[];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-140px)] flex flex-col">
      <div className="bg-primary-dark rounded-t-2xl p-4 text-white flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-sm font-bold tracking-wide uppercase text-white font-display">Bharat AI Assistant</span>
        </div>
        <button 
          onClick={() => setMessages([])} 
          className="p-2 hover:bg-white/10 rounded-full text-white/70 transition-colors"
          title={t('assistant.clearChat')}
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-6 p-6 bg-slate-50 border-x border-slate-200 no-scrollbar"
      >
        <AnimatePresence>
          {messages.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center space-y-8"
            >
              <div className="text-center space-y-2">
                <Bot className="w-12 h-12 mx-auto text-primary opacity-20" />
                <p className="text-slate-700 text-xs font-bold max-w-xs">{t('assistant.disclaimer')}</p>
              </div>
            </motion.div>
          ) : (
            messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                id={`msg-${i}`}
              >
                <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm border ${
                  m.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none border-primary' 
                    : 'bg-white text-primary-dark rounded-tl-none border-slate-200'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.parts[0].text}</p>
                </div>
              </motion.div>
            ))
          )}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{t('assistant.loading')}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 bg-white border border-slate-200 rounded-b-2xl shadow-xl">
        <div className="flex flex-wrap gap-2 mb-4">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSend(s)}
              className="text-[10px] font-bold px-3 py-1.5 bg-warm text-primary-dark rounded-full border border-orange-200 hover:bg-orange-200 transition-all"
              id={`suggestion-${i}`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder={t('assistant.placeholder')}
            className="w-full px-5 py-4 pr-16 rounded-xl bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-primary text-sm outline-none transition-all text-primary-dark placeholder:text-slate-500"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            id="chat-input"
          />
          <button
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-primary-dark text-white rounded-lg hover:bg-primary transition-all disabled:opacity-50"
            id="chat-send"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

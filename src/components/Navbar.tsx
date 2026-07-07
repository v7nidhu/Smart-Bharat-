import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { useAuth } from '../AuthContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Menu, X, Landmark, LogIn, LogOut, ChevronDown, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const { user, loginWithGoogle, loginWithEmail, logout } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginName, setLoginName] = useState('');
  const [loginMode, setLoginMode] = useState<'google' | 'email'>('google');
  const profileRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.report'), path: '/report' },
    { name: t('nav.track'), path: '/track' },
    { name: t('nav.assistant'), path: '/assistant' },
    { name: t('nav.schemes'), path: '/schemes' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-primary-dark h-16 flex items-center text-white shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-3 group" id="nav-logo">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Landmark className="w-6 h-6 text-primary-dark" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight uppercase">Smart Bharat</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex gap-5">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-sm font-semibold transition-all hover:opacity-100",
                    isActive(item.path) ? "opacity-100 border-b-2 border-accent pb-1" : "opacity-90"
                  )}
                  id={`nav-item-${item.path.replace('/', 'home')}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            
            <div className="h-8 w-px bg-white/20" />
            
            <LanguageSwitcher />

            {/* Google/Email Authentication Button / Menu */}
            <div className="relative" ref={profileRef}>
              {user ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 hover:bg-slate-800 p-1.5 rounded-xl transition-all cursor-pointer border border-transparent hover:border-slate-700"
                    id="profile-dropdown-btn"
                  >
                    {user.isGoogle && user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full object-cover border border-accent"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-accent text-primary-dark font-black flex items-center justify-center text-xs border border-accent uppercase">
                        {user.email ? user.email.charAt(0) : user.name ? user.name.charAt(0) : '?'}
                      </div>
                    )}
                    <span className="text-xs font-bold hidden lg:inline">{user.name}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-12 w-64 bg-primary-dark border border-slate-700 rounded-2xl shadow-xl p-4 space-y-3 z-50 text-left"
                      >
                        <div className="space-y-1 pb-2 border-b border-slate-850">
                          <p className="text-xs font-black text-white">{user.name}</p>
                          <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                        </div>
                        <button
                          onClick={() => {
                            logout();
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center justify-between text-xs font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 p-2 rounded-xl transition-all cursor-pointer"
                        >
                          <span>Sign Out</span>
                          <LogOut className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="flex items-center gap-2 px-3.5 py-2 bg-accent hover:bg-amber-400 text-primary-dark rounded-xl text-xs font-black transition-all shadow-md active:scale-95 cursor-pointer"
                  id="sign-in-btn"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle & Actions */}
          <div className="md:hidden flex items-center gap-3">
            {user ? (
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-1.5 p-1 rounded-full border border-slate-700 bg-slate-800"
                id="mobile-profile-btn"
              >
                {user.isGoogle && user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-accent"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-accent text-primary-dark font-black flex items-center justify-center text-[10px] border border-accent uppercase">
                    {user.email ? user.email.charAt(0) : user.name ? user.name.charAt(0) : '?'}
                  </div>
                )}
              </button>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center gap-1.5 p-1.5 bg-accent hover:bg-amber-400 text-primary-dark rounded-lg transition-all"
                id="mobile-sign-in-btn"
                title="Sign In"
              >
                <LogIn className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-teal-300 hover:bg-white/10 transition-all cursor-pointer"
              id="mobile-menu-toggle"
              aria-label="Open menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Profile Dropdown Overlay */}
      <AnimatePresence>
        {isProfileOpen && user && (
          <>
            <div className="fixed inset-0 z-40 md:hidden" onClick={() => setIsProfileOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-16 top-14 w-60 bg-primary-dark border border-slate-700 rounded-2xl shadow-xl p-4 space-y-3 z-50 md:hidden"
            >
              <div className="space-y-1 pb-2 border-b border-slate-850">
                <p className="text-xs font-black text-white">{user.name}</p>
                <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
              </div>
              <button
                onClick={() => {
                  logout();
                  setIsProfileOpen(false);
                }}
                className="w-full flex items-center justify-between text-xs font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 p-2 rounded-xl transition-all cursor-pointer"
              >
                <span>Sign Out</span>
                <LogOut className="w-4 h-4" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Normal Dropdown Menu (Directly Below Navbar) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Click outside to close */}
            <div className="fixed inset-0 top-16 bg-black/40 z-40 md:hidden" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute top-16 left-0 right-0 bg-primary-dark border-b border-slate-800 shadow-2xl z-50 md:hidden overflow-hidden flex flex-col p-4 space-y-4"
              id="mobile-dropdown-panel"
            >
              {/* Menu Links */}
              <div className="flex flex-col gap-1.5">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-between",
                      isActive(item.path)
                        ? "bg-accent text-primary-dark font-black"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    )}
                    id={`mobile-dropdown-item-${item.path.replace('/', 'home')}`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown className="w-3 h-3 -rotate-90 opacity-60" />
                  </Link>
                ))}
              </div>

              {/* Language Switcher Section inside Dropdown */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between px-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Language</span>
                <LanguageSwitcher />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sign In Modal */}
      <AnimatePresence>
        {isLoginModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0" onClick={() => setIsLoginModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-primary-dark border border-slate-700 w-full max-w-md rounded-3xl p-6 relative z-10 shadow-2xl space-y-6 text-white"
              id="login-modal"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <LogIn className="w-5 h-5 text-accent" />
                  Sign In to Smart Bharat
                </h3>
                <button
                  onClick={() => setIsLoginModalOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs for choosing login mode */}
              <div className="grid grid-cols-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setLoginMode('google')}
                  className={cn(
                    "py-2 text-xs font-bold rounded-lg transition-all cursor-pointer",
                    loginMode === 'google' ? "bg-accent text-primary-dark" : "text-slate-400 hover:text-white"
                  )}
                  id="tab-google-login"
                >
                  Google Account
                </button>
                <button
                  type="button"
                  onClick={() => setLoginMode('email')}
                  className={cn(
                    "py-2 text-xs font-bold rounded-lg transition-all cursor-pointer",
                    loginMode === 'email' ? "bg-accent text-primary-dark" : "text-slate-400 hover:text-white"
                  )}
                  id="tab-email-login"
                >
                  Email Address
                </button>
              </div>

              {loginMode === 'google' ? (
                <div className="space-y-4 py-2">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Sign in quickly using your Google Account to experience personalized updates and sync profile details.
                  </p>
                  <button
                    onClick={() => {
                      loginWithGoogle();
                      setIsLoginModalOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-3 py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl transition-all shadow-md active:scale-95 cursor-pointer text-sm"
                    id="confirm-google-signin"
                  >
                    {/* Google SVG Icon */}
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (loginEmail) {
                      loginWithEmail(loginName, loginEmail);
                      setIsLoginModalOpen(false);
                      setLoginName('');
                      setLoginEmail('');
                    }
                  }}
                  className="space-y-4"
                  id="email-signin-form"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 focus:ring-2 focus:ring-accent outline-none text-sm transition-all text-white placeholder:text-slate-500"
                      value={loginName}
                      onChange={(e) => setLoginName(e.target.value)}
                      id="login-name-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 focus:ring-2 focus:ring-accent outline-none text-sm transition-all text-white placeholder:text-slate-500"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      id="login-email-input"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-accent hover:bg-amber-400 text-primary-dark font-black rounded-xl transition-all shadow-md active:scale-95 cursor-pointer text-sm"
                    id="confirm-email-signin"
                  >
                    Sign In with Email
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
};

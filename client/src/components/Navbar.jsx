import React, { useState, useEffect } from 'react'
import { ShieldCheck, Menu, X, UserPlus, Heart as HeaderHeart, Sun, Moon, LayoutDashboard, ChevronRight, Sparkles, Zap, Bell, Globe, ArrowUpRight, Eye, Calendar, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { SignedIn, SignedOut, UserButton, useUser, useAuth } from '@clerk/clerk-react'
import logo from '../assets/logo.png'

const Navbar = ({ isMenuOpen, setIsMenuOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, isSignedIn } = useUser();
  const { getToken } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (isMenuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  useEffect(() => {
    const checkRole = async () => {
      if (isSignedIn) {
        try {
          const token = await getToken();
          const API_BASE = 'http://localhost:5000'; 
          const userEmail = user?.primaryEmailAddress?.emailAddress;
          const res = await fetch(`${API_BASE}/api/users/me`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: userEmail, firstName: user?.firstName, lastName: user?.lastName })
          });
          const data = await res.json();
          if (data.success && (data.user.role === 'admin' || data.user.role === 'editor')) setIsAdmin(true);
          else if (userEmail === 'nehimiagulufa748@gmail.com') setIsAdmin(true);
        } catch (err) {
          if (user?.primaryEmailAddress?.emailAddress === 'nehimiagulufa748@gmail.com') setIsAdmin(true);
        }
      }
    };
    checkRole();
  }, [isSignedIn, getToken, user]);

  const navLinks = [
    { name: 'ዜና', path: '/news' },
    { name: 'ምስክርነቶች', path: '/testimonies' },
    { name: 'ራዕያችን', path: '/vision' },
    { name: 'ስብከቶች', path: '/sermons' },
    { name: 'ኩነቶች', path: '/events' },
    { name: 'ያግኙን', path: '/contact' }
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-[1000] border-b border-gray-100 dark:border-white/5 bg-white/70 dark:bg-black/70 backdrop-blur-3xl transition-colors duration-300">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-24 flex items-center justify-between">
          <Link to="/news" className="flex items-center gap-2 md:gap-4 group cursor-pointer">
            <div className="w-10 h-10 md:w-16 md:h-16 bg-white dark:bg-white rounded-full flex items-center justify-center shadow-2xl overflow-hidden group-hover:scale-110 transition-transform duration-500 p-1">
              <img src={logo} alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm md:text-2xl font-black tracking-tighter text-gray-900 dark:text-white leading-tight md:leading-none uppercase italic transition-all">በመስቀሉ ስራ <span className="text-indigo-600">ተዋጀች</span></span>
              <span className="text-[6px] md:text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest md:tracking-[0.3em] transition-all">ዓለም አቀፍ ቤተክርስቲያን</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((item, i) => (
              <Link key={i} to={item.path} className="text-xs font-black text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all uppercase tracking-[0.2em] relative group">
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-indigo-600 transition-all duration-300 rounded-full group-hover:w-full" />
              </Link>
            ))}
            <div className="h-4 w-px bg-gray-200 dark:bg-white/10 mx-2" />
            <Link to="/offerings" className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all duration-300"><HeaderHeart className="w-4 h-4 fill-current" /> ለመርዳት</Link>
            {isAdmin && <Link to="/admin" className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all duration-300"><LayoutDashboard className="w-4 h-4" /> ዳሽቦርድ</Link>}
            <button onClick={toggleTheme} className="p-3 bg-gray-100 dark:bg-white/5 rounded-xl text-gray-900 dark:text-white hover:bg-indigo-50 transition-all">{theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}</button>
            <SignedOut><Link to="/auth"><button className="px-6 py-3 bg-indigo-600 text-white text-[9px] font-black rounded-2xl hover:bg-indigo-700 transition-all uppercase tracking-[0.2em] flex items-center gap-2 shadow-lg"><UserPlus className="w-3.5 h-3.5" /> ይመዝገቡ</button></Link></SignedOut>
            <SignedIn><UserButton afterSignOutUrl="/news" appearance={{ elements: { avatarBox: "w-10 h-10 rounded-xl" } }} /></SignedIn>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center gap-1 md:gap-2 lg:hidden">
            <button onClick={toggleTheme} className="p-2.5 md:p-4 bg-gray-50 dark:bg-white/5 rounded-xl md:rounded-2xl text-gray-900 dark:text-white transition-all active:scale-90">
              {theme === 'light' ? <Moon className="w-4 h-4 md:w-5 md:h-5" /> : <Sun className="w-4 h-4 md:w-5 md:h-5" />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2.5 md:p-4 bg-gray-50 dark:bg-white/5 rounded-xl md:rounded-2xl text-gray-900 dark:text-white z-[2000] relative group transition-all active:scale-90">
              <div className="relative w-5 h-5 md:w-6 md:h-6 flex flex-col justify-between items-center transition-all">
                 <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-500 ${isMenuOpen ? 'rotate-45 translate-y-[9px] md:translate-y-[11px]' : ''}`} />
                 <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-500 ${isMenuOpen ? 'opacity-0 scale-x-0' : ''}`} />
                 <span className={`w-full h-0.5 bg-current rounded-full transition-all duration-500 ${isMenuOpen ? '-rotate-45 -translate-y-[9px] md:translate-y-[11px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1500] lg:hidden"
          >
            {/* Ultra-pure Backdrop */}
            <motion.div 
              initial={{ backdropFilter: "blur(0px)", backgroundColor: "rgba(0,0,0,0)" }}
              animate={{ backdropFilter: "blur(8px)", backgroundColor: "rgba(0,0,0,0.7)" }}
              exit={{ backdropFilter: "blur(0px)", backgroundColor: "rgba(0,0,0,0)" }}
              className="absolute inset-0"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Majesty v20 Side Panel */}
            <motion.div
              initial={{ x: '-100%', skewX: 2 }} 
              animate={{ x: 0, skewX: 0 }} 
              exit={{ x: '-100%', skewX: -2 }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className={`absolute left-0 top-0 h-[100dvh] w-[85%] max-w-[380px] ${theme === 'dark' ? 'bg-[#050508] border-white/10 text-white' : 'bg-white/95 border-gray-200 text-gray-900'} border-r flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]`}
              onClick={e => e.stopPropagation()}
            >
              {/* Cinematic Background Elements */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div 
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: theme === 'dark' ? [0.1, 0.2, 0.1] : [0.05, 0.1, 0.05],
                    x: [0, 50, 0],
                    y: [0, -30, 0]
                  }}
                  transition={{ duration: 10, repeat: Infinity }}
                  className={`absolute -top-[10%] -left-[10%] w-[80%] h-[40%] ${theme === 'dark' ? 'bg-indigo-600/20' : 'bg-indigo-300/30'} rounded-full blur-[100px]`} 
                />
                <motion.div 
                  animate={{ 
                    scale: [1.2, 1, 1.2],
                    opacity: theme === 'dark' ? [0.05, 0.15, 0.05] : [0.03, 0.08, 0.03],
                    x: [0, -40, 0],
                    y: [0, 60, 0]
                  }}
                  transition={{ duration: 15, repeat: Infinity }}
                  className={`absolute bottom-0 right-0 w-[60%] h-[30%] ${theme === 'dark' ? 'bg-purple-600/10' : 'bg-purple-300/20'} rounded-full blur-[80px]`} 
                />
                <div className={`absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] contrast-150 brightness-150`} />
              </div>

              {/* Header / Logo Section */}
              <div className={`relative px-6 pt-10 pb-6 flex items-center justify-between border-b ${theme === 'dark' ? 'border-white/5' : 'border-gray-100'}`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] ${theme === 'dark' ? 'bg-white' : 'bg-white border border-gray-100'}`}>
                    <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
                  </div>
                  <div>
                    <h2 className={`font-black text-sm tracking-tighter uppercase leading-tight italic ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>በመስቀሉ ስራ ተዋጀች</h2>
                    <p className="text-indigo-600 dark:text-indigo-400 text-[8px] font-bold tracking-[0.2em] uppercase">International Church</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className={`p-2 rounded-full transition-all ${theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white/50' : 'bg-gray-100 hover:bg-gray-200 border-gray-200 text-gray-400'}`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="relative flex-1 overflow-y-auto no-scrollbar py-6 px-4 space-y-8">
                
                {/* User Section */}
                <section>
                  <p className={`text-[10px] font-black uppercase tracking-[0.3em] ml-4 mb-4 ${theme === 'dark' ? 'text-white/30' : 'text-gray-400'}`}>Account</p>
                  <SignedIn>
                    <div className={`p-4 rounded-3xl backdrop-blur-md relative overflow-hidden group border ${theme === 'dark' ? 'bg-gradient-to-br from-white/[0.07] to-transparent border-white/10' : 'bg-gray-50 border-gray-100'}`}>
                      {/* Animated Glow Border (Dark Only) */}
                      {theme === 'dark' && (
                        <motion.div 
                          animate={{ opacity: [0.3, 0.6, 0.3] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-transparent pointer-events-none" 
                        />
                      )}
                      
                      <div className="flex items-center gap-4 mb-5 relative z-10">
                        <div className="relative">
                          <UserButton appearance={{ elements: { avatarBox: "w-16 h-16 rounded-2xl ring-2 ring-indigo-500/20 shadow-2xl" } }} />
                          <motion.div 
                            initial={{ scale: 0 }} animate={{ scale: 1 }}
                            className={`absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-4 rounded-full ${theme === 'dark' ? 'border-[#0a0a0f]' : 'border-white'}`} 
                          />
                        </div>
                        <div>
                          <p className={`text-lg font-black leading-none mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{user?.firstName}</p>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest leading-none">
                              {isAdmin ? 'Admin Portal' : 'Premium Member'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 relative z-10">
                        <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white transition-all active:scale-95 shadow-lg shadow-indigo-600/20">
                          <ShieldCheck className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-wider">Profile</span>
                        </Link>
                        {isAdmin ? (
                          <Link to="/admin" onClick={() => setIsMenuOpen(false)} className={`flex items-center justify-center gap-2 py-3 rounded-2xl transition-all active:scale-95 border ${theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white' : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'}`}>
                            <LayoutDashboard className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                            <span className="text-[10px] font-black uppercase tracking-wider">Admin</span>
                          </Link>
                        ) : (
                          <Link to="/settings" onClick={() => setIsMenuOpen(false)} className={`flex items-center justify-center gap-2 py-3 rounded-2xl transition-all active:scale-95 border ${theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white' : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'}`}>
                            <Zap className="w-4 h-4 text-yellow-500" />
                            <span className="text-[10px] font-black uppercase tracking-wider">Settings</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </SignedIn>
                  
                  <SignedOut>
                    <div className={`relative group p-6 rounded-3xl border overflow-hidden ${theme === 'dark' ? 'bg-[#0a0a0f] border-indigo-500/20' : 'bg-gray-50 border-gray-100'}`}>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-[50px] pointer-events-none" />
                      <div className="relative z-10 text-center">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 border ${theme === 'dark' ? 'bg-indigo-600/20 border-indigo-500/30' : 'bg-white border-gray-200 shadow-sm'}`}>
                          <UserPlus className="w-6 h-6 text-indigo-600" />
                        </div>
                        <h3 className={`font-black text-sm uppercase tracking-wider mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Get Started</h3>
                        <p className={`text-[10px] mb-5 ${theme === 'dark' ? 'text-white/40' : 'text-gray-500'}`}>Join our community & grow together</p>
                        <Link
                          to="/auth" onClick={() => setIsMenuOpen(false)}
                          className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 relative overflow-hidden active:scale-95 transition-all"
                        >
                          Join The Mission
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </SignedOut>
                </section>

                {/* Main Navigation */}
                <section>
                  <p className={`text-[10px] font-black uppercase tracking-[0.3em] ml-4 mb-4 ${theme === 'dark' ? 'text-white/30' : 'text-gray-400'}`}>Navigation</p>
                  <div className="space-y-2">
                    {navLinks.map((item, i) => {
                      const icons = {
                        'ዜና': <Bell className="w-5 h-5 text-blue-500" />,
                        'ምስክርነቶች': <Sparkles className="w-5 h-5 text-amber-500" />,
                        'ራዕያችን': <Eye className="w-5 h-5 text-purple-500" />,
                        'ስብከቶች': <Zap className="w-5 h-5 text-indigo-600" />,
                        'ኩነቶች': <Calendar className="w-5 h-5 text-rose-500" />,
                        'ያግኙን': <Mail className="w-5 h-5 text-emerald-600" />
                      };
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + (i * 0.05) }}
                        >
                          <Link
                            to={item.path}
                            onClick={() => setIsMenuOpen(false)}
                            className={`group flex items-center gap-4 p-4 rounded-2xl border transition-all ${theme === 'dark' ? 'hover:bg-white/[0.03] border-transparent hover:border-white/5' : 'hover:bg-gray-50 border-transparent hover:border-gray-100'}`}
                          >
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 border ${theme === 'dark' ? 'bg-white/[0.03] border-white/10 group-hover:bg-white/[0.07]' : 'bg-gray-50 border-gray-100 group-hover:bg-white group-hover:shadow-sm'}`}>
                              {icons[item.name] || <ChevronRight className="w-5 h-5 text-gray-400" />}
                            </div>
                            <div className="flex-1">
                              <span className={`block text-[15px] font-black transition-colors tracking-wide ${theme === 'dark' ? 'text-white/80 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'}`}>{item.name}</span>
                              <span className={`block text-[9px] font-semibold uppercase tracking-[0.2em] ${theme === 'dark' ? 'text-white/20' : 'text-gray-400'}`}>Explore More</span>
                            </div>
                            <ChevronRight className={`w-5 h-5 transition-all ${theme === 'dark' ? 'text-white/10 group-hover:text-indigo-400' : 'text-gray-300 group-hover:text-indigo-600'} group-hover:translate-x-1`} />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </section>

                {/* Strategic Actions */}
                <section>
                  <p className={`text-[10px] font-black uppercase tracking-[0.3em] ml-4 mb-4 ${theme === 'dark' ? 'text-white/30' : 'text-gray-400'}`}>Strategic</p>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="p-1 rounded-[2.2rem] bg-gradient-to-r from-red-600/30 via-orange-600/30 to-red-600/30"
                  >
                    <Link
                      to="/offerings"
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-4 p-5 rounded-[2rem] transition-all group ${theme === 'dark' ? 'bg-[#050508] hover:bg-red-600/5' : 'bg-white hover:bg-red-50'}`}
                    >
                      <div className="w-14 h-14 rounded-3xl bg-red-600/10 border border-red-600/20 flex items-center justify-center group-hover:scale-110 transition-all">
                        <HeaderHeart className="w-6 h-6 text-red-500 fill-red-500/20" />
                      </div>
                      <div>
                        <span className={`block text-lg font-black transition-colors ${theme === 'dark' ? 'text-white group-hover:text-red-500' : 'text-gray-900 group-hover:text-red-500'}`}>ለመርዳት</span>
                        <span className="block text-[9px] font-bold text-red-500/50 uppercase tracking-[0.2em]">Support The Mission</span>
                      </div>
                    </Link>
                  </motion.div>
                </section>
              </div>

              {/* Ultra Premium Footer */}
              <div className={`relative p-6 border-t flex items-center justify-between ${theme === 'dark' ? 'bg-white/[0.02] border-white/5' : 'bg-gray-50 border-gray-100'}`}>
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl transition-all ${theme === 'dark' ? 'bg-indigo-600/10' : 'bg-white border border-gray-200 shadow-sm'}`}>
                    {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
                  </div>
                  <div>
                    <p className={`font-black text-[10px] uppercase tracking-wider leading-none mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Theme</p>
                    <p className={`text-[9px] tracking-widest uppercase ${theme === 'dark' ? 'text-white/40' : 'text-gray-500'}`}>{theme} MODE</p>
                  </div>
                </div>
                
                <button 
                  onClick={toggleTheme}
                  className={`relative w-14 h-8 rounded-full border flex items-center p-1 transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-gray-200 border-gray-300'}`}
                >
                  <motion.div 
                    animate={{ x: theme === 'dark' ? 24 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg flex items-center justify-center"
                  >
                     <Zap className="w-3 h-3 text-white fill-current" />
                  </motion.div>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar

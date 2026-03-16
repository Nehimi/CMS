import React, { useState, useEffect } from 'react'
import { ShieldCheck, Menu, X, UserPlus, Heart as HeaderHeart, Sun, Moon, LayoutDashboard, ChevronRight, Sparkles, Zap, Bell, Globe, ArrowUpRight, Eye, Calendar, Mail, ArrowRight, PanelRightClose } from 'lucide-react'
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
              className="absolute left-0 top-0 h-[100dvh] w-[85%] max-w-[380px] bg-white dark:bg-[#050508] border-r border-gray-100 dark:border-white/10 flex flex-col overflow-hidden shadow-2xl transition-colors duration-300"
              onClick={e => e.stopPropagation()}
            >
              {/* Cinematic Background Elements */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1],
                    x: [0, 50, 0],
                    y: [0, -30, 0]
                  }}
                  transition={{ duration: 10, repeat: Infinity }}
                  className="absolute -top-[10%] -left-[10%] w-[80%] h-[40%] bg-indigo-600/20 rounded-full blur-[100px]"
                />
                <motion.div
                  animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.05, 0.15, 0.05],
                    x: [0, -40, 0],
                    y: [0, 60, 0]
                  }}
                  transition={{ duration: 15, repeat: Infinity }}
                  className="absolute bottom-0 right-0 w-[60%] h-[30%] bg-purple-600/10 rounded-full blur-[80px]"
                />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] contrast-150 brightness-150" />
              </div>

              {/* Majesty Pro Header: User-Centric Portal */}
              <div className="relative px-6 pt-10 pb-6 flex items-center justify-between border-b border-gray-100 dark:border-white/5 bg-gradient-to-b from-gray-50/50 dark:from-white/[0.02] to-transparent transition-colors">
                <div className="flex items-center gap-4">
                  <SignedIn>
                    <div className="relative group/avatar">
                      <div className="absolute -inset-1.5 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl blur-[8px] opacity-40 animate-pulse" />
                      <div className="relative">
                        <UserButton appearance={{ elements: { avatarBox: "w-14 h-14 rounded-2xl border border-white/20 shadow-2xl" } }} />
                      </div>
                    </div>
                    <div>
                      <h2 className="text-gray-900 dark:text-white font-black text-base tracking-tighter uppercase leading-none mb-1.5">{user?.firstName || 'User'}</h2>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                        <p className="text-indigo-400 text-[9px] font-black tracking-[0.2em] uppercase">{isAdmin ? 'System Admin' : 'Pro Account'}</p>
                      </div>
                    </div>
                  </SignedIn>
                  <SignedOut>
                    <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <img src={logo} alt="Logo" className="w-8 h-8 object-contain opacity-40 group-hover:opacity-60 transition-opacity" />
                    </div>
                    <div>
                      <h2 className="text-gray-400 dark:text-white/40 font-black text-sm tracking-widest uppercase leading-none mb-1.5">Guest User</h2>
                      <p className="text-indigo-600 dark:text-indigo-400/50 text-[8px] font-black tracking-widest uppercase italic border border-indigo-500/20 px-2 py-0.5 rounded-full inline-block">Security Required</p>
                    </div>
                  </SignedOut>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3.5 rounded-2xl bg-gray-100 dark:bg-white/5 hover:bg-indigo-600/10 dark:hover:bg-indigo-600/20 border border-gray-200 dark:border-white/10 hover:border-indigo-500/40 transition-all active:scale-90 group/close relative overflow-hidden"
                >
                  <motion.div
                    animate={{ rotate: isMenuOpen ? 0 : 90 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <PanelRightClose className="w-5 h-5 text-gray-400 dark:text-white/50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                  </motion.div>
                  {/* Kinetic Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="relative flex-1 overflow-y-auto no-scrollbar py-6 px-4 space-y-8">

                {/* Dynamic Management Portal (Admins Only) */}
                {isAdmin && (
                  <section>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 ml-4 mb-4">Management</p>
                    <SignedIn>
                      <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="flex items-center justify-center gap-4 py-4 rounded-3xl bg-indigo-600 hover:bg-indigo-500 text-white transition-all active:scale-95 shadow-xl shadow-indigo-600/20 group">
                        <LayoutDashboard className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                        <span className="text-[11px] font-black uppercase tracking-widest">Admin Dashboard</span>
                      </Link>
                    </SignedIn>
                  </section>
                )}

                <SignedOut>
                  <div className="relative group p-6 rounded-3xl bg-gray-50 dark:bg-[#0a0a0f] border border-gray-200 dark:border-indigo-500/20 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-[50px] pointer-events-none" />
                    <div className="relative z-10 text-center">
                      <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-500/30">
                        <UserPlus className="w-6 h-6 text-indigo-400" />
                      </div>
                      <h3 className="text-gray-900 dark:text-white font-black text-sm uppercase tracking-wider mb-1">Get Started</h3>
                      <p className="text-gray-500 dark:text-white/40 text-[10px] mb-5">Join our community & grow together</p>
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

                {/* Main Navigation */}
                <section>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-white/30 ml-4 mb-4">Navigation</p>
                  <div className="space-y-2">
                    {navLinks.map((item, i) => {
                      const icons = {
                        'ዜና': <Bell className="w-5 h-5 text-blue-400" />,
                        'ምስክርነቶች': <Sparkles className="w-5 h-5 text-amber-400" />,
                        'ራዕያችን': <Eye className="w-5 h-5 text-purple-400" />,
                        'ስብከቶች': <Zap className="w-5 h-5 text-indigo-400" />,
                        'ኩነቶች': <Calendar className="w-5 h-5 text-rose-400" />,
                        'ያግኙን': <Mail className="w-5 h-5 text-emerald-400" />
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
                            className="group flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-100 dark:hover:bg-white/[0.03] border border-transparent hover:border-gray-200 dark:hover:border-white/5 transition-all"
                          >
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-gray-100 dark:group-hover:bg-white/[0.07] transition-all">
                              {icons[item.name] || <ChevronRight className="w-5 h-5 text-gray-400 dark:text-white/40" />}
                            </div>
                            <div className="flex-1">
                              <span className="block text-[15px] font-black text-gray-800 dark:text-white/80 group-hover:text-indigo-600 dark:group-hover:text-white transition-colors tracking-wide">{item.name}</span>
                              <span className="block text-[9px] font-semibold text-gray-400 dark:text-white/20 uppercase tracking-[0.2em]">Explore More</span>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-200 dark:text-white/10 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </section>

                {/* Strategic Actions */}
                <section>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 dark:text-white/30 ml-4 mb-4">Strategic</p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="p-1 rounded-[2.2rem] bg-gradient-to-r from-red-600/30 via-orange-600/30 to-red-600/30"
                  >
                    <Link
                      to="/offerings"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-4 p-5 rounded-[2rem] bg-gray-900 dark:bg-[#050508] hover:bg-red-600/5 transition-all group shadow-xl shadow-red-600/5 dark:shadow-none"
                    >
                      <div className="w-14 h-14 rounded-3xl bg-red-600/10 border border-red-600/20 flex items-center justify-center group-hover:scale-110 transition-all">
                        <HeaderHeart className="w-6 h-6 text-red-500 fill-red-500/20" />
                      </div>
                      <div>
                        <span className="block text-lg font-black text-white group-hover:text-red-500 transition-colors">ለመርዳት</span>
                        <span className="block text-[9px] font-bold text-red-500/50 uppercase tracking-[0.2em]">Support The Mission</span>
                      </div>
                    </Link>
                  </motion.div>
                </section>
              </div>

              {/* Ultra Premium Footer */}
              <div className="relative p-6 bg-gray-50 dark:bg-white/[0.02] border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 transition-all`}>
                    {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-yellow-500" />}
                  </div>
                  <div>
                    <p className="text-gray-900 dark:text-white font-black text-[10px] uppercase tracking-wider leading-none mb-1">Display</p>
                    <p className="text-gray-500 dark:text-white/40 text-[9px] tracking-widest uppercase">{theme} MODE</p>
                  </div>
                </div>

                <button
                  onClick={toggleTheme}
                  className="relative w-14 h-8 rounded-full bg-gray-200 dark:bg-white/10 border border-gray-300 dark:border-white/20 flex items-center p-1 transition-all"
                >
                  <motion.div
                    animate={{ x: theme === 'dark' ? 24 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-xl flex items-center justify-center"
                  >
                    <Zap className="w-3.5 h-3.5 text-white fill-current" />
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

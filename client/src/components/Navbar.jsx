import React, { useState, useEffect } from 'react'
import { ShieldCheck, Menu, X, UserPlus, Heart as HeaderHeart, Sun, Moon, LayoutDashboard, ChevronRight, Sparkles, Zap, Bell, Globe, ArrowUpRight } from 'lucide-react'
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
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1500] lg:hidden"
          >
            {/* Liquid Background */}
            <div className="absolute inset-0 bg-[#020202] overflow-hidden">
               <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 15, repeat: Infinity }} className="absolute -top-[20%] -left-[20%] w-[100%] h-[100%] bg-indigo-900/30 blur-[150px] rounded-full" />
               <motion.div animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 20, repeat: Infinity }} className="absolute -bottom-[20%] -right-[20%] w-[100%] h-[100%] bg-purple-900/20 blur-[150px] rounded-full" />
               <div className="absolute inset-0 bg-black/60 backdrop-blur-[100px]" />
            </div>

            <motion.div
              initial={{ x: '100%', skewX: 5 }} animate={{ x: 0, skewX: 0 }} exit={{ x: '100%', skewX: -5 }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="relative h-full flex flex-col overflow-y-auto no-scrollbar px-6 pt-6 pb-20"
            >
              {/* Minimalist Header Section */}
              <div className="flex items-center justify-between mb-6 pt-4">
                 <div className="flex flex-col">
                    <span className="text-[10px] font-black text-indigo-500 tracking-[0.6em] uppercase mb-1">Spirit & Truth</span>
                    <span className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">CHURCH</span></span>
                 </div>
                 <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center opacity-40">
                    <Globe className="w-5 h-5 text-white" />
                 </div>
              </div>

              {/* Spiritual Spotlight */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative p-8 rounded-[40px] bg-gradient-to-br from-indigo-600/10 to-transparent border border-white/5 mb-8 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/20 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <Sparkles className="w-5 h-5 text-indigo-400 mb-3" />
                <p className="text-xl font-black text-white italic leading-tight mb-2">"እግዚአብሔር ብርሃኔና መድኃኒቴ ነው፤ የሚያስፈራኝ ማን ነው?"</p>
                <span className="text-[10px] text-white/30 uppercase font-black tracking-widest">— መዝሙረ ዳዊት 27:1</span>
              </motion.div>

              {/* High-End Prism Grid Navigation */}
              <div className="grid grid-cols-1 gap-4 mb-8">
                {navLinks.map((item, i) => (
                  <motion.div
                    key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <Link
                      to={item.path} onClick={() => setIsMenuOpen(false)}
                      className="group relative flex items-center justify-between p-6 rounded-[35px] bg-white/5 border border-white/5 hover:bg-white/10 active:scale-[0.98] transition-all"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 flex items-center justify-center border border-white/5">
                           <ArrowUpRight className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-2xl font-black text-white uppercase italic tracking-tighter leading-none">{item.name}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Offerings Action */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                <Link
                  to="/offerings" onClick={() => setIsMenuOpen(false)}
                  className="relative flex items-center justify-between p-8 rounded-[40px] bg-indigo-600 text-white shadow-2xl mb-8 group overflow-hidden"
                >
                  <div className="relative z-10 flex items-center gap-5">
                     <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                        <HeaderHeart className="w-8 h-8 fill-current text-white" />
                     </div>
                     <div className="flex flex-col text-left">
                        <span className="text-xl font-black italic uppercase leading-none">ድጋፍ ያድርጉ</span>
                        <span className="text-[9px] font-bold text-white/60 uppercase tracking-widest mt-1">Make an Offering</span>
                     </div>
                  </div>
                  <ChevronRight className="w-7 h-7 relative z-10" />
                  <motion.div animate={{ opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </Link>
              </motion.div>

              {/* Auth / Identity */}
              <div className="mt-auto space-y-6">
                 <div className="flex gap-4">
                    <SignedIn>
                       <div className="flex-1 p-6 rounded-[40px] bg-white/5 border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                             <UserButton appearance={{ elements: { avatarBox: "w-14 h-14 rounded-2xl" } }} />
                             <span className="text-lg font-black text-white uppercase italic">መገለጫዬ</span>
                          </div>
                          {isAdmin && <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center"><LayoutDashboard className="w-6 h-6" /></Link>}
                       </div>
                    </SignedIn>
                    <SignedOut>
                       <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="flex-1 p-8 rounded-[40px] bg-white text-black flex items-center justify-center gap-5 shadow-2xl active:scale-95 transition-all">
                         <UserPlus className="w-7 h-7" />
                         <span className="text-2xl font-black uppercase italic tracking-tighter">መግቢያ</span>
                       </Link>
                    </SignedOut>
                 </div>

                 <div className="flex justify-between items-center py-6 opacity-40">
                    <div className="flex gap-10">
                       <span className="text-[10px] font-black uppercase tracking-widest text-white/50">FOLLOW US</span>
                       <div className="flex gap-6">
                          <span className="text-[10px] font-black uppercase tracking-widest">FB</span>
                          <span className="text-[10px] font-black uppercase tracking-widest">TW</span>
                          <span className="text-[10px] font-black uppercase tracking-widest">IG</span>
                       </div>
                    </div>
                    <span className="text-[8px] font-black uppercase tracking-[0.5em]">v3.5 PORTAL</span>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar

import React, { useState, useEffect } from 'react'
import { ShieldCheck, Menu, X, UserPlus, Heart as HeaderHeart, Sun, Moon, LayoutDashboard } from 'lucide-react'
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
    const checkRole = async () => {
      if (isSignedIn) {
        try {
          const token = await getToken();
          const API_BASE = 'http://localhost:5000'; // Hardcoded for immediate local visibility!
          const userEmail = user?.primaryEmailAddress?.emailAddress;

          const res = await fetch(`${API_BASE}/api/users/me`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              email: userEmail,
              firstName: user?.firstName,
              lastName: user?.lastName
            })
          });
          const data = await res.json();
          console.log("Admin Check Response:", data);

          if (data.success && (data.user.role === 'admin' || data.user.role === 'editor')) {
            setIsAdmin(true);
          } else if (userEmail === 'nehimiagulufa748@gmail.com') {
            setIsAdmin(true); // Emergency fallback
          }
        } catch (err) {
          console.error("Role check failed", err);
        
          const userEmail = user?.primaryEmailAddress?.emailAddress;
          if (userEmail === 'nehimiagulufa748@gmail.com') {
            setIsAdmin(true);
          }
        }
      }
    };
    checkRole();
  }, [isSignedIn, getToken, user]);

  return (
    <nav className="fixed top-0 w-full z-[100] border-b border-gray-100 dark:border-white/5 bg-white/70 dark:bg-black/70 backdrop-blur-3xl transition-colors duration-300">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400" />
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-4 group cursor-pointer">
          <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center shadow-2xl shadow-indigo-200 dark:shadow-none group-hover:rotate-[360deg] transition-transform duration-1000 overflow-hidden">
            <img 
              src={logo} 
              alt="በመስቀሉ ስራ የተዋጀች ዓለም አቀፍ ቤተክርስቲያን" 
              className="w-full h-full object-cover scale-150"
              style={{
                objectPosition: 'center',
                objectFit: 'cover'
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-gray-900 dark:text-white leading-none">በመስቀሉ ስራ
የተዋጀች</span>
            <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.3em] mt-2">ዓለም አቀፍ  ቤተክርስቲያን</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {[
            { name: 'መነሻ', path: '/home', type: 'link' },
            { name: 'ራዕያችን', path: '/vision', type: 'link' },
            { name: 'አገልግሎቶች', path: '/services', type: 'link' },
            { name: 'ዜና', path: '/news', type: 'link' },
            { name: 'ኩነቶች', path: '/events', type: 'link' },
            { name: 'ምስክርነቶች', path: '/testimonies', type: 'link' },
            { name: 'ያግኙን', path: '/contact', type: 'link' }
          ].map((item, i) => (
            item.type === 'link' ? (
              <Link key={i} to={item.path} className="text-xs font-black text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all uppercase tracking-[0.2em] relative group">
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-indigo-600 transition-all duration-300 rounded-full group-hover:w-full" />
              </Link>
            ) : (
              <a key={i} href={item.path} className="text-xs font-black text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all uppercase tracking-[0.2em] relative group">
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-indigo-600 transition-all duration-300 rounded-full group-hover:w-full" />
              </a>
            )
          ))}
          <div className="h-4 w-px bg-gray-200 dark:bg-white/10 mx-2" />

          {/* Support/Offering Link - Desktop */}
          <Link
            to="/offerings"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 text-red-500 dark:text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white dark:hover:bg-red-500 dark:hover:text-white transition-all duration-300 group"
          >
            <HeaderHeart className="w-4 h-4 fill-current group-hover:scale-125 transition-transform" />
            ለመርዳት
          </Link>

          {isAdmin && (
            <Link
              to="/admin"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white transition-all duration-300 group"
            >
              <LayoutDashboard className="w-4 h-4" />
              ዳሽቦርድ
            </Link>
          )}

          <div className="h-4 w-px bg-gray-200 dark:bg-white/10 mx-2" />
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-3 bg-gray-100 dark:bg-white/5 rounded-xl text-gray-900 dark:text-white hover:bg-indigo-50 dark:hover:bg-indigo-900/40 transition-all"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>


            <SignedOut>
              <Link to="/auth">
                <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 text-white text-[9px] font-black rounded-2xl hover:from-indigo-700 hover:to-purple-700 dark:hover:from-indigo-600 dark:hover:to-purple-600 transition-all duration-300 active:scale-95 uppercase tracking-[0.2em] flex items-center gap-2 shadow-md shadow-indigo-500/20 dark:shadow-indigo-500/15 hover:shadow-lg hover:shadow-indigo-500/25 border border-indigo-500/20">
                  <UserPlus className="w-3.5 h-3.5" /> ይመዝገቡ
                </button>
              </Link>
            </SignedOut>

            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10 rounded-xl",
                    userButtonPopoverCard: "dark:bg-[#0a0a0a] dark:border-white/10",
                    userButtonTrigger: "hover:scale-105 transition-transform"
                  }
                }}
                afterSignOutUrl="/home"
              />
            </SignedIn>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-900 dark:text-white"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-4 bg-gray-50 dark:bg-white/5 rounded-2xl text-gray-900 dark:text-white z-[101]">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-white dark:bg-black z-[100] lg:hidden flex flex-col p-8 pt-32 transition-colors"
            >
              <div className="flex flex-col gap-8">
                {[
                  { name: 'መነሻ', path: '/home', type: 'link' },
                  { name: 'ራዕያችን', path: '/vision', type: 'link' },
                  { name: 'አገልግሎቶች', path: '/services', type: 'link' },
                  { name: 'ዜና', path: '/news', type: 'link' },
                  { name: 'ኩነቶች', path: '/events', type: 'link' },
                  { name: 'ምስክርነቶች', path: '/testimonies', type: 'link' },
                  { name: 'ያግኙን', path: '/contact', type: 'link' }
                ].map((item, i) => (
                  item.type === 'link' ? (
                    <Link
                      key={i}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-widest"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <a
                      key={i}
                      href={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-widest"
                    >
                      {item.name}
                    </a>
                  )
                ))}
                <div className="h-px bg-gray-100 dark:bg-white/10 w-full my-4" />
                <Link
                  to="/auth"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-widest text-left"
                >
                  መግቢያ
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-black text-gray-400 uppercase tracking-widest text-left"
                >
                  የአባልነት ምዝገባ
                </Link>
                <Link
                  to="/offerings"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-xl font-black text-red-500 uppercase tracking-widest text-left flex items-center gap-3"
                >
                  <HeaderHeart className="w-6 h-6 fill-current" /> በገንዘብ ለመርዳት
                </Link>

                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-xl font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest text-left flex items-center gap-3"
                  >
                    <LayoutDashboard className="w-6 h-6" /> ዳሽቦርድ (Admin)
                  </Link>
                )}

                <div className="mt-4">
                  <SignedOut>
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                      <button className="w-full py-6 bg-gray-900 dark:bg-white text-white dark:text-black font-black rounded-3xl text-xl uppercase tracking-widest flex items-center justify-center gap-3">
                        <UserPlus className="w-6 h-6" /> ይመዝገቡ
                      </button>
                    </Link>
                  </SignedOut>

                  <SignedIn>
                    <div className="flex items-center gap-4 p-4 glass-pro dark:glass-pro-dark rounded-3xl">
                      <UserButton afterSignOutUrl="/home" />
                      <span className="text-sm font-black dark:text-white uppercase tracking-widest">መገለጫዬ</span>
                    </div>
                  </SignedIn>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

export default Navbar

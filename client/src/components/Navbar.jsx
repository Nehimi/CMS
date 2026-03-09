import React from 'react'
import { ShieldCheck, Menu, X, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = ({ isMenuOpen, setIsMenuOpen }) => (
  <nav className="fixed top-0 w-full z-[100] border-b border-gray-100 bg-white/70 backdrop-blur-3xl">
    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400" />
    <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
      <div className="flex items-center gap-4 group cursor-pointer">
        <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-200 group-hover:rotate-[360deg] transition-transform duration-1000">
          <ShieldCheck className="w-8 h-8 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-black tracking-tighter text-gray-900 leading-none">በመስቀሉ ስራ የተዋጀን</span>
          <span className="text-xs font-black text-indigo-600 uppercase tracking-[0.3em] mt-2">ቤተክርስቲያን</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-8">
        {[
          { name: 'ራዕያችን', path: '/vision', type: 'link' },
          { name: 'አገልግሎቶች', path: '#አገልግሎቶች', type: 'hash' },
          { name: 'ዜና', path: '#ዜና', type: 'hash' },
          { name: 'ኩነቶች', path: '#', type: 'hash' }
        ].map((item, i) => (
          item.type === 'link' ? (
            <Link key={i} to={item.path} className="text-xs font-black text-gray-400 hover:text-indigo-600 transition-all uppercase tracking-[0.2em] relative group">
              {item.name}
              <span className="absolute -bottom-2 left-0 w-0 h-1 bg-indigo-600 group-hover:w-full transition-all duration-300 rounded-full" />
            </Link>
          ) : (
            <a key={i} href={item.path} className="text-xs font-black text-gray-400 hover:text-indigo-600 transition-all uppercase tracking-[0.2em] relative group">
              {item.name}
              <span className="absolute -bottom-2 left-0 w-0 h-1 bg-indigo-600 group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          )
        ))}
        <div className="h-4 w-px bg-gray-200 mx-2" />
        <div className="flex items-center gap-4">
          <button className="text-[10px] font-black text-gray-900 uppercase tracking-widest hover:text-indigo-600 transition-colors">
            መግቢያ
          </button>
          <Link to="/register">
            <button className="px-8 py-4 bg-indigo-600 text-white text-[10px] font-black rounded-2xl hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-100 transition-all active:scale-95 uppercase tracking-widest flex items-center gap-2">
              <UserPlus className="w-4 h-4" /> ምዝገባ
            </button>
          </Link>
        </div>
      </div>

      <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-4 bg-gray-50 rounded-2xl text-gray-900 z-[101]">
        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[100] lg:hidden flex flex-col p-8 pt-32"
          >
            <div className="flex flex-col gap-8">
              {[
                { name: 'ራዕያችን', path: '/vision', type: 'link' },
                { name: 'አገልግሎቶች', path: '#አገልግሎቶች', type: 'hash' },
                { name: 'ዜና', path: '#ዜና', type: 'hash' },
                { name: 'ኩነቶች', path: '#', type: 'hash' }
              ].map((item, i) => (
                item.type === 'link' ? (
                  <Link 
                    key={i} 
                    to={item.path} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-black text-gray-900 uppercase tracking-widest"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a 
                    key={i} 
                    href={item.path} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-black text-gray-900 uppercase tracking-widest"
                  >
                    {item.name}
                  </a>
                )
              ))}
              <div className="h-px bg-gray-100 w-full my-4" />
              <button className="text-xl font-black text-gray-900 uppercase tracking-widest text-left">
                መግቢያ
              </button>
              <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                <button className="w-full py-6 bg-indigo-600 text-white font-black rounded-3xl text-xl uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-indigo-100">
                  <UserPlus className="w-6 h-6" /> ምዝገባ
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </nav>
)

export default Navbar

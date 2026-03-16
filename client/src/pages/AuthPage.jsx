import React, { useState } from 'react'
import { SignIn, SignUp } from '@clerk/clerk-react'
import { motion, AnimatePresence } from 'framer-motion'
import {
   ShieldCheck,
   Sparkles,
   ChevronLeft,
   Zap,
   Star,
   UserPlus,
   LogIn,
   ArrowRight
} from 'lucide-react'
import { Link } from 'react-router-dom'

const AuthPage = () => {
   const [isLogin, setIsLogin] = useState(true)

   return (
      <div className="min-h-screen bg-white dark:bg-[#050505] flex overflow-hidden selection:bg-indigo-600 dark:selection:bg-indigo-900 selection:text-white transition-colors duration-300">
         {/* Left Decoration Side - Ultra Style */}
         <div className="hidden lg:flex lg:w-3/5 bg-gray-950 dark:bg-black relative items-center justify-center p-24 overflow-hidden transition-colors">
            {/* Background Orbs & Stardust */}
            <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-indigo-600/20 dark:bg-indigo-900/10 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2 transition-colors" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-purple-600/10 dark:bg-purple-900/5 blur-[180px] rounded-full -translate-x-1/2 translate-y-1/2 transition-colors" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none" />

            <div className="relative z-10 max-w-4xl space-y-20">
               <Link to="/news" className="inline-flex items-center gap-4 px-8 py-4 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.5em] hover:bg-white/10 transition-all group">
                  <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> ወደ ዜና ገጽ
               </Link>

               <div className="space-y-12">
                  <AnimatePresence mode="wait">
                     {isLogin ? (
                        <motion.div
                           key="login"
                           initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -20 }}
                           transition={{ duration: 0.3 }}
                        >
                           <h1 className="text-8xl md:text-[140px] font-black text-white tracking-tighter leading-[0.8] uppercase italic">
                              እንኳን <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-white drop-shadow-2xl">ተመለሱ።</span>
                           </h1>
                           <p className="text-3xl text-gray-500 dark:text-gray-400 font-medium italic leading-relaxed max-w-2xl transition-colors mt-8">
                              የቤተክርስቲያናችንን የአስተዳደር ስርዓት ለመጠቀም እና አገልግሎቱን ለማፋጠን ማንነትዎን ያረጋግጡ።
                           </p>
                        </motion.div>
                     ) : (
                        <motion.div
                           key="signup"
                           initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: -20 }}
                           transition={{ duration: 0.3 }}
                        >
                           <h1 className="text-8xl md:text-[140px] font-black text-white tracking-tighter leading-[0.8] uppercase italic">
                              አዲስ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-white drop-shadow-2xl">አካውንት።</span>
                           </h1>
                           <p className="text-3xl text-gray-500 dark:text-gray-400 font-medium italic leading-relaxed max-w-2xl transition-colors mt-8">
                              የቤተክርስቲያናችንን የአስተዳደር ስርዓት ለመጠቀም እና አገልግሎቱን በዲጂታል መንገድ ለመከታተል አካውንት ይፍጠሩ።
                           </p>
                        </motion.div>
                     )}
                  </AnimatePresence>
               </div>

               <div className="grid grid-cols-2 gap-12 pt-20">
                  <div className="space-y-6">
                     <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 shadow-2xl">
                        <Zap className="w-8 h-8 text-indigo-400 fill-indigo-400" />
                     </div>
                     <h4 className="text-xl font-black text-white uppercase italic tracking-widest">ፈጣን አሰራር</h4>
                     <p className="text-gray-500 dark:text-gray-400 text-sm font-medium italic transition-colors">በጥቂት ሰከንዶች ውስጥ ሁሉንም መረጃዎች ማግኘት ይችላሉ።</p>
                  </div>
                  <div className="space-y-6">
                     <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 shadow-2xl">
                        <Star className="w-8 h-8 text-indigo-400 fill-indigo-400" />
                     </div>
                     <h4 className="text-xl font-black text-white uppercase italic tracking-widest">ከፍተኛ ጥበቃ</h4>
                     <p className="text-gray-500 dark:text-gray-400 text-sm font-medium italic transition-colors">የመረጃዎ ደህንነት እና ግላዊነት በእኛ ዘንድ የተጠበቀ ነው።</p>
                  </div>
               </div>
            </div>

            {/* Cinematic overlay image mockup */}
            <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-white dark:bg-black opacity-5 blur-[120px] rounded-full transition-colors" />
         </div>

         {/* Right Auth Side - Ultra Minimalist */}
         <div className="w-full lg:w-2/5 flex flex-col justify-center p-8 md:p-24 relative dark:bg-[#050505] transition-colors">
            <div className="max-w-[480px] mx-auto w-full space-y-16">

               {/* Logo for mobile */}
               <div className="lg:hidden flex items-center gap-4 mb-16">
                  <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-2xl shadow-indigo-200 dark:shadow-none transition-all">
                     <ShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-black tracking-tighter text-gray-900 dark:text-white uppercase transition-colors">በመስቀሉ ስራ የተዋጀን</span>
               </div>

               {/* Toggle Buttons */}
               <div className="flex items-center justify-center gap-2 p-1 bg-gray-100 dark:bg-white/5 rounded-2xl">
                  <button
                     onClick={() => setIsLogin(true)}
                     className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                        isLogin
                           ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-lg'
                           : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                     }`}
                  >
                     <LogIn className="w-4 h-4" />
                     መግቢያ
                  </button>
                  <button
                     onClick={() => setIsLogin(false)}
                     className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                        !isLogin
                           ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-lg'
                           : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                     }`}
                  >
                     <UserPlus className="w-4 h-4" />
                     ይመዝገቡ
                  </button>
               </div>

               <div className="space-y-6">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-[2px] bg-indigo-600 dark:bg-indigo-400 transition-colors" />
                     <span className="text-[10px] font-black uppercase tracking-[0.6em] text-indigo-600 dark:text-indigo-400 transition-colors">
                        {isLogin ? 'Secure Access' : 'System Enrollment'}
                     </span>
                  </div>
                  <h2 className="text-6xl font-black text-gray-900 dark:text-white tracking-tighter leading-none italic uppercase transition-colors">
                     {isLogin ? 'መግቢያ።' : 'ይመዝገቡ።'}
                  </h2>
                  <p className="text-lg text-gray-400 dark:text-gray-500 font-medium italic leading-relaxed transition-colors">
                     {isLogin ? 'ኢሜይል እና የይለፍ ቃልዎን ያስገቡ።' : 'የሲስተም ተጠቃሚ ለመሆን የሚከተለውን ፎርም ይሙሉ።'}
                  </p>
               </div>

               <div className="flex justify-center w-full">
                  <AnimatePresence mode="wait">
                     {isLogin ? (
                        <motion.div
                           key="signin"
                           initial={{ opacity: 0, x: 20 }}
                           animate={{ opacity: 1, x: 0 }}
                           exit={{ opacity: 0, x: -20 }}
                           transition={{ duration: 0.3 }}
                           className="w-full"
                        >
                           <SignIn
                              appearance={{
                                 elements: {
                                    rootBox: "mx-auto w-full max-w-md",
                                    card: "bg-transparent shadow-none w-full p-0 max-w-full",
                                    headerTitle: "hidden",
                                    headerSubtitle: "hidden",
                                    socialButtonsBlockButton: "w-full text-gray-900 border-2 border-gray-200 py-3 hover:bg-gray-50 dark:text-white dark:border-white/10 dark:hover:bg-white/5 transition-all text-sm font-bold uppercase tracking-wider rounded-2xl flex items-center justify-center gap-3",
                                    formButtonPrimary: "w-full py-4 mt-4 bg-gray-900 dark:bg-white text-white dark:text-black font-black rounded-full hover:bg-indigo-600 dark:hover:bg-indigo-400 dark:hover:text-white transition-all shadow-xl uppercase tracking-widest text-lg",
                                    formFieldInput: "w-full bg-gray-50 dark:bg-white/5 border-2 border-transparent px-6 py-4 rounded-2xl text-lg font-bold text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:bg-white dark:focus:bg-black focus:border-indigo-600 outline-none transition-all",
                                    formFieldLabel: "text-gray-900 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-widest",
                                    footerActionText: "text-gray-500 font-medium italic",
                                    footerActionLink: "text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest hover:underline ml-2",
                                    dividerLine: "bg-gray-200 dark:bg-white/10",
                                    dividerText: "text-gray-400 text-xs font-bold uppercase tracking-widest",
                                 }
                              }}
                              routing="path"
                              path="/auth"
                              signUpUrl="/auth"
                           />
                        </motion.div>
                     ) : (
                        <motion.div
                           key="signup"
                           initial={{ opacity: 0, x: 20 }}
                           animate={{ opacity: 1, x: 0 }}
                           exit={{ opacity: 0, x: -20 }}
                           transition={{ duration: 0.3 }}
                           className="w-full"
                        >
                           <SignUp
                              appearance={{
                                 elements: {
                                    rootBox: "mx-auto w-full max-w-md",
                                    card: "bg-transparent shadow-none w-full p-0 max-w-full",
                                    headerTitle: "hidden",
                                    headerSubtitle: "hidden",
                                    socialButtonsBlockButton: "w-full text-gray-900 border-2 border-gray-200 py-3 hover:bg-gray-50 dark:text-white dark:border-white/10 dark:hover:bg-white/5 transition-all text-sm font-bold uppercase tracking-wider rounded-2xl flex items-center justify-center gap-3",
                                    formButtonPrimary: "w-full py-4 mt-4 bg-gray-900 dark:bg-white text-white dark:text-black font-black rounded-full hover:bg-indigo-600 dark:hover:bg-indigo-400 dark:hover:text-white transition-all shadow-xl uppercase tracking-widest text-lg",
                                    formFieldInput: "w-full bg-gray-50 dark:bg-white/5 border-2 border-transparent px-6 py-4 rounded-2xl text-lg font-bold text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:bg-white dark:focus:bg-black focus:border-indigo-600 outline-none transition-all",
                                    formFieldLabel: "text-gray-900 dark:text-gray-300 font-bold mb-2 uppercase text-xs tracking-widest",
                                    footerActionText: "text-gray-500 font-medium italic",
                                    footerActionLink: "text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest hover:underline ml-2",
                                    dividerLine: "bg-gray-200 dark:bg-white/10",
                                    dividerText: "text-gray-400 text-xs font-bold uppercase tracking-widest",
                                 }
                              }}
                              routing="path"
                              path="/auth"
                              signInUrl="/auth"
                           />
                        </motion.div>
                     )}
                  </AnimatePresence>
               </div>
            </div>

            {/* Footer simple */}
            <div className="absolute bottom-12 left-0 right-0 text-center px-8">
               <p className="text-[10px] font-black text-gray-300 dark:text-gray-700 uppercase tracking-[0.5em] transition-colors">
                  Powering the Future of Church Management
               </p>
            </div>
         </div>
      </div>
   )
}

export default AuthPage

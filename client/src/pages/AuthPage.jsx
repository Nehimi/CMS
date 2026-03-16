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
   ArrowRight,
   Lock,
   Layers,
   Cpu
} from 'lucide-react'
import { Link } from 'react-router-dom'

const AuthPage = () => {
   const [isLogin, setIsLogin] = useState(true)

   return (
      <div className="min-h-screen bg-white dark:bg-[#050505] flex overflow-hidden selection:bg-indigo-600 dark:selection:bg-indigo-900 selection:text-white transition-colors duration-500 font-['Outfit']">
         
         {/* Ultra Cinematic Background Layer */}
         <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            <div className="absolute top-[-20%] right-[-10%] w-[1500px] h-[1500px] bg-indigo-600/10 dark:bg-indigo-900/10 blur-[250px] rounded-full animate-float transition-colors" />
            <div className="absolute bottom-[-10%] left-[-20%] w-[1200px] h-[1200px] bg-purple-600/5 dark:bg-purple-900/5 blur-[200px] rounded-full transition-colors" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
         </div>

         {/* Left Side: Majesty Branding & Inspiration (Hidden on Mobile) */}
         <div className="hidden lg:flex lg:w-[55%] relative items-center justify-center p-24 overflow-hidden z-10 border-r border-gray-100 dark:border-white/5">
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-black/50 dark:to-transparent pointer-events-none" />
            
            <div className="relative z-20 max-w-4xl space-y-24">
               {/* Back Button */}
               <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
               >
                  <Link to="/news" className="inline-flex items-center gap-5 px-10 py-5 bg-white dark:bg-white/5 backdrop-blur-3xl rounded-[30px] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white text-[10px] font-black uppercase tracking-[0.6em] hover:bg-gray-900 hover:text-white dark:hover:bg-indigo-600 transition-all group shadow-2xl shadow-indigo-500/10">
                     <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> ወደ ዜና ገጽ
                  </Link>
               </motion.div>

               <div className="space-y-16">
                  <AnimatePresence mode="wait">
                     {isLogin ? (
                        <motion.div
                           key="login"
                           initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                           animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                           exit={{ opacity: 0, y: -50, filter: 'blur(10px)' }}
                           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                           <div className="flex items-center gap-6 mb-12">
                              <div className="w-16 h-[2px] bg-indigo-600 dark:bg-indigo-400" />
                              <span className="text-xs font-black uppercase tracking-[0.8em] text-indigo-600 dark:text-indigo-400">Authenticated Portal</span>
                           </div>
                           <h1 className="text-9xl md:text-[160px] font-black text-gray-950 dark:text-white tracking-tighter leading-[0.8] uppercase italic">
                              እንኳን <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-400 to-indigo-600 drop-shadow-[0_25px_25px_rgba(79,70,229,0.3)]">ተመለሱ።</span>
                           </h1>
                           <p className="text-4xl text-gray-400 dark:text-gray-500 font-medium italic leading-loose max-w-3xl mt-16 transition-colors">
                              የቤተክርስቲያናችንን የአስተዳደር ስርዓት ለመጠቀም እና አገልግሎቱን ለማፋጠን ማንነትዎን ያረጋግጡ።
                           </p>
                        </motion.div>
                     ) : (
                        <motion.div
                           key="signup"
                           initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                           animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                           exit={{ opacity: 0, y: -50, filter: 'blur(10px)' }}
                           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                           <div className="flex items-center gap-6 mb-12">
                              <div className="w-16 h-[2px] bg-indigo-600 dark:bg-indigo-400" />
                              <span className="text-xs font-black uppercase tracking-[0.8em] text-indigo-600 dark:text-indigo-400">System Enrollment</span>
                           </div>
                           <h1 className="text-9xl md:text-[160px] font-black text-gray-950 dark:text-white tracking-tighter leading-[0.8] uppercase italic">
                              አዲስ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-400 to-indigo-600 drop-shadow-[0_25px_25px_rgba(79,70,229,0.3)]">አካውንት።</span>
                           </h1>
                           <p className="text-4xl text-gray-400 dark:text-gray-500 font-medium italic leading-loose max-w-3xl mt-16 transition-colors">
                              የቤተክርስቲያናችንን የአስተዳደር ስርዓት ለመጠቀም እና አገልግሎቱን በዲጂታል መንገድ ለመከታተል አካውንት ይፍጠሩ።
                           </p>
                        </motion.div>
                     )}
                  </AnimatePresence>
               </div>

               {/* Feature Grid */}
               <div className="grid grid-cols-2 gap-16 md:gap-24 pt-12">
                  {[
                     { icon: Cpu, title: 'ፈጣን አሰራር', desc: 'በዘመናዊ ቴክኖሎጂ የታገዘ የሲስተም ፍጥነት።' },
                     { icon: Lock, title: 'ከፍተኛ ጥበቃ', desc: 'የመረጃዎ ደህንነት በከፍተኛ ሁኔታ የተጠበቀ ነው።' }
                  ].map((feat, i) => (
                     <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + (i * 0.1) }}
                        key={i} 
                        className="space-y-6 group"
                     >
                        <div className="w-20 h-20 bg-gray-50 dark:bg-white/5 rounded-[30px] flex items-center justify-center border border-gray-100 dark:border-white/10 shadow-2xl group-hover:scale-110 group-hover:bg-indigo-600 group-hover:border-indigo-500 transition-all duration-500">
                           <feat.icon className="w-10 h-10 text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors" />
                        </div>
                        <h4 className="text-2xl font-black text-gray-900 dark:text-white uppercase italic tracking-widest">{feat.title}</h4>
                        <p className="text-gray-400 dark:text-gray-500 text-lg font-medium italic transition-colors leading-relaxed">{feat.desc}</p>
                     </motion.div>
                  ))}
               </div>
            </div>
         </div>

         {/* Right Side: High-End Auth Container */}
         <div className="w-full lg:w-[45%] flex flex-col justify-center p-8 md:p-24 relative z-20">
            <div className="max-w-[540px] mx-auto w-full space-y-16">

               {/* Mobile Logo & Brand */}
               <div className="lg:hidden flex flex-col items-center gap-6 mb-16 text-center">
                  <div className="w-20 h-20 bg-indigo-600 rounded-[30px] flex items-center justify-center shadow-2xl shadow-indigo-200 transition-all transform hover:rotate-12">
                     <ShieldCheck className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-black tracking-tighter text-gray-900 dark:text-white uppercase italic">በመስቀሉ ስራ የተዋጀን</h3>
               </div>

               {/* Premium Toggle with Magnetic Feel */}
               <div className="flex items-center justify-center p-2 bg-gray-100 dark:bg-white/5 backdrop-blur-3xl rounded-[35px] border border-gray-200 dark:border-white/10 shadow-inner">
                  <button
                     onClick={() => setIsLogin(true)}
                     className={`flex-1 flex items-center justify-center gap-3 px-8 py-5 rounded-[28px] font-black text-[10px] uppercase tracking-[0.3em] transition-all duration-500 ${
                        isLogin
                           ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-2xl scale-[1.02]'
                           : 'text-gray-400 hover:text-gray-900 dark:hover:text-white'
                     }`}
                  >
                     <LogIn className="w-4 h-4" /> መግቢያ
                  </button>
                  <button
                     onClick={() => setIsLogin(false)}
                     className={`flex-1 flex items-center justify-center gap-3 px-8 py-5 rounded-[28px] font-black text-[10px] uppercase tracking-[0.3em] transition-all duration-500 ${
                        !isLogin
                           ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-2xl scale-[1.02]'
                           : 'text-gray-400 hover:text-gray-900 dark:hover:text-white'
                     }`}
                  >
                     <UserPlus className="w-4 h-4" /> ይመዝገቡ
                  </button>
               </div>

               {/* Form Header */}
               <div className="space-y-8">
                  <div className="flex items-center gap-5">
                     <div className="w-12 h-[3px] bg-indigo-600 dark:bg-indigo-400" />
                     <span className="text-[10px] font-black uppercase tracking-[0.8em] text-indigo-600 dark:text-indigo-400">
                        {isLogin ? 'Secure Access' : 'System Enrollment'}
                     </span>
                  </div>
                  <h2 className="text-7xl font-black text-gray-950 dark:text-white tracking-tighter leading-none italic uppercase">
                     {isLogin ? 'መግቢያ።' : 'ምዝገባ።'}
                  </h2>
                  <p className="text-xl text-gray-500 dark:text-gray-400 font-medium italic transition-colors leading-relaxed">
                     {isLogin 
                        ? 'የተጠቃሚ መረጃዎን በማስገባት ወደ ሲስተሙ ይግቡ።' 
                        : 'የሲስተም ተጠቃሚ ለመሆን አስፈላጊውን መረጃ ይሙሉ እና ይመዝገቡ።'}
                  </p>
               </div>

               {/* Clerk Component Integration with 'Majesty' Styles */}
               <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-[50px] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                  
                  <div className="relative bg-white/70 dark:bg-white/5 backdrop-blur-3xl rounded-[50px] p-10 md:p-14 border border-gray-100 dark:border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] dark:shadow-none">
                     <AnimatePresence mode="wait">
                        {isLogin ? (
                           <motion.div
                              key="signin"
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ duration: 0.5 }}
                              className="w-full"
                           >
                              <SignIn
                                 appearance={{
                                    elements: {
                                       rootBox: "w-full",
                                       card: "bg-transparent shadow-none w-full p-0 flex flex-col mx-auto",
                                       main: "w-full p-0 flex flex-col gap-8",
                                       header: "hidden",
                                       socialButtonsBlockButton: "w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 py-5 hover:bg-gray-50 dark:hover:bg-white/10 text-gray-900 dark:text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-[25px] flex items-center justify-center gap-4 transition-all active:scale-95",
                                       socialButtonsIconButton: "bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-5 hover:bg-gray-50 dark:hover:bg-white/10 rounded-[25px] transition-all active:scale-95",
                                       formButtonPrimary: "w-full py-6 mt-4 bg-indigo-600 dark:bg-white text-white dark:text-black font-black rounded-full hover:bg-indigo-700 dark:hover:bg-indigo-400 dark:hover:text-white transition-all transform hover:-translate-y-1 shadow-[0_20px_40px_-10px_rgba(79,70,229,0.4)] uppercase tracking-[0.4em] text-[10px]",
                                       formFieldInput: "w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/5 px-8 py-5 rounded-[25px] text-lg font-bold text-gray-900 dark:text-white placeholder-gray-300 dark:placeholder-gray-700 focus:bg-white dark:focus:bg-black focus:border-indigo-600 dark:focus:border-indigo-400 outline-none transition-all shadow-inner",
                                       formFieldLabel: "text-gray-900 dark:text-gray-400 font-black mb-4 uppercase text-[9px] tracking-[0.5em] ml-2",
                                       footerActionText: "text-gray-400 font-medium italic",
                                       footerActionLink: "text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.2em] hover:underline ml-2 text-[10px]",
                                       dividerLine: "bg-gray-200 dark:bg-white/5",
                                       dividerText: "text-gray-300 dark:text-gray-600 text-[10px] font-black uppercase tracking-[0.8em]",
                                       identityPreviewText: "text-white opacity-80",
                                       identityPreviewEditButtonIcon: "text-white",
                                       formFieldInputShowPasswordButton: "text-gray-400 hover:text-indigo-600",
                                       formResendCodeLink: "text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.2em] text-[10px]"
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
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              transition={{ duration: 0.5 }}
                              className="w-full"
                           >
                              <SignUp
                                 appearance={{
                                    elements: {
                                       rootBox: "w-full",
                                       card: "bg-transparent shadow-none w-full p-0 flex flex-col mx-auto",
                                       main: "w-full p-0 flex flex-col gap-8",
                                       header: "hidden",
                                       socialButtonsBlockButton: "w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 py-5 hover:bg-gray-50 dark:hover:bg-white/10 text-gray-900 dark:text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-[25px] flex items-center justify-center gap-4 transition-all active:scale-95",
                                       socialButtonsIconButton: "bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-5 hover:bg-gray-50 dark:hover:bg-white/10 rounded-[25px] transition-all active:scale-95",
                                       formButtonPrimary: "w-full py-6 mt-4 bg-indigo-600 dark:bg-white text-white dark:text-black font-black rounded-full hover:bg-indigo-700 dark:hover:bg-indigo-400 dark:hover:text-white transition-all transform hover:-translate-y-1 shadow-[0_20px_40px_-10px_rgba(79,70,229,0.4)] uppercase tracking-[0.4em] text-[10px]",
                                       formFieldInput: "w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/5 px-8 py-5 rounded-[25px] text-lg font-bold text-gray-900 dark:text-white placeholder-gray-300 dark:placeholder-gray-700 focus:bg-white dark:focus:bg-black focus:border-indigo-600 dark:focus:border-indigo-400 outline-none transition-all shadow-inner",
                                       formFieldLabel: "text-gray-900 dark:text-gray-400 font-black mb-4 uppercase text-[9px] tracking-[0.5em] ml-2",
                                       footerActionText: "text-gray-400 font-medium italic",
                                       footerActionLink: "text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.2em] hover:underline ml-2 text-[10px]",
                                       dividerLine: "bg-gray-200 dark:bg-white/5",
                                       dividerText: "text-gray-300 dark:text-gray-600 text-[10px] font-black uppercase tracking-[0.8em]",
                                       formFieldInputShowPasswordButton: "text-gray-400 hover:text-indigo-600",
                                       formResendCodeLink: "text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.2em] text-[10px]"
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

               {/* Redesigned Footer */}
               <div className="pt-12 flex flex-col items-center gap-8">
                  <div className="flex items-center gap-10">
                     <span className="w-16 h-[1px] bg-gray-200 dark:bg-white/5" />
                     <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
                     <span className="w-16 h-[1px] bg-gray-200 dark:bg-white/5" />
                  </div>
                  <p className="text-[11px] font-black text-gray-300 dark:text-gray-700 uppercase tracking-[0.6em] transition-colors text-center">
                     Powering the Future of Church Management
                  </p>
               </div>
            </div>
         </div>
      </div>
   )
}

export default AuthPage

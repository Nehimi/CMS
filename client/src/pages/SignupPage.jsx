import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ShieldCheck, 
  ArrowRight, 
  Mail, 
  Lock, 
  User,
  Eye, 
  EyeOff,
  Sparkles,
  ChevronLeft,
  Zap,
  Star,
  UserPlus,
  ShieldAlert
} from 'lucide-react'
import { Link } from 'react-router-dom'

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] flex overflow-hidden selection:bg-indigo-600 dark:selection:bg-indigo-900 selection:text-white transition-colors duration-300">
      {/* Left Decoration Side - Ultra Style */}
      <div className="hidden lg:flex lg:w-3/5 bg-gray-950 dark:bg-black relative items-center justify-center p-24 overflow-hidden transition-colors">
         <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-indigo-600/20 dark:bg-indigo-900/10 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2 transition-colors" />
         <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-purple-600/10 dark:bg-purple-900/5 blur-[180px] rounded-full -translate-x-1/2 translate-y-1/2 transition-colors" />
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
         
         <div className="relative z-10 max-w-4xl space-y-20">
            <Link to="/" className="inline-flex items-center gap-4 px-8 py-4 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.5em] hover:bg-white/10 transition-all group">
               <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> ወደ መነሻ ገጽ
            </Link>
            
            <div className="space-y-12">
               <h1 className="text-8xl md:text-[140px] font-black text-white tracking-tighter leading-[0.8] uppercase italic">
                  አዲስ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-white drop-shadow-2xl">አካውንት።</span>
               </h1>
               <p className="text-3xl text-gray-500 dark:text-gray-400 font-medium italic leading-relaxed max-w-2xl transition-colors">
                  የቤተክርስቲያናችንን የአስተዳደር ስርዓት ለመጠቀም እና አገልግሎቱን በዲጂታል መንገድ ለመከታተል አካውንት ይፍጠሩ።
               </p>
            </div>

            <div className="grid grid-cols-2 gap-12 pt-20">
               <div className="space-y-6">
                  <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 shadow-2xl transition-transform hover:scale-110">
                     <ShieldCheck className="w-8 h-8 text-indigo-400 fill-indigo-400" />
                  </div>
                  <h4 className="text-xl font-black text-white uppercase italic tracking-widest">ደህንነቱ የተጠበቀ</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium italic transition-colors">የእርስዎ ግላዊ መረጃ በዘመናዊ ኢንክሪፕሽን ጥበቃ ይደረግለታል።</p>
               </div>
               <div className="space-y-6">
                  <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 shadow-2xl transition-transform hover:scale-110">
                     <Zap className="w-8 h-8 text-indigo-400 fill-indigo-400" />
                  </div>
                  <h4 className="text-xl font-black text-white uppercase italic tracking-widest">ቀጥታ ግንኙነት</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium italic transition-colors">ከቤተክርስቲያኗ አስተዳደር ጋር ቀጥተኛ የዲጂታል ግንኙነት ይኖራችኋል።</p>
               </div>
            </div>
         </div>
      </div>

      {/* Right Signup Side - Ultra Minimalist */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center p-8 md:p-24 relative overflow-y-auto no-scrollbar dark:bg-[#050505] transition-colors">
         <div className="max-w-[480px] mx-auto w-full space-y-12">
            
            <div className="space-y-6">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-[2px] bg-indigo-600 dark:bg-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.5)] transition-colors" />
                  <span className="text-[10px] font-black uppercase tracking-[0.6em] text-indigo-600 dark:text-indigo-400 transition-colors">System Enrollment</span>
               </div>
               <h2 className="text-6xl font-black text-gray-900 dark:text-white tracking-tighter leading-none italic uppercase transition-colors">ይመዝገቡ።</h2>
               <p className="text-lg text-gray-400 dark:text-gray-500 font-medium italic leading-relaxed transition-colors">የሲስተም ተጠቃሚ ለመሆን የሚከተለውን ፎርም ይሙሉ።</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
               <div className="space-y-4">
                  {/* Full Name */}
                  <div className="group relative">
                     <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors" />
                     </div>
                     <input 
                        type="text" 
                        placeholder="ሙሉ ስም" 
                        className="w-full bg-gray-50 dark:bg-white/5 border-2 border-transparent px-16 py-7 rounded-[30px] text-lg font-bold text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:bg-white dark:focus:bg-black focus:border-indigo-600 dark:focus:border-indigo-500 outline-none transition-all shadow-sm focus:shadow-2xl focus:shadow-indigo-100 dark:focus:shadow-none"
                     />
                  </div>

                  {/* Email */}
                  <div className="group relative">
                     <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors" />
                     </div>
                     <input 
                        type="email" 
                        placeholder="ኢሜይል" 
                        className="w-full bg-gray-50 dark:bg-white/5 border-2 border-transparent px-16 py-7 rounded-[30px] text-lg font-bold text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:bg-white dark:focus:bg-black focus:border-indigo-600 dark:focus:border-indigo-500 outline-none transition-all shadow-sm focus:shadow-2xl focus:shadow-indigo-100 dark:focus:shadow-none"
                     />
                  </div>
                  
                  {/* Password */}
                  <div className="group relative">
                     <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors" />
                     </div>
                     <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="የይለፍ ቃል" 
                        className="w-full bg-gray-50 dark:bg-white/5 border-2 border-transparent px-16 py-7 rounded-[30px] text-lg font-bold text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:bg-white dark:focus:bg-black focus:border-indigo-600 dark:focus:border-indigo-500 outline-none transition-all shadow-sm focus:shadow-2xl focus:shadow-indigo-100 dark:focus:shadow-none"
                     />
                     <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-8 flex items-center text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                     >
                        {showPassword ? <EyeOff className="h-6 w-6" /> : <Eye className="h-6 w-6" />}
                     </button>
                  </div>

                  {/* Confirm Password */}
                  <div className="group relative">
                     <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
                        <ShieldAlert className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors" />
                     </div>
                     <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="የይለፍ ቃል ያረጋግጡ" 
                        className="w-full bg-gray-50 dark:bg-white/5 border-2 border-transparent px-16 py-7 rounded-[30px] text-lg font-bold text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:bg-white dark:focus:bg-black focus:border-indigo-600 dark:focus:border-indigo-500 outline-none transition-all shadow-sm focus:shadow-2xl focus:shadow-indigo-100 dark:focus:shadow-none"
                     />
                  </div>
               </div>

               <div className="px-4">
                  <label className="flex items-start gap-3 cursor-pointer group">
                     <input type="checkbox" className="mt-1 w-5 h-5 rounded-lg border-2 border-gray-200 dark:border-white/10 dark:bg-white/5 text-indigo-600 focus:ring-indigo-600 transition-all cursor-pointer" />
                     <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-relaxed group-hover:text-gray-900 dark:group-hover:text-gray-300 transition-colors">
                        በቤተክርስቲያኗ የአጠቃቀም መመሪያዎች እና በዲጂታል ደህንነት ፖሊሲዎች እስማማለሁ።
                     </span>
                  </label>
               </div>

               <button className="w-full py-9 bg-gray-900 dark:bg-white text-white dark:text-black font-black rounded-[40px] text-2xl hover:bg-indigo-600 dark:hover:bg-indigo-400 dark:hover:text-white transition-all shadow-3xl hover:shadow-indigo-200 dark:shadow-none active:scale-95 flex items-center justify-center gap-6 italic uppercase group transition-all">
                  አካውንት ይፍጠሩ <UserPlus className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
               </button>
            </form>
            
            <div className="text-center pt-8 border-t border-gray-100 dark:border-white/10 transition-colors">
               <p className="text-gray-400 dark:text-gray-500 text-sm font-medium italic transition-colors">
                  ቀድሞ አካውንት አለዎት? <Link to="/login" className="text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest hover:underline ml-2 transition-colors">ይግቡ</Link>
               </p>
            </div>
         </div>
      </div>
    </div>

  )
}

export default SignupPage

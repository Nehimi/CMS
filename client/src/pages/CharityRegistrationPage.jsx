import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart, 
  ArrowRight, 
  User, 
  Mail, 
  Phone, 
  MessageSquare, 
  Target, 
  Star, 
  CheckCircle2, 
  ShieldCheck,
  Zap,
  Sparkles,
  Award
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CharityRegistrationPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceType: 'volunteer',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulated submission
    setIsSubmitted(true)
    setTimeout(() => {
      navigate('/charity')
    }, 5000)
  }

  const benefits = [
    { icon: Heart, text: "የበረከት ተካፋይ መሆን", color: "text-rose-500" },
    { icon: Target, text: "ትውልድን የመለወጥ አላማ", color: "text-indigo-500" },
    { icon: Award, text: "መንፈሳዊ እርካታ እና እድገት", color: "text-amber-500" }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-rose-600 selection:text-white transition-colors duration-700 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Cinematic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-rose-100/20 dark:bg-rose-900/10 blur-[200px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-indigo-100/20 dark:bg-indigo-900/10 blur-[180px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 dark:opacity-30" />
      </div>

      <main className="pt-32 md:pt-48 pb-32 px-6">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Side: Inspiration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-6 py-2 bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-900/30 rounded-full text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase tracking-[0.4em]">
                <Sparkles className="w-4 h-4" /> Become a Partner
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-gray-900 dark:text-white leading-[0.85] tracking-tighter italic uppercase">
                 አብሮ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-rose-700">ለመሥራት።</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 font-medium italic leading-relaxed max-w-xl">
                ከእኛ ጋር በመሆን በወገኖቻችን ህይወት ላይ ተፅዕኖ ይፍጠሩ። የእርስዎ ፈቃደኝነት እና ትብብር ለብዙዎች ተስፋ ነው።
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-6 p-6 bg-gray-50 dark:bg-white/5 rounded-[30px] border border-transparent hover:border-rose-200 dark:hover:border-rose-900/30 transition-all group"
                >
                  <div className={`w-14 h-14 bg-white dark:bg-black rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform ${benefit.color}`}>
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-bold text-gray-800 dark:text-white italic uppercase tracking-tight">{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <div className="pt-12 border-t border-gray-100 dark:border-white/5">
              <p className="text-lg text-gray-400 italic">
                "መስጠት መቀበል ነው። በፍቅር ለወገኖቻችን የምናደርገው እያንዳንዱ ስራ ወደ እኛ በእጥፍ ይመለሳል።"
              </p>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative group">
              {/* Glass Frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-600 to-indigo-600 rounded-[60px] blur-[2px] opacity-20 group-hover:opacity-40 transition-opacity" />
              
              <div className="relative bg-white/80 dark:bg-black/80 backdrop-blur-3xl p-10 md:p-16 rounded-[60px] border border-white dark:border-white/10 shadow-2xl space-y-10">
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-black italic uppercase tracking-tight text-gray-900 dark:text-white">የምዝገባ ቅጽ</h2>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Register to Join Our Missions</p>
                </div>

                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form 
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit} 
                      className="space-y-6"
                    >
                      {/* Name */}
                      <div className="relative group/field">
                        <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/field:text-rose-500 transition-colors" />
                        <input 
                          required
                          type="text" 
                          placeholder="ሙሉ ስም..."
                          className="w-full bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl md:rounded-3xl py-6 pl-16 pr-8 text-base font-bold italic outline-none focus:border-rose-500 dark:focus:border-rose-500 transition-all text-gray-900 dark:text-white"
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        />
                      </div>

                      {/* Contact Info (Two Columns) */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="relative group/field">
                          <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/field:text-rose-500 transition-colors" />
                          <input 
                            required
                            type="email" 
                            placeholder="ኢሜል..."
                            className="w-full bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl md:rounded-3xl py-6 pl-16 pr-8 text-base font-bold italic outline-none focus:border-rose-500 dark:focus:border-rose-500 transition-all text-gray-900 dark:text-white"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                        <div className="relative group/field">
                          <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within/field:text-rose-500 transition-colors" />
                          <input 
                            required
                            type="tel" 
                            placeholder="ስልክ ቁጥር..."
                            className="w-full bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl md:rounded-3xl py-6 pl-16 pr-8 text-base font-bold italic outline-none focus:border-rose-500 dark:focus:border-rose-500 transition-all text-gray-900 dark:text-white"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                      </div>

                      {/* Service Type Selection */}
                      <div className="space-y-4">
                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest pl-4">የመስጫ ዘርፍዎን ይምረጡ</p>
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { id: 'volunteer', label: 'በጎ ፈቃደኝነት' },
                            { id: 'financial', label: 'የንዋይ ድጋፍ' },
                            { id: 'expert', label: 'የሙያ ድጋፍ' },
                            { id: 'other', label: 'ሌላ' }
                          ].map(type => (
                            <button
                              key={type.id}
                              type="button"
                              onClick={() => setFormData({...formData, serviceType: type.id})}
                              className={`p-4 rounded-2xl border text-sm font-bold transition-all ${
                                formData.serviceType === type.id 
                                ? 'bg-rose-600 text-white border-rose-600 shadow-lg' 
                                : 'bg-gray-50 dark:bg-white/5 border-gray-100 dark:border-white/10 text-gray-500'
                              }`}
                            >
                              {type.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Message */}
                      <div className="relative group/field">
                        <MessageSquare className="absolute left-6 top-8 w-5 h-5 text-gray-400 group-focus-within/field:text-rose-500 transition-colors" />
                        <textarea 
                          placeholder="ተጨማሪ ሃሳብ ካለዎት..."
                          className="w-full bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl md:rounded-3xl py-8 pl-16 pr-8 text-base font-bold italic outline-none focus:border-rose-500 dark:focus:border-rose-500 transition-all text-gray-900 dark:text-white h-40 resize-none"
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                        />
                      </div>

                      <button 
                        type="submit"
                        className="w-full group py-8 bg-rose-600 text-white rounded-[30px] font-black uppercase tracking-widest text-base hover:bg-black transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4"
                      >
                        ምዝገባውን ጨርስ <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform" />
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-20 space-y-8"
                    >
                       <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/40">
                          <CheckCircle2 className="w-12 h-12 text-white" />
                       </div>
                       <h3 className="text-4xl font-black italic uppercase text-gray-900 dark:text-white">ተሳክቷል!</h3>
                       <p className="text-xl text-gray-500 dark:text-gray-400 font-medium italic">
                          ምዝገባዎ በተሳካ ሁኔታ ተጠናቋል። በቅርቡ እናገኝዎታለን። <br /> ጌታ ይባርክዎ!
                       </p>
                       <div className="pt-10 flex flex-col items-center gap-4">
                          <div className="flex gap-2">
                             {[1, 2, 3].map(i => <div key={i} className="w-2 h-2 rounded-full bg-rose-600 animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />)}
                          </div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Redirecting you back...</p>
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div className="flex items-center justify-center gap-6 pt-6 border-t border-gray-100 dark:border-white/5">
                  <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <ShieldCheck className="w-4 h-4 text-green-500" /> Secure Data
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <Zap className="w-4 h-4 text-rose-500" /> Instant Review
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100;300;400;500;700;900&display=swap');
        body { font-family: 'Outfit', sans-serif; }
      ` }} />
    </div>
  )
}

export default CharityRegistrationPage

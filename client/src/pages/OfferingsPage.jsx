import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
   Heart,
   Zap,
   Globe,
   Users,
   Building,
   Star,
   Copy,
   Check,
   ShieldCheck,
   CreditCard,
   QrCode,
   ArrowRight,
   Sparkles,
   Leaf,
   ChevronRight,
   TrendingUp,
   Banknote,
   Upload,
   Image as ImageIcon,
   Send,
   X
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const OfferingsPage = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false)
   const [copied, setCopied] = useState(false)
   const [amount, setAmount] = useState('')
   const [selectedPurpose, setSelectedPurpose] = useState('አስራት እና መባ')

   // Form State
   const [screenshot, setScreenshot] = useState(null)
   const [previewUrl, setPreviewUrl] = useState(null)
   const [formAmount, setFormAmount] = useState('')
   const [isSubmitting, setIsSubmitting] = useState(false)
   const [isSubmitted, setIsSubmitted] = useState(false)

   const fileInputRef = useRef(null)

   const accounts = {
      'አስራት እና መባ': '10002zzzzzzzz',
      'የህንፃ ግንባታ': '10002zzzzzzzz',
      'የድሆች መርጃ': '10002zzzzzzzz',
      'የሚሲዮን ስራ': '10002zzzzzzzz'
   }

   const purposes = [
      { id: 'አስራት እና መባ', label: 'አስራት / መባ', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
      { id: 'የህንፃ ግንባታ', label: 'ህንፃ ግንባታ', icon: Building, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
      { id: 'የድሆች መርጃ', label: 'ድሆች መርጃ', icon: Users, color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-100' },
      { id: 'የሚሲዮን ስራ', label: 'ሚሲዮን ስራ', icon: Globe, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' }
   ]

   const handleCopy = () => {
      navigator.clipboard.writeText(accounts[selectedPurpose])
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
   }

   const handleFileChange = (e) => {
      const file = e.target.files[0]
      if (file) {
         setScreenshot(file)
         setPreviewUrl(URL.createObjectURL(file))
      }
   }

   const handleSubmit = (e) => {
      e.preventDefault()
      setIsSubmitting(true)
      // Mock submission
      setTimeout(() => {
         setIsSubmitting(false)
         setIsSubmitted(true)
         // Reset after success
         setTimeout(() => {
            setIsSubmitted(false)
            setScreenshot(null)
            setPreviewUrl(null)
            setFormAmount('')
         }, 5000)
      }, 2000)
   }


   const impactAreas = [
      {
         icon: Building,
         title: "የህንፃ ግንባታ",
         desc: "ቤተክርስቲያናችንን ለማስፋፋት፣ አዳዲስ አዳራሾችን ለመገንባት እና የሚመጣውን ትውልድ በሰፊው ለመቀበል ለምናደርገው ጥረት የሚሆን ስጦታ።",
         color: "bg-emerald-600/10 text-emerald-600"
      },
      {
         icon: Users,
         title: "ማህበራዊ አገልግሎት",
         desc: "በመካከላችን ያሉ የተቸገሩ ወገኖችን፣ አቅመ ደካሞችን፣ የተራቡትን ለመመገብ እና ማህበራዊ ሃላፊነታችንን በክርስቶስ ፍቅር ለመወጣት።",
         color: "bg-sky-600/10 text-sky-600"
      },
      {
         icon: Globe,
         title: "የሚሲዮን ስራ",
         desc: "የወንጌል ብርሃን ላልደረሰባቸው የገጠር አካባቢዎች እና የተለያዩ ሃገራት ወንጌልን ለማድረስ እና አብያተ ክርስቲያናትን በስፋት ለመትከል።",
         color: "bg-rose-600/10 text-rose-600"
      }
   ]

   return (
      <div className="min-h-screen bg-[#FCFCFD] dark:bg-[#080808] selection:bg-amber-200 selection:text-amber-900 transition-colors duration-1000 overflow-x-hidden">
         <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

         {/* Celestial Background System - Light & Airy */}
         <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-[1000px] bg-gradient-to-b from-amber-50/50 dark:from-amber-900/5 via-white dark:via-[#080808] to-transparent" />
            <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-sky-100/30 dark:bg-sky-900/5 blur-[200px] rounded-full" />
            <div className="absolute bottom-[-10%] left-[-20%] w-[800px] h-[800px] bg-rose-50/40 dark:bg-rose-900/5 blur-[180px] rounded-full" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] dark:opacity-10 mix-blend-overlay" />
         </div>

         <main className="pt-32 md:pt-48 pb-40">
            <div className="max-w-[1400px] mx-auto px-6">

               {/* Hero Section */}
               <section className="mb-32 md:mb-56 text-center">
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 1 }}
                     className="space-y-8"
                  >
                     <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/50 dark:bg-white/5 backdrop-blur-xl rounded-full border border-gray-100 dark:border-white/5 shadow-sm">
                        <Leaf className="w-4 h-4 text-emerald-500" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">Pure Giving & Stewardship</span>
                     </div>

                     <h1 className="text-6xl md:text-[110px] font-light text-gray-900 dark:text-white tracking-tight leading-[0.9]">
                        መልካም <span className="italic font-serif text-amber-600 dark:text-amber-500">መስጠት።</span>
                     </h1>

                     <div className="max-w-2xl mx-auto">
                        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed opacity-80">
                           እግዚአብሔር በደስታ የሚሰጠውን ይወዳል (፪ኛ ቆሮ. ፱፥፯)። የእርስዎ ስጦታ ለወንጌል መስፋፋት እና ለወገኖቻችን መርጃ ትልቅ አቅም ነው።
                        </p>
                     </div>

                     <div className="flex justify-center gap-4 pt-4">
                        <div className="w-12 h-[1px] bg-gray-200 dark:bg-white/10 my-auto" />
                        <Heart className="w-5 h-5 text-rose-500 fill-rose-500/10" />
                        <div className="w-12 h-[1px] bg-gray-200 dark:bg-white/10 my-auto" />
                     </div>
                  </motion.div>
               </section>

               <div className="max-w-xl mx-auto space-y-8">

                  {/* Account Details Card */}
                  <motion.div
                     key={selectedPurpose}
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="w-full"
                  >
                     <div className="bg-white dark:bg-zinc-900 rounded-[50px] p-10 md:p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] dark:shadow-none border border-gray-50 dark:border-white/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-amber-100/30 dark:bg-amber-900/10 blur-3xl rounded-full" />

                        <div className="relative z-10 flex flex-col gap-10">
                           <div className="flex justify-between items-center">
                              <div className="space-y-1">
                                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">የባንክ መረጃ</p>
                                 <h3 className="text-2xl font-bold italic text-gray-900 dark:text-white tracking-tight">{selectedPurpose}</h3>
                              </div>
                              <div className="w-12 h-12 bg-amber-50 dark:bg-white/5 rounded-2xl flex items-center justify-center">
                                 <Banknote className="w-6 h-6 text-amber-600" />
                              </div>
                           </div>

                           <div className="space-y-6 pt-6 border-t border-gray-50 dark:border-white/5">
                              <div className="flex items-center gap-3">
                                 <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                 <span className="text-sm font-bold text-gray-500 dark:text-gray-400">ኢትዮጵያ ንግድ ባንክ (CBE)</span>
                              </div>

                              <div className="flex flex-col gap-4">
                                 <div className="text-4xl md:text-[44px] font-bold tracking-tight text-gray-900 dark:text-white italic">
                                    {accounts[selectedPurpose]}
                                 </div>
                                 <button
                                    onClick={handleCopy}
                                    className={`relative w-full py-6 rounded-[30px] flex items-center justify-center gap-4 font-black italic uppercase tracking-[0.3em] text-[10px] md:text-xs transition-all duration-500 overflow-hidden group shadow-2xl ${copied 
                                       ? 'bg-emerald-500 text-white border-transparent' 
                                       : 'bg-white dark:bg-zinc-800 text-amber-600 dark:text-amber-500 border border-amber-100 dark:border-amber-500/20 hover:bg-amber-50 dark:hover:bg-amber-500/10'
                                       }`}
                                 >
                                    <div className="relative z-10 flex items-center gap-3">
                                       {copied ? (
                                          <motion.div 
                                             initial={{ scale: 0 }}
                                             animate={{ scale: 1 }}
                                             className="flex items-center gap-2"
                                          >
                                             <Check className="w-5 h-5" />
                                             <span>ተቀድቷል (Copied)</span>
                                          </motion.div>
                                       ) : (
                                          <>
                                             <Copy className="w-5 h-5 transition-transform group-hover:rotate-12" />
                                             <span>አካውንቱን ቅዳ</span>
                                          </>
                                       )}
                                    </div>
                                    
                                    {/* Ambient Glow */}
                                    {!copied && (
                                       <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/5 to-amber-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                                    )}
                                 </button>
                              </div>

                              <p className="text-center text-xs font-bold text-gray-400 py-3 bg-gray-50/50 dark:bg-white/5 rounded-2xl border border-transparent">
                                 Account Name: <span className="text-gray-900 dark:text-white">በመስቀሉ ስራ የተዋጀን ቤ/ክ</span>
                              </p>
                           </div>
                        </div>
                     </div>
                  </motion.div>

                  {/* Screenshot Submission Form */}
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.2 }}
                     className="w-full"
                  >
                     <div className="bg-white dark:bg-zinc-900 rounded-[50px] p-10 md:p-12 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.03)] dark:shadow-none border border-gray-50 dark:border-white/5 relative overflow-hidden">
                        <div className="relative z-10 space-y-8">
                           <div className="space-y-2">
                              <h4 className="text-xl font-bold italic text-gray-900 dark:text-white flex items-center gap-3">
                                 የስጦታ ማረጋገጫ ይላኩ <Sparkles className="w-5 h-5 text-amber-500" />
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                                 ከከፈሉ በኋላ ደረሰኙን ፎቶ አንስተው እዚህ በመላክ አገልግሎቱን ያግዙ።
                              </p>
                           </div>

                           <form onSubmit={handleSubmit} className="space-y-6">
                              {/* Purpose Combobox (Select) */}
                              <div className="space-y-2">
                                 <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest px-1">የስጦታው ዓይነት</label>
                                 <div className="relative">
                                    <select
                                       value={selectedPurpose}
                                       onChange={(e) => setSelectedPurpose(e.target.value)}
                                       className="w-full bg-gray-50 dark:bg-white/5 border border-transparent rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:border-amber-200 dark:focus:border-amber-500/20 appearance-none cursor-pointer text-gray-900 dark:text-white"
                                    >
                                       {purposes.map(p => (
                                          <option key={p.id} value={p.id} className="dark:bg-zinc-900">{p.label}</option>
                                       ))}
                                    </select>
                                    <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" />
                                 </div>
                              </div>

                              {/* Amount Input */}
                              <div className="space-y-2">
                                 <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest px-1">የገንዘብ መጠን (አማራጭ)</label>
                                 <input
                                    type="number"
                                    placeholder="0.00 ETB"
                                    value={formAmount}
                                    onChange={(e) => setFormAmount(e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-white/5 border border-transparent rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:border-amber-200 dark:focus:border-amber-500/20 text-gray-900 dark:text-white"
                                 />
                              </div>

                              {/* Screenshot Upload */}
                              <div className="space-y-2">
                                 <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest px-1">የደረሰኙ ፎቶ (Screenshot)</label>
                                 <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    accept="image/*"
                                    className="hidden"
                                 />
                                 <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className={`relative w-full aspect-video rounded-[40px] border-2 border-dashed flex flex-col items-center justify-center gap-6 cursor-pointer transition-all duration-700 overflow-hidden group ${previewUrl
                                       ? 'border-emerald-400/50 bg-emerald-50/30 dark:bg-emerald-500/5'
                                       : 'border-gray-200 dark:border-white/10 hover:border-amber-500/50 bg-gray-50/30 dark:bg-white/5 hover:bg-amber-50/50 dark:hover:bg-amber-500/5 shadow-inner'
                                       }`}
                                 >
                                    {previewUrl ? (
                                       <div className="relative w-full h-full p-4 flex items-center justify-center">
                                          <img src={previewUrl} alt="Preview" className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" />
                                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl flex items-center justify-center">
                                             <p className="text-white text-xs font-black uppercase tracking-widest italic drop-shadow-lg">ምስሉን ይቀይሩ (Change Image)</p>
                                          </div>
                                          <button
                                             onClick={(e) => {
                                                e.stopPropagation()
                                                setScreenshot(null)
                                                setPreviewUrl(null)
                                             }}
                                             className="absolute top-6 right-6 w-10 h-10 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-white/10 rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-xl z-30"
                                          >
                                             <X className="w-5 h-5" />
                                          </button>
                                       </div>
                                    ) : (
                                       <>
                                          <div className="relative">
                                             <div className="absolute inset-0 bg-amber-500/20 blur-2xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-700" />
                                             <div className="relative w-16 h-16 bg-white dark:bg-zinc-800 rounded-[22px] flex items-center justify-center shadow-2xl border border-gray-100 dark:border-white/10 group-hover:-translate-y-2 transition-transform duration-500">
                                                <Upload className="w-7 h-7 text-amber-600" />
                                             </div>
                                          </div>
                                          <div className="text-center space-y-2 relative z-10">
                                             <p className="text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-[0.3em]">የደረሰኙን ፎቶ ያስገቡ</p>
                                             <p className="text-[8px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest opacity-60">Upload Transaction Receipt</p>
                                          </div>
                                          
                                          {/* Animated Dash Border Ring */}
                                          <div className="absolute inset-4 border border-amber-500/0 group-hover:border-amber-500/20 rounded-[30px] transition-all duration-700 pointer-events-none scale-95 group-hover:scale-100" />
                                       </>
                                    )}
                                 </div>
                              </div>

                              {/* Submit Button */}
                              <button
                                 type="submit"
                                 disabled={isSubmitting || isSubmitted}
                                 className={`relative w-full py-6 md:py-8 overflow-hidden rounded-[30px] font-black italic uppercase text-[10px] md:text-xs tracking-[0.4em] transition-all duration-500 group ${isSubmitted
                                    ? 'bg-emerald-500 text-white cursor-default'
                                    : isSubmitting
                                       ? 'bg-amber-100 dark:bg-amber-900/20 text-amber-400 cursor-wait'
                                       : 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black hover:scale-[1.02] active:scale-[0.98] shadow-2xl shadow-zinc-900/20 dark:shadow-white/10'
                                    }`}
                              >
                                 <div className="relative z-20 flex items-center justify-center gap-4">
                                    {isSubmitted ? (
                                       <motion.div
                                          initial={{ scale: 0 }}
                                          animate={{ scale: 1 }}
                                          className="flex items-center gap-3"
                                       >
                                          <Check className="w-5 h-5 md:w-6 md:h-6" />
                                          <span className="text-white">ተልኳል (Saved)</span>
                                       </motion.div>
                                    ) : isSubmitting ? (
                                       <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-amber-400 border-t-transparent animate-spin rounded-full" />
                                    ) : (
                                       <>
                                          <Send className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                          <span>ማረጋገጫውን ላክ</span>
                                       </>
                                    )}
                                 </div>

                                 {/* Majesty Magic Effects */}
                                 <AnimatePresence>
                                    {!isSubmitting && !isSubmitted && (
                                       <>
                                          {/* Animated Gradient Glow */}
                                          <motion.div
                                             initial={{ opacity: 0 }}
                                             whileHover={{ opacity: 1 }}
                                             className="absolute inset-0 bg-gradient-to-r from-amber-600/20 via-sky-600/20 to-rose-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                                          />
                                          {/* Spotlight Effect */}
                                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                                             <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                                             <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                                          </div>
                                       </>
                                    )}
                                 </AnimatePresence>

                                 {/* Background Pulse */}
                                 {isSubmitting && (
                                    <div className="absolute inset-0 bg-amber-500/10 animate-pulse" />
                                 )}
                              </button>
                           </form>
                        </div>
                     </div>
                  </motion.div>

               </div>

               {/* Impact Grid - Moved to bottom */}
               <section className="mt-32 space-y-16">
                  <div className="text-center space-y-4">
                     <h2 className="text-3xl font-light text-gray-900 dark:text-white tracking-tight italic">በረከትዎ <span className="font-bold text-amber-600">የሚደርስበት</span></h2>
                     <p className="text-gray-500 dark:text-gray-400 font-medium max-w-xl mx-auto">በሚያደርጉት ድጋፍ የሚከናወኑ ዋና ዋና መንፈሳዊ እና ማህበራዊ አገልግሎቶች።</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     {impactAreas.map((area, i) => (
                        <motion.div
                           key={i}
                           initial={{ opacity: 0, y: 20 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ delay: i * 0.1 }}
                           className="p-10 bg-white/40 dark:bg-white/5 rounded-[50px] border border-gray-50 dark:border-white/5 shadow-sm group hover:bg-white dark:hover:bg-white/10 transition-all duration-500"
                        >
                           <div className={`w-14 h-14 ${area.color} rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform shadow-lg shadow-current/10`}>
                              <area.icon className="w-7 h-7" />
                           </div>
                           <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4 italic">{area.title}</h4>
                           <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">{area.desc}</p>
                        </motion.div>
                     ))}
                  </div>
               </section>
               <section className="mt-40 text-center pb-20">
                  <div className="max-w-2xl mx-auto space-y-8">
                     <div className="w-16 h-[1px] bg-amber-200 mx-auto" />
                     <p className="text-2xl md:text-3xl font-light text-gray-400 dark:text-gray-600 italic leading-relaxed">
                        "ስለ ስጦታው <span className="text-amber-500 font-bold">እግዚአብሔር ይባርክዎ</span>"
                     </p>
                  </div>
               </section>

            </div>
         </main>

         <Footer />
      </div>
   )
}

export default OfferingsPage

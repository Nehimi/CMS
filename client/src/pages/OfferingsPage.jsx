import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  HeartHandshake, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  Zap,
  Globe,
  Users,
  Building,
  Heart,
  Sparkles,
  Copy,
  Check,
  CheckCircle2
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const OfferingsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [copied, setCopied] = useState(false)
  const [amount, setAmount] = useState('')
  const [selectedPurpose, setSelectedPurpose] = useState('አስራት እና መባ')

  // Different accounts for different purposes (Mockup)
  const accounts = {
    'አስራት እና መባ': '1000249255125',
    'የህንፃ ግንባታ': '1000249255200',
    'የድሆች መርጃ': '1000249255301',
    'የሚሲዮን ስራ': '1000249255405'
  }

  const purposes = [
    { id: 'አስራት እና መባ', label: 'አስራት / መባ', icon: Zap, color: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-400' },
    { id: 'የህንፃ ግንባታ', label: 'ህንፃ ግንባታ', icon: Building, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400' },
    { id: 'የድሆች መርጃ', label: 'ድሆች መርጃ', icon: Users, color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400' },
    { id: 'የሚሲዮን ስራ', label: 'ሚሲዮን ስራ', icon: Globe, color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400' }
  ]

  const handleCopy = () => {
    navigator.clipboard.writeText(accounts[selectedPurpose])
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const impactAreas = [
    {
      icon: Building,
      title: "የህንፃ ግንባታ አላማ",
      desc: "ቤተክርስቲያናችንን ለማስፋፋት፣ አዳዲስ አዳራሾችን ለመገንባት እና የሚመጣውን ትውልድ በሰፊው ለመቀበል ለምናደርገው ጥረት உమ్మን የሚሆን ስጦታ።",
      color: "bg-indigo-600"
    },
    {
      icon: Users,
      title: "የማህበራዊ አገልግሎት በረከት",
      desc: "በመካከላችን ያሉ የተቸገሩ ወገኖችን፣ አቅመ ደካሞችን፣ የተራቡትን ለመመገብ እና ማህበራዊ ሃላፊነታችንን በክርስቶስ ፍቅር ለመወጣት።",
      color: "bg-purple-600"
    },
    {
      icon: Globe,
      title: "አለምአቀፍ የሚሲዮን ስራ",
      desc: "የወንጌል ብርሃን ላልደረሰባቸው የገጠር አካባቢዎች እና የተለያዩ ሃገራት ወንጌልን ለማድረስ እና አብያተ ክርስቲያናትን በስፋት ለመትከል።",
      color: "bg-orange-600"
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-indigo-600 dark:selection:bg-indigo-900 selection:text-white relative overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Ultra Cinematic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-colors">
         <div className="absolute top-[-10%] right-[-10%] w-[1400px] h-[1400px] bg-indigo-50/50 dark:bg-indigo-900/10 blur-[250px] rounded-full transition-colors" />
         <div className="absolute bottom-[-10%] left-[-10%] w-[1200px] h-[1200px] bg-purple-50/50 dark:bg-purple-900/10 blur-[250px] rounded-full transition-colors" />
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 dark:opacity-20 pointer-events-none transition-opacity" />
      </div>

      <main className="pt-48 pb-32">
        <div className="max-w-[1440px] mx-auto px-6">
          
          {/* Ultra Header */}
          <div className="mb-48 relative border-b border-gray-100 dark:border-white/5 pb-24 text-center md:text-left transition-colors">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-6xl mx-auto md:mx-0"
            >
              <div className="inline-flex md:flex items-center justify-center md:justify-start gap-4 mb-10 mx-auto md:mx-0">
                <div className="w-12 h-[2px] bg-indigo-600 dark:bg-indigo-400 hidden md:block" />
                <span className="text-xs font-black uppercase tracking-[0.5em] text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
                   <Heart className="w-4 h-4 fill-current" /> Faithful Stewardship
                </span>
              </div>
              <h1 className="text-7xl md:text-[160px] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.8] uppercase italic transition-colors">
                አስራት እና <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 dark:from-gray-600 to-gray-500 dark:to-gray-700 drop-shadow-2xl">ስጦታ።</span>
              </h1>
              <p className="text-2xl md:text-3xl text-gray-400 dark:text-gray-500 font-medium max-w-4xl leading-relaxed italic mt-12 mx-auto md:mx-0 transition-colors">
                 እያንዳንዱ ስጦታዎ ዓላማ አለው። ከታች ካሉት አማራጮች ውስጥ የተሳትፎ ዘርፍዎን በመምረጥ ለቤተክርስቲያናችን አገልግሎት ስኬት እና ለወንጌል መስፋፋት በጸጋዎ ይርዱ።
              </p>
            </motion.div>
          </div>

          {/* Ultra Offering Interface with Detailed Selection */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-stretch mb-64">
             
             {/* Descriptive Selection Panel (Left) */}
             <div className="space-y-12">
                <div>
                   <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.4em] mb-8 transition-colors">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> የድጋፍ አላማዎን ይምረጡ
                   </div>
                   <h2 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter leading-[1.1] italic uppercase transition-colors">
                      ስጦታዎ ለምን አገልግሎት <br/> <span className="text-indigo-600 dark:text-indigo-400 font-black">እንዲውል ይፈልጋሉ?</span>
                   </h2>
                   <p className="text-xl text-gray-500 dark:text-gray-400 mt-6 leading-relaxed italic transition-colors">
                      ለመሳተፍ የወሰኑበትን የአገልግሎት ዘርፍ ከታች ይምረጡ። የመረጡት ዘርፍ መሰረት በማድረግ የተለየ የባንክ አካውንት ይቀርብልዎታል።
                   </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   {purposes.map((purpose) => (
                     <div 
                        key={purpose.id}
                        onClick={() => setSelectedPurpose(purpose.id)}
                        className={`cursor-pointer p-8 rounded-[40px] border-2 transition-all duration-300 relative overflow-hidden group ${
                           selectedPurpose === purpose.id 
                               ? `bg-white dark:bg-white/5 shadow-[0_30px_60px_-15px_rgba(79,70,229,0.3)] dark:shadow-none ${purpose.border}` 
                               : 'bg-gray-50 dark:bg-white/5 border-transparent hover:border-gray-200 dark:hover:border-white/10 hover:bg-white dark:hover:bg-white/10 hover:shadow-xl'
                        }`}
                     >
                        <div className={`w-16 h-16 rounded-3xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                           selectedPurpose === purpose.id ? purpose.bg : 'bg-gray-100 dark:bg-white/10'
                        }`}>
                           <purpose.icon className={`w-8 h-8 ${selectedPurpose === purpose.id ? purpose.color : 'text-gray-400 dark:text-gray-600'}`} />
                        </div>
                        <h4 className={`text-2xl font-black italic uppercase transition-colors ${selectedPurpose === purpose.id ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-500'}`}>
                           {purpose.label}
                        </h4>
                        
                        {/* Selected Indicator */}
                        <AnimatePresence>
                           {selectedPurpose === purpose.id && (
                              <motion.div 
                                 initial={{ scale: 0, opacity: 0 }}
                                 animate={{ scale: 1, opacity: 1 }}
                                 exit={{ scale: 0, opacity: 0 }}
                                 className="absolute top-8 right-8"
                              >
                                 <CheckCircle2 className={`w-8 h-8 ${purpose.color} fill-current/20`} />
                              </motion.div>
                           )}
                        </AnimatePresence>
                     </div>
                   ))}
                </div>
             </div>

             {/* The Transfer Card - Ultra Pro (Right) */}
             <motion.div 
                key={selectedPurpose} // Causes slight re-animation when purpose changes
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="perspective-2000 flex"
             >
                <div className="bg-gray-900 dark:bg-black w-full rounded-[80px] p-12 md:p-20 text-white shadow-[0_80px_150px_-50px_rgba(0,0,0,0.5)] dark:shadow-none relative overflow-hidden border-4 border-white/5 flex flex-col justify-between transition-colors">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none" />
                   <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/20 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                   
                   <div className="relative z-10 flex flex-col h-full space-y-16">
                      
                      {/* Top Header inside Card */}
                      <div className="flex justify-between items-start">
                         <div className="flex items-center gap-6 border-b border-white/10 pb-8 w-full">
                            <div className="w-24 h-24 bg-white/5 backdrop-blur-3xl rounded-[35px] flex items-center justify-center border border-white/10 shrink-0">
                               {purposes.find(p => p.id === selectedPurpose)?.icon && React.createElement(purposes.find(p => p.id === selectedPurpose).icon, { className: "w-12 h-12 text-indigo-400" })}
                            </div>
                            <div>
                               <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em] mb-2 leading-none">የተመረጠ ዘርፍ</p>
                               <p className="text-3xl font-black italic uppercase leading-none text-white">{selectedPurpose}</p>
                            </div>
                         </div>
                      </div>

                      {/* Middle Interaction Area */}
                      <div className="flex-grow space-y-10">
                         <div className="bg-white/5 backdrop-blur-3xl rounded-[40px] p-10 border border-white/5 hover:bg-white/10 transition-colors">
                            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.6em] mb-6">የስጦታ መጠን ያስገቡ (አማራጭ)</p>
                            <div className="flex items-center gap-6 border-b border-white/10 pb-4 focus-within:border-indigo-500 transition-colors">
                               <span className="text-4xl md:text-6xl font-black text-indigo-400 italic">ETB</span>
                               <input 
                                  type="number" 
                                  value={amount}
                                  onChange={(e) => setAmount(e.target.value)}
                                  placeholder="0.00" 
                                  className="bg-transparent border-none outline-none w-full text-5xl md:text-7xl font-black placeholder-white/5 italic text-white"
                               />
                            </div>
                         </div>

                         {/* Account Info Box */}
                         <div className="space-y-4">
                            <div className="flex flex-col gap-4 p-8 md:p-10 bg-white/5 backdrop-blur-3xl rounded-[40px] border border-white/10 hover:border-indigo-500/50 transition-all relative group/acc">
                               <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.5em] leading-none mb-2">ኢትዮጵያ ንግድ ባንክ (CBE)</p>
                               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
                                  <span className="text-3xl md:text-5xl font-black tracking-[0.1em] text-white italic">
                                     {accounts[selectedPurpose]}
                                  </span>
                                  <button 
                                     onClick={handleCopy}
                                     className={`px-10 py-5 rounded-[25px] font-black uppercase tracking-widest transition-all shadow-2xl flex items-center justify-center gap-3 shrink-0 ${
                                        copied ? 'bg-green-600 text-white' : 'bg-white text-black hover:bg-indigo-600 hover:text-white'
                                     }`}
                                  >
                                     {copied ? <><Check className="w-5 h-5" /> Copied</> : <><Copy className="w-5 h-5" /> Copy</>}
                                  </button>
                               </div>
                               <div className="absolute top-0 left-0 w-full h-full bg-indigo-600/5 opacity-0 group-hover/acc:opacity-100 transition-opacity rounded-[40px] pointer-events-none" />
                            </div>
                            
                            <div className="flex flex-col gap-2 p-8 bg-white/5 backdrop-blur-3xl rounded-[30px] border border-white/10 mt-6">
                               <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.5em] leading-none">የአካውንት ስም (Account Name)</p>
                               <p className="text-2xl font-black text-white italic uppercase tracking-wider">በመስቀሉ ስራ የተዋጀን ቤ/ክ</p>
                            </div>
                         </div>
                      </div>

                      {/* Bottom Footer Info */}
                      <div className="flex flex-col items-center gap-6 pt-10 border-t border-white/5">
                         <div className="flex items-center gap-4 text-xs font-black text-gray-400 tracking-[0.5em] uppercase italic bg-black/40 px-6 py-3 rounded-full">
                            <ShieldCheck className="w-5 h-5 text-indigo-500" /> Secure Direct Transfer
                         </div>
                      </div>
                   </div>
                </div>
             </motion.div>
          </div>

          {/* Mission Impact Descriptions Grid */}
          <div className="mb-48">
             <div className="mb-24 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="md:w-1/2">
                   <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white italic uppercase mb-8 leading-none transition-colors">
                      ስጦታዎ የሚያመጣው <br/> <span className="text-indigo-600 dark:text-indigo-400">ለውጥ።</span>
                   </h2>
                </div>
                <div className="md:w-1/2">
                   <p className="text-2xl text-gray-500 dark:text-gray-400 font-medium italic border-l-4 border-indigo-600 dark:border-indigo-400 pl-8 py-2 transition-colors">
                      የቤተክርስቲያናችን አገልግሎት በዋናነት የሚያተኩርባቸው ሶስት ታላላቅ ማህበራዊ እና መንፈሳዊ ዘርፎች። እያንዳንዱ ሳንቲም ለዓላማ ይውላል።
                   </p>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {impactAreas.map((area, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 40 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.15 }}
                     className="p-12 bg-gray-50 dark:bg-white/5 rounded-[60px] hover:bg-white dark:hover:bg-white/10 hover:shadow-[0_40px_80px_-20px_rgba(79,70,229,0.15)] dark:hover:shadow-none transition-all duration-500 group border border-transparent hover:border-gray-100 dark:hover:border-white/10"
                   >
                      <div className={`w-24 h-24 ${area.color} rounded-[35px] flex items-center justify-center mb-10 shadow-2xl group-hover:-translate-y-4 transition-transform duration-500`}>
                         <area.icon className="w-12 h-12 text-white" />
                      </div>
                      <h4 className="text-3xl font-black text-gray-900 dark:text-white mb-6 italic uppercase transition-colors">{area.title}</h4>
                      <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed italic text-xl transition-colors">{area.desc}</p>
                   </motion.div>
                ))}
             </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default OfferingsPage

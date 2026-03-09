import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HeartHandshake, Star, ArrowRight, Zap, Copy, Check } from 'lucide-react'

const Offerings = () => {
  const [copied, setCopied] = useState(false)
  const [amount, setAmount] = useState('')

  const handleCopy = () => {
    navigator.clipboard.writeText('1000249255125')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="py-48 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-300" id="መባ-እና-ስጦታ">
      {/* Ultra Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[1200px] h-[1200px] bg-indigo-50/50 dark:bg-indigo-900/10 blur-[200px] rounded-full pointer-events-none transition-colors" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[1000px] h-[1000px] bg-purple-50/50 dark:bg-purple-900/10 blur-[150px] rounded-full pointer-events-none transition-colors" />
      
      <div className="max-w-[1440px] mx-auto px-6 relative z-10 transition-colors">
        <div className="bg-white dark:bg-white/5 rounded-[120px] p-12 md:p-32 shadow-[0_120px_200px_-50px_rgba(79,70,229,0.15)] dark:shadow-none border border-gray-100 dark:border-white/5 flex flex-col xl:flex-row gap-32 items-center overflow-hidden relative transition-colors">
           
           {/* Section Left Text */}
           <div className="xl:w-1/2 space-y-16">
              <div className="flex items-center gap-4 mb-10 transition-colors">
                <div className="w-12 h-[2px] bg-indigo-600 dark:bg-indigo-400" />
                <span className="text-[12px] font-black uppercase tracking-[0.5em] text-indigo-600 dark:text-indigo-400">Faithful Giving</span>
              </div>
              
              <h2 className="text-7xl md:text-[140px] font-black text-gray-900 dark:text-white leading-[0.75] tracking-tighter uppercase italic transition-colors">
                 አስራት እና <br/> <span className="text-gray-300 dark:text-gray-700">ስጦታ።</span>
              </h2>
              
              <p className="text-3xl text-gray-400 dark:text-gray-500 font-medium leading-relaxed italic max-w-2xl transition-colors">
                 "በደስታ የሚሰጠውን እግዚአብሔር ይወዳል" (2ኛ ቆሮ 9፡7)። አገልግሎታችንን ለመደገፍ እና የእግዚአብሔርን ስራ ለማስፋፋት አሁኑኑ ተሳታፊ ይሁኑ።
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8 transition-colors">
                {['አስራት እና መባ', 'ለህንፃ ስራ', 'ለድሆች መርጃ', 'ለሚሲዮን ስራ'].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 text-xl font-black text-gray-800 dark:text-white italic uppercase transition-colors">
                     <div className="w-16 h-16 rounded-3xl bg-indigo-50 dark:bg-white/5 flex items-center justify-center text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-white/5 shadow-xl dark:shadow-none">
                        <Zap className="w-8 h-8 fill-current" />
                     </div>
                     {item}
                  </div>
                ))}
              </div>
           </div>
           
           {/* Section Right Action Card */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="xl:w-1/2 w-full perspective-2000"
           >
              <div className="bg-gray-900 dark:bg-black p-16 md:p-24 rounded-[100px] text-white shadow-[0_100px_150px_-30px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:rotate-[-2deg] transition-all duration-1000 border border-white/10 transition-colors">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none transition-colors" />
                 <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/30 dark:bg-indigo-900/20 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                 
                 <div className="relative z-10 space-y-16">
                    <div className="flex justify-between items-center transition-colors">
                       <div className="flex items-center gap-6">
                          <div className="w-20 h-20 bg-white/5 backdrop-blur-3xl rounded-[35px] flex items-center justify-center border border-white/10 shadow-3xl transition-colors">
                             <HeartHandshake className="w-10 h-10 text-white fill-current" />
                          </div>
                          <div className="hidden sm:block">
                             <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.6em] mb-2 leading-none transition-colors">Support</p>
                             <p className="text-2xl font-black italic uppercase leading-none text-white drop-shadow-lg transition-colors">የበረከት ተሳትፎ</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <Star className="w-10 h-10 text-yellow-500 fill-yellow-500 ml-auto mb-4 drop-shadow-2xl transition-colors" />
                          <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.4em] italic drop-shadow-md transition-colors">Verified</p>
                       </div>
                    </div>
                    
                    <div className="space-y-12">
                       <div className="bg-white/5 backdrop-blur-3xl rounded-[40px] p-12 border border-white/5 hover:bg-white/10 transition-colors">
                          <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.6em] mb-6 transition-colors">የስጦታ መጠን ያስገቡ</p>
                          <div className="flex items-center gap-8">
                             <span className="text-6xl font-black text-indigo-400 dark:text-indigo-400 italic transition-colors">ብር</span>
                             <input 
                                type="text" 
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="bg-transparent border-none outline-none w-full text-7xl font-black text-white placeholder-white/10 italic transition-colors" 
                                placeholder="0.00" 
                             />
                          </div>
                       </div>
                       
                       <button className="w-full py-12 bg-white dark:bg-indigo-600 text-gray-900 dark:text-white font-black rounded-[50px] text-3xl hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-all shadow-3xl active:scale-95 group flex items-center justify-center gap-6 italic uppercase transition-all">
                          አሁን ይስጡ <ArrowRight className="w-10 h-10 group-hover:translate-x-4 transition-transform duration-500" />
                       </button>
  
                       <div className="relative pt-12 transition-colors">
                          <div className="absolute inset-0 top-12 flex items-center pointer-events-none">
                             <div className="w-full border-t border-white/10" />
                          </div>
                          <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.6em] leading-none">
                             <span className="bg-gray-900 dark:bg-black px-8 text-gray-500 italic transition-colors">Direct Bank Transfer</span>
                          </div>
                       </div>
  
                       <div className="flex flex-col gap-4 p-10 bg-white/5 backdrop-blur-3xl rounded-[40px] border border-white/10 hover:border-indigo-500/50 transition-all cursor-pointer group/acc overflow-hidden relative" onClick={handleCopy}>
                          <div className="absolute top-0 left-0 w-full h-full bg-indigo-600/10 opacity-0 group-hover/acc:opacity-100 transition-opacity" />
                          <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.5em] leading-none mb-2 z-10 transition-colors">CBE Account</p>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-10 z-10">
                             <span className="text-3xl md:text-5xl font-black tracking-widest text-white italic transition-colors">1000249255125</span>
                             <button 
                               className={`px-12 py-6 text-[10px] font-black uppercase tracking-[0.4em] rounded-[30px] transition-all shadow-2xl flex items-center justify-center gap-4 ${copied ? 'bg-green-500 text-white' : 'bg-white text-gray-900 group-hover/acc:bg-indigo-600 group-hover/acc:text-white'}`}
                             >
                               {copied ? <><Check className="w-5 h-5" /> Copied</> : <><Copy className="w-5 h-5" /> Copy</>}
                             </button>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </motion.div>
        </div>
      </div>
    </section>
  )
}


export default Offerings

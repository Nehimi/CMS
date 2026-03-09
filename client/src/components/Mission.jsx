import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Star, Zap, Heart } from 'lucide-react'

const Mission = () => (
  <section className="py-48 bg-[#fafafa] relative overflow-hidden">
    {/* Ultra Background Orbs */}
    <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-indigo-50/40 blur-[150px] rounded-full -translate-x-1/2 -translate-y-1/2" />
    <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-50/40 blur-[130px] rounded-full translate-x-1/2 translate-y-1/2" />

    <div className="max-w-[1440px] mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-40 items-center">
         <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-[1px] bg-indigo-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600">Our Core Mission</span>
              </div>
              <h2 className="text-7xl md:text-[120px] font-black text-gray-900 leading-[0.8] tracking-tighter mb-16 uppercase italic">
                ተልዕኮአችን <br/> <span className="text-gray-300">ትውልድን</span> <br/> መድረስ።
              </h2>
              <div className="space-y-12 max-w-xl">
                <p className="text-2xl text-gray-400 font-medium leading-relaxed italic">
                  እግዚአብሔር በሰጠን ፀጋ እና በዘመናዊ የቴክኖሎጂ አቅም በመጠቀም፣ እያንዳንዱ ድንበር ላይ ወንጌልን ለማድረስ ቆርጠን ተነስተናል።
                </p>
                <div className="flex items-center gap-8 bg-white p-6 rounded-[40px] shadow-2xl border border-gray-100 inline-flex group">
                   <div className="w-20 h-20 rounded-full border-4 border-indigo-600 p-1 group-hover:scale-110 transition-transform duration-500">
                      <img src="/assets/hero.png" className="w-full h-full object-cover rounded-full" alt="Leader" />
                   </div>
                   <div>
                      <p className="text-2xl font-black text-gray-900 leading-none italic uppercase">ፓስተር ዳዊት ሰለሞን</p>
                      <p className="text-[10px] text-indigo-600 font-black uppercase tracking-widest mt-3 tracking-[0.3em]">የቤተክርስቲያን መሪ</p>
                   </div>
                </div>
              </div>
            </motion.div>
         </div>
         
         <div className="relative group perspective-1000">
            <div className="absolute inset-0 bg-indigo-600/5 blur-[120px] rounded-full group-hover:bg-indigo-600/10 transition-all duration-1000" />
            <div className="grid grid-cols-2 gap-8 items-start relative z-10">
               <motion.div 
                 initial={{ opacity: 0, y: 100 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="space-y-8"
               >
                  <div className="aspect-[3/4] rounded-[80px] overflow-hidden border-[16px] border-white shadow-3xl group-hover:rotate-[-2deg] transition-all duration-700">
                     <img src="/assets/modern_hero.png" className="w-full h-full object-cover" alt="Community 1" />
                  </div>
                  <div className="aspect-square rounded-[80px] overflow-hidden border-[16px] border-white shadow-3xl bg-gray-900 flex flex-col items-center justify-center p-10 text-white group-hover:scale-105 transition-all">
                     <Heart className="w-16 h-16 text-indigo-500 fill-indigo-500" />
                     <p className="text-[10px] font-black uppercase tracking-[0.4em] mt-6 text-indigo-400">Pure Love</p>
                  </div>
               </motion.div>
               
               <motion.div 
                 initial={{ opacity: 0, y: -100 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
                 viewport={{ once: true }}
                 className="pt-24 space-y-8"
               >
                  <div className="aspect-square rounded-[80px] overflow-hidden border-[16px] border-white shadow-3xl bg-indigo-600 p-8 flex flex-col justify-end group-hover:rotate-[2deg] transition-all">
                     <Zap className="w-12 h-12 text-white fill-white mb-6" />
                     <h4 className="text-3xl font-black text-white italic uppercase leading-none">ኢየሱስ <br/> ጌታ ነው።</h4>
                  </div>
                  <div className="aspect-[3/4] rounded-[80px] overflow-hidden border-[16px] border-white shadow-3xl group-hover:scale-105 transition-all">
                     <img src="/assets/groups.png" className="w-full h-full object-cover" alt="Community 2" />
                  </div>
               </motion.div>
            </div>
         </div>
      </div>
    </div>
  </section>
)

export default Mission

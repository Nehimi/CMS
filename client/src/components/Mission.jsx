import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Star } from 'lucide-react'

const Mission = () => (
  <section className="py-32 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
         <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative z-10"
            >
              <h2 className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.4em] mb-8">ተልዕኮአችን</h2>
              <h3 className="text-5xl md:text-7xl font-black text-gray-900 leading-none tracking-tighter mb-10">ወንጌልን ለሁሉም <br/> ዲጂታላይዝድ <br/> <span className="text-gray-300">በሆነ መንገድ</span></h3>
              <div className="space-y-8 max-w-lg">
                <p className="text-xl text-gray-500 font-medium leading-relaxed">እግዚአብሔር በሰጠን ፀጋ እና በቴክኖሎጂ አቅም በመጠቀም፣ ምእመናንን ማስተማር፣ ማብቃት እና ማቀራረብ ዋና ተልዕኮአችን ነው።</p>
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 rounded-full border-2 border-indigo-600 p-1">
                      <img src="/assets/hero.png" className="w-full h-full object-cover rounded-full" alt="Leader" />
                   </div>
                   <div>
                      <p className="text-lg font-black text-gray-900 leading-none">ፓስተር ዳዊት ሰለሞን</p>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-2">የቤተክርስቲያን መሪ</p>
                   </div>
                </div>
              </div>
            </motion.div>
         </div>
         <div className="relative group">
            <div className="absolute inset-0 bg-indigo-600/5 blur-[100px] rounded-full group-hover:bg-indigo-600/10 transition-all" />
            <div className="grid grid-cols-2 gap-6 items-start">
               <motion.div 
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 className="space-y-6"
               >
                  <div className="aspect-[3/4] rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
                     <img src="/assets/hero.png" className="w-full h-full object-cover" alt="Community 1" />
                  </div>
                  <div className="aspect-square rounded-[40px] overflow-hidden border-8 border-white shadow-2xl bg-indigo-600 flex items-center justify-center p-10 text-white">
                     <Star className="w-12 h-12" />
                  </div>
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, y: -50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
                 className="pt-12 space-y-6"
               >
                  <div className="aspect-square rounded-[40px] overflow-hidden border-8 border-white shadow-2xl bg-yellow-400 p-8 flex flex-col justify-end">
                     <h4 className="text-2xl font-black text-gray-900 italic">"ብርሃን ሁኑ"</h4>
                  </div>
                  <div className="aspect-[3/4] rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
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

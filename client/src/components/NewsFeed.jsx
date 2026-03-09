import React from 'react'
import { motion } from 'framer-motion'
import { Video, Star, Smile } from 'lucide-react'

const NewsFeed = () => (
  <section id="ዜና" className="py-32 bg-gray-900 text-white overflow-hidden relative rounded-[60px] mx-4 md:mx-6 mb-32">
    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
    
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
         <motion.div 
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="space-y-12"
         >
            <div>
              <h2 className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.4em] mb-8">ማህበራዊ ግንኙነት</h2>
              <h3 className="text-5xl md:text-[80px] font-black text-white leading-[0.9] tracking-tighter">የዜና ግድግዳ <br/> እና ሚዲያ</h3>
              <p className="mt-10 text-xl text-gray-400 leading-relaxed font-medium">
                ቤተክርስቲያኗ የምታወጣቸውን አዳዲስ ዜናዎች፣ ቪዲዮዎች እና መንፈሳዊ መልዕክቶች አባላት በየቀኑ እንዲከታተሉ የሚያስችል ዘመናዊ የዜና ግድግዳ።
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Video, title: 'ቀጥታ ስርጭት', desc: 'የአምልኮ ፕሮግራሞችን መከታተል', color: 'bg-blue-500' },
                { icon: Star, title: 'ልዩ መልዕክት', desc: 'የፓስተሮች ሳምንታዊ ትምህርት', color: 'bg-purple-500' }
              ].map((item, i) => (
                <div key={i} className="p-8 glass-dark rounded-[32px] border border-white/5 hover:border-white/20 transition-all group cursor-pointer">
                  <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-transform`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-black mb-3">{item.title}</h4>
                  <p className="text-gray-400 text-sm font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
         </motion.div>

         <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[60px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] border-[12px] border-white/5"
            >
              <img src="/assets/news_feed.png" alt="News Feed Pro" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
            </motion.div>
            
            {/* Floating UI Widget */}
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-12 -right-12 p-6 glass rounded-3xl shadow-2xl hidden md:block border border-white/10"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                   <Smile className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">አዲስ መልዕክት</p>
                  <p className="text-sm font-black text-gray-900 mt-1 italic">"ተባርካችኋል!"</p>
                </div>
              </div>
            </motion.div>
         </div>
      </div>
    </div>
  </section>
)

export default NewsFeed

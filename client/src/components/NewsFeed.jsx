import React from 'react'
import { motion } from 'framer-motion'
import { Video, Star, Smile, Bell, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const NewsFeed = () => (
  <section id="ዜና" className="py-24 bg-black text-white overflow-hidden relative rounded-[80px] mx-4 md:mx-10 mb-32 border border-white/5">
    {/* Ultra Background Decor */}
    <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-indigo-600/10 blur-[180px] rounded-full translate-x-1/2 -translate-y-1/2" />
    <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-purple-600/10 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2" />
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30" />
    
    <div className="max-w-[1440px] mx-auto px-8 md:px-16 relative z-10 py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-40 items-center">
         <motion.div 
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="space-y-16"
         >
            <div>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-[1px] bg-indigo-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400">Social Connections</span>
              </div>
              <h3 className="text-7xl md:text-[120px] font-black text-white leading-[0.8] tracking-tighter mb-12 uppercase italic">የዜና <br/> <span className="opacity-40">ግድግዳ።</span></h3>
              <p className="text-2xl text-gray-400 leading-relaxed font-medium italic max-w-xl">
                ቤተክርስቲያኗ የምታወጣቸውን አዳዲስ ዜናዎች፣ ቪዲዮዎች እና መንፈሳዊ መልዕክቶች አባላት በየቀኑ እንዲከታተሉ የሚያስችል ዘመናዊ መድረክ።
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: Video, title: 'ቀጥታ ስርጭት', desc: 'የአምልኮ ፕሮግራሞችን እዚሁ ይከታተሉ', color: 'bg-indigo-600' },
                { icon: Star, title: 'ልዩ መልዕክት', desc: 'የፓስተሮች ሳምንታዊ መንፈሳዊ ትምህርቶች', color: 'bg-indigo-900' }
              ].map((item, i) => (
                <div key={i} className="p-10 bg-white/5 backdrop-blur-xl rounded-[40px] border border-white/10 hover:border-indigo-500/50 transition-all group cursor-pointer shadow-2xl">
                  <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-10 shadow-3xl group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-black mb-4 uppercase italic">{item.title}</h4>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed italic">{item.desc}</p>
                </div>
              ))}
            </div>

            <Link to="/news" className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-indigo-400 hover:text-white transition-all group">
               ሁሉንም ዜናዎች ይዩ <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
         </motion.div>

         <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[80px] overflow-hidden shadow-[0_80px_150px_rgba(0,0,0,1)] border-[20px] border-white/5 group"
            >
              <img src="/assets/news_feed.png" alt="News Feed Ultra" className="w-full h-auto grayscale-[40%] group-hover:grayscale-0 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            </motion.div>
            
            {/* Pro Floating UI Widget */}
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-16 -right-16 p-8 bg-white text-black rounded-[40px] shadow-3xl hidden md:block border border-white/20 z-20"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl">
                   <Bell className="w-7 h-7 text-white animate-ring" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">አዲስ መልዕክት</p>
                  <p className="text-xl font-black text-gray-900 mt-2 italic">"ተባርካችኋል!"</p>
                </div>
              </div>
            </motion.div>
         </div>
      </div>
    </div>
  </section>
)

export default NewsFeed

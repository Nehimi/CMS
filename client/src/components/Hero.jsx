import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Video, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const Hero = () => (
  <section className="relative pt-32 pb-32 md:pt-56 md:pb-56 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="z-10"
      >
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-[0.2em] mb-10 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
          የዲጂታል አገልግሎት ማዕከል
        </div>
        <h1 className="text-5xl md:text-8xl lg:text-[100px] font-black text-gray-900 leading-[0.9] mb-10 tracking-tighter">
          እምነትን <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-400">ከዲጂታል</span> <br/> ጋር ማገናኘት
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 mb-14 leading-relaxed max-w-xl font-medium">
          በመስቀሉ ስራ የተዋጀን ቤተክርስቲያን ዘመናዊ የአስተዳደር ስርዓት። ምእመናንን ለማገልገል እና ወንጌልን ለማስፋፋት የተዘጋጀ።
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <Link to="/register" className="w-full sm:w-auto">
            <button className="w-full px-12 py-7 bg-indigo-600 text-white font-black rounded-[32px] hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 flex items-center justify-center gap-4 group active:scale-95 text-xl">
              አሁን ይጀምሩ <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </Link>
          <button className="w-full sm:w-auto px-12 py-7 bg-white text-gray-900 font-black rounded-[32px] border-2 border-gray-100 hover:border-indigo-600 transition-all flex items-center justify-center gap-4 active:scale-95 shadow-sm text-xl group">
            <Video className="w-6 h-6 text-indigo-600 group-hover:scale-110 transition-transform" /> ማሳያ
          </button>
        </div>
        
        <div className="mt-20 flex items-center gap-16 border-t border-gray-100 pt-12">
          <div className="flex flex-col">
             <p className="text-5xl font-black tracking-tighter text-indigo-600 leading-none">5K+</p>
             <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-3 italic">አባላት</p>
          </div>
          <div className="w-px h-16 bg-gray-100" />
          <div className="flex flex-col">
             <p className="text-5xl font-black tracking-tighter text-indigo-600 leading-none">24/7</p>
             <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-3 italic">መንፈሳዊ ድጋፍ</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
         initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
         animate={{ opacity: 1, scale: 1, rotate: 0 }}
         transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
         className="relative lg:h-[800px] flex items-center"
      >
        <div className="relative w-full aspect-[4/5] rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] border-[16px] border-white group">
          <img 
            src="/assets/modern_hero.png" 
            alt="Church Architecture" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Floating Glass element */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-10 -left-10 p-8 glass rounded-[40px] shadow-2xl space-y-6 max-w-[280px] z-20 border border-white/50"
        >
           <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-black text-gray-900 leading-none">የተሳለጠ አሰራር</h4>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-2">100% ውጤታማ</p>
              </div>
           </div>
           <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
             <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '92%' }}
                className="h-full bg-indigo-600" 
              />
           </div>
        </motion.div>

        {/* Background decorative blob */}
        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-100 blur-[100px] rounded-full opacity-50" />
      </motion.div>
    </div>
  </section>
)

export default Hero

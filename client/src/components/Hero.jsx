import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Video, CheckCircle2, Sparkles, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-32 pb-32 overflow-hidden bg-white">
    {/* Ultra Background Elements */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
       <div className="absolute top-[-10%] right-[-10%] w-[1000px] h-[1000px] bg-indigo-50/50 blur-[200px] rounded-full" />
       <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-purple-50/50 blur-[150px] rounded-full" />
    </div>

    <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-[0.5em] mb-12 shadow-sm">
          <Sparkles className="w-4 h-4 animate-pulse" /> ዲጂታል አገልግሎት
        </div>
        <h1 className="text-7xl md:text-[140px] font-black text-gray-900 tracking-tighter leading-[0.75] mb-16 uppercase italic">
          እምነትን <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400">በዘመናዊ</span> <br/> መልክ።
        </h1>
        <p className="text-2xl md:text-3xl text-gray-400 mb-16 leading-relaxed max-w-2xl font-medium italic">
          በመስቀሉ ስራ የተዋጀን ቤተክርስቲያን ዘመናዊ የአስተዳደር ስርዓት። ሰዎችን ለማገልገል እና ወንጌልን ለማዳረስ የተዘጋጀ።
        </p>
        
        <div className="flex flex-col sm:flex-row gap-8">
          <Link to="/signup" className="w-full sm:w-auto">
            <button className="w-full px-16 py-9 bg-gray-900 text-white font-black rounded-[40px] hover:bg-indigo-600 transition-all shadow-3xl hover:-translate-y-2 active:scale-95 text-2xl flex items-center justify-center gap-4 group italic uppercase">
              አሁን ይጀምሩ <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </button>
          </Link>
          <button className="w-full sm:w-auto px-16 py-9 bg-white text-gray-900 font-black rounded-[40px] border-4 border-gray-100 hover:border-indigo-600 transition-all flex items-center justify-center gap-4 active:scale-95 shadow-xl text-2xl group italic uppercase">
            <Video className="w-8 h-8 text-indigo-600" /> ማሳያ
          </button>
        </div>
        
        <div className="mt-24 flex items-center gap-20 border-t border-gray-100 pt-16">
          <div className="flex flex-col">
             <p className="text-6xl font-black tracking-tighter text-gray-900 leading-none italic uppercase">5K+</p>
             <p className="text-[10px] text-indigo-600 font-black uppercase tracking-[0.4em] mt-4">አባላት</p>
          </div>
          <div className="w-[2px] h-20 bg-gray-100" />
          <div className="flex flex-col">
             <p className="text-6xl font-black tracking-tighter text-gray-900 leading-none italic uppercase">24/7</p>
             <p className="text-[10px] text-indigo-600 font-black uppercase tracking-[0.4em] mt-4">ድጋፍ</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
         initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
         animate={{ opacity: 1, scale: 1, rotateY: 0 }}
         transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
         className="relative perspective-1000"
      >
        <div className="relative aspect-[4/5] rounded-[100px] overflow-hidden shadow-[0_80px_150px_-30px_rgba(0,0,0,0.3)] border-[20px] border-white group">
          <img 
            src="/assets/modern_hero.png" 
            alt="Church High-End" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          
          {/* Floating Soul Winning Badge */}
          <div className="absolute bottom-16 left-16 right-16 px-8 py-6 glass rounded-3xl border border-white/50 backdrop-blur-xl flex items-center gap-6">
             <div className="p-4 bg-red-500 rounded-2xl shadow-lg">
                <Heart className="w-8 h-8 text-white fill-white animate-pulse" />
             </div>
             <div>
                <p className="text-white text-sm font-black uppercase tracking-widest leading-none">ነፍሳትን ማዳን</p>
                <p className="text-white/60 text-[10px] font-bold mt-2 uppercase">ቅድሚያ የምንሰጠው አላማ</p>
             </div>
          </div>
        </div>

        {/* Pro Background Orbs */}
        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-indigo-100 blur-[150px] rounded-full opacity-30" />
      </motion.div>
    </div>
  </section>
)

export default Hero

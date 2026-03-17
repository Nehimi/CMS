import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue } from 'framer-motion'
import {
   ArrowRight,
   History,
   Target,
   Crown,
   Zap,
   ArrowUpRight,
   Orbit,
   Globe,
   Compass,
   Heart,
   ShieldCheck,
   Star,
   Sparkles,
   Gem
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useTheme } from '../context/ThemeContext'

const MinistrySlider = () => {
   const { theme } = useTheme()
   const scrollRef = useRef(null)
   const [isPaused, setIsPaused] = useState(false)

   useEffect(() => {
      let interval
      if (!isPaused) {
         interval = setInterval(() => {
            if (scrollRef.current) {
               const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
               if (scrollLeft + clientWidth >= scrollWidth) {
                  scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' })
               } else {
                  scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' })
               }
            }
         }, 4000)
      }
      return () => clearInterval(interval)
   }, [isPaused])

   const items = [
      { title: "ወጣቶች", sub: "Youth Empire", icon: <Zap className="w-8 h-8" />, desc: "ቀጣዩን ትውልድ በክርስቶስ እውነት እና በታላቅ ራዕይ መገንባት።" },
      { title: "ሚዲያ", sub: "Digital Nexus", icon: <Globe className="w-8 h-8" />, desc: "ወንጌልን በዘመናዊ ቴክኖሎጂ እና በፈጠራ ዘዴዎች ለዓለም ማዳረስ።" },
      { title: "ስርጭት", sub: "Global Reach", icon: <Compass className="w-8 h-8" />, desc: "የእግዚአብሔርን መንግሥት በሁሉም ስፍራዎች ማስፋፋት እና ነፍሳትን ማዳን።" },
      { title: "አምልኮ", sub: "Worship Core", icon: <Orbit className="w-8 h-8" />, desc: "በመንፈስ እና በእውነት ላይ የተመሠረተ የእግዚአብሔርን ክብር የመግለጥ አገልግሎት።" }
   ]

   return (
      <section className="space-y-12" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
         <div className="flex justify-between items-end">
            <div className="space-y-4">
               <p className="text-amber-500 text-[10px] font-black uppercase tracking-[0.8em]">Engagement</p>
               <h3 className="text-5xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white">የአገልግሎት <span className="text-gray-300 dark:text-white/20">ዘርፎች።</span></h3>
            </div>
            <p className="text-sm font-black text-gray-300 dark:text-gray-700 uppercase tracking-widest hidden md:block">Scroll to explore</p>
         </div>

         <div 
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto pb-12 snap-x no-scrollbar scroll-smooth"
         >
            {items.map((item, i) => (
               <div key={i} className="min-w-[320px] md:min-w-[450px] snap-center p-10 bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/5 rounded-[48px] space-y-12 group hover:bg-gradient-to-br hover:from-amber-400 hover:to-orange-600 dark:hover:from-amber-500 dark:hover:to-orange-600 transition-all duration-700 shadow-xl hover:shadow-amber-500/40">
                  <div className="flex justify-between items-start">
                     <div className="w-16 h-16 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-amber-500 group-hover:bg-black group-hover:text-amber-400 transition-colors shadow-sm dark:shadow-none">
                        {item.icon}
                     </div>
                     <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest group-hover:text-black/40 transition-colors">{item.sub}</span>
                  </div>
                  <div className="space-y-4">
                     <h4 className="text-3xl font-black italic uppercase text-gray-900 dark:text-white group-hover:text-black transition-colors">{item.title}</h4>
                     <p className="text-lg text-gray-500 dark:text-gray-400 font-medium italic leading-snug group-hover:text-black transition-colors">{item.desc}</p>
                  </div>
               </div>
            ))}
         </div>
      </section>
   )
}

const AboutPage = () => {
   const { theme } = useTheme()
   const [isMenuOpen, setIsMenuOpen] = useState(false)
   const containerRef = useRef(null)
   const mouseX = useMotionValue(0)
   const mouseY = useMotionValue(0)

   useEffect(() => {
      const handleMouseMove = (e) => {
         mouseX.set(e.clientX)
         mouseY.set(e.clientY)
      }
      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
   }, [mouseX, mouseY])

   const pillars = [
      {
         title: "ታሪካችን",
         text: "አገልግሎታችን በመለኮታዊ ጸጋ ተመስርቶ፣ ዛሬ በብዙ ሺዎች የሚቆጠሩ ነፍሳትን ህይወት የሚለውጥ ታላቅ መንፈሳዊ አሻራ እያሳረፈ ይገኛል።",
         icon: <History className="w-8 h-8" />
      },
      {
         title: "ራዕያችን",
         text: "በወንጌል እውነት የታነጸ፣ በመንፈስ ቅዱስ ኃይል የሚመራ እና የመለኮታዊውን መንግስት ክብር የሚገልጥ ትውልድ ማፍራት።",
         icon: <Target className="w-8 h-8" />
      }
   ]

   return (
      <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white selection:bg-amber-500 overflow-x-hidden pt-20 md:pt-24 transition-colors duration-300" ref={containerRef}>
         <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

         {/* Cinematic Background Glows for Dark Mode */}
         <div className="fixed inset-0 pointer-events-none opacity-0 dark:opacity-100 transition-opacity">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/10 blur-[180px] rounded-full animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[180px] rounded-full" />
         </div>

         <main className="relative z-10 max-w-[1400px] mx-auto px-6 py-8 md:py-20 space-y-16 md:space-y-32">

            {/* Condensed Majesty Hero */}
            <section className="text-center space-y-6 md:space-y-8 py-4 md:py-10">
               <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-20 h-20 rounded-[24px] bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-black mx-auto shadow-2xl shadow-amber-500/20"
               >
                  <Crown className="w-10 h-10" />
               </motion.div>
               <div className="space-y-4">
                  <motion.h1 
                     initial={{ y: 20, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     className="text-[12vw] md:text-[8vw] font-black italic uppercase leading-tight tracking-tight px-4"
                  >
                     የእግዚአብሔር <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">መንግሥት</span>
                  </motion.h1>
                  <p className="text-xl md:text-3xl font-medium italic text-gray-400 dark:text-gray-500 max-w-2xl mx-auto">
                     እኛ <span className="text-gray-900 dark:text-white font-bold">በመለኮታዊ እንቅስቃሴ</span> የወንጌልን እውነት እና <span className="text-amber-500">የመንግሥቱን የበላይነት</span> የምናበስር ማህበረሰብ ነን።
                  </p>
               </div>
            </section>

            {/* Compact Islands */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {pillars.map((p, i) => (
                  <div key={i} className="group p-10 bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/5 rounded-[48px] hover:bg-gradient-to-br hover:from-amber-400 hover:to-orange-600 transition-all duration-500 shadow-xl hover:shadow-amber-500/20">
                     <div className="w-14 h-14 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-amber-500 mb-8 group-hover:bg-black group-hover:text-amber-400 transition-all shadow-sm dark:shadow-none">
                        {p.icon}
                     </div>
                     <h3 className="text-4xl font-black italic uppercase mb-2 text-gray-900 dark:text-white group-hover:text-black transition-colors">{p.title}</h3>
                     <p className="text-lg text-gray-500 dark:text-gray-400 font-medium italic leading-tight group-hover:text-black transition-colors">{p.text}</p>
                  </div>
               ))}
            </section>

            {/* Core Values Section */}
            <section className="space-y-12">
               <div className="text-center md:text-left space-y-4">
                  <p className="text-amber-500 text-[10px] font-black uppercase tracking-[0.8em]">Foundation</p>
                  <h3 className="text-5xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white">የክብር <span className="text-gray-300 dark:text-white/20">እሴቶቻችን።</span></h3>
               </div>

               <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                  {[
                     { title: "ፍቅር", label: "Pure Love", icon: <Heart className="w-6 h-6" />, desc: "ሁሉንም ሰው በክርስቶስ ፍቅር መቀበልና ማገልገል።" },
                     { title: "ቅድስና", label: "Holiness", icon: <ShieldCheck className="w-6 h-6" />, desc: "በእግዚአብሔር ቃል ላይ የተመሠረተ የተቀደሰ ሕይወት።" },
                     { title: "ታማኝነት", label: "Integrity", icon: <Target className="w-6 h-6" />, desc: "በተሰጠን አገልግሎት ሁሉ የታመነ አገልጋይ መሆን።" },
                     { title: "ልቀት", label: "Excellence", icon: <Gem className="w-6 h-6" />, desc: "በምንሠራቸው ሥራዎች ሁሉ ምርጡንና ጥራት ያለውን ማቅረብ።" }
                  ].map((val, i) => (
                     <div key={i} className="group p-8 bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/5 rounded-[40px] hover:bg-gradient-to-br hover:from-amber-400 hover:to-orange-500 hover:scale-[1.05] transition-all duration-500 shadow-xl hover:shadow-amber-500/30">
                        <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-amber-500 mb-6 group-hover:bg-black group-hover:text-amber-400 transition-all shadow-sm dark:shadow-none">
                           {val.icon}
                        </div>
                        <h4 className="text-2xl font-black italic uppercase text-gray-900 dark:text-white group-hover:text-black transition-colors mb-2">{val.title}</h4>
                        <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4 group-hover:text-black/60 transition-colors uppercase italic">{val.label}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium italic leading-tight group-hover:text-black/80 transition-colors">{val.desc}</p>
                     </div>
                  ))}
               </div>
            </section>

            {/* Majesty Nexus Story - Immersive & Full */}
            <section className="relative min-h-[60vh] rounded-[60px] overflow-hidden border border-gray-100 dark:border-white/5 flex items-center group shadow-2xl">
               <motion.div
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 2 }}
                  className="absolute inset-0 z-0"
               >
                  <img
                     src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=1500"
                     className="w-full h-full object-cover brightness-[0.5] dark:brightness-[0.25]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/60 dark:from-black dark:via-black/70 to-transparent" />
               </motion.div>

               <div className="relative z-10 w-full p-12 md:p-24 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                  <div className="space-y-12">
                     <div className="space-y-4">
                        <p className="text-amber-500 text-[10px] font-black uppercase tracking-[1em]">Core Narrative</p>
                        <h3 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-gray-900 dark:text-white">
                           ወሰን የሌለው <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">ተጽዕኖ።</span>
                        </h3>
                     </div>
                     <p className="text-2xl text-gray-600 dark:text-gray-400 font-medium italic leading-relaxed max-w-xl">
                        በክርስቶስ ፍቅር የታነጸው አገልግሎታችን ድንበር ሳይገድበው በዓለም ዙሪያ ተስፋን እና ብርሃንን እያበራ ይቀጥላል። እኛ የምንተጋው ለእግዚአብሔር መንግሥት ክብር ነው።
                     </p>
                  </div>
               </div>
            </section>

            {/* Ministry Focus - Auto-sliding Narrative */}
            <MinistrySlider />

            {/* Super Compact Portal Finale */}
            <section className="relative max-w-4xl mx-auto px-4">
               <motion.div
                  whileHover={{ scale: 0.995 }}
                  className="bg-gray-900 dark:bg-white rounded-[48px] p-8 md:p-10 text-center relative overflow-hidden group shadow-2xl shadow-amber-500/10"
               >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 blur-[80px] rounded-full opacity-10 group-hover:scale-155 transition-transform duration-[2000ms]" />
                  <div className="relative z-10 space-y-6">
                     <div className="space-y-2">
                        <h2 className="text-4xl md:text-6xl font-black italic text-white dark:text-black leading-none uppercase tracking-tighter">
                           አዲስ ታሪክ <span className="text-amber-500 dark:text-amber-600">አብረን እንጀምር.</span>
                        </h2>
                        <p className="text-base text-gray-400 dark:text-gray-600 font-semibold italic">የመንግስቱ ተካፋይ በመሆን የታላቁ ለውጥ አካል ለመሆን ተጠርተዋል፤ ዛሬውኑ ይቀላቀሉን።</p>
                     </div>
                     <Link to="/auth" className="inline-flex px-8 py-4 bg-white dark:bg-black text-black dark:text-white rounded-full font-black italic uppercase text-lg hover:bg-amber-500 hover:text-black transition-all items-center gap-4 group/btn shadow-lg hover:shadow-amber-500/30">
                        አሁን ይጀምሩ <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                     </Link>
                  </div>
               </motion.div>
            </section>

            {/* Minimal Footer */}
            <footer className="pt-20 border-t border-gray-100 dark:border-white/5 flex justify-between items-center opacity-30">
               <span className="text-[10px] font-black uppercase tracking-widest leading-none text-gray-900 dark:text-white">ALPHA © 2026</span>
               <div className="flex gap-6 text-gray-900 dark:text-white">
                  <Orbit className="w-5 h-5" />
                  <Crown className="w-5 h-5" />
               </div>
               <span className="text-[10px] font-black uppercase tracking-widest leading-none text-gray-900 dark:text-white">NEXUS.V70</span>
            </footer>

         </main>

         <Footer />
      </div>
   )
}

export default AboutPage

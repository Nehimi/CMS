import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Music,
  Users2,
  Flame,
  Baby,
  HeartHandshake,
  Megaphone,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Users,
  Zap,
  Star,
  ArrowUpRight,
  UserPlus2,
  Globe2,
  Home,
  ChevronRight,
  Quote
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ServicesPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const ministries = [
    {
      icon: Music,
      title: "የመዘምራን አገልግሎት",
      sub: "SACRED WORSHIP",
      desc: "በዝማሬ እግዚአብሔርን የምናመልክበት፣ በቅዱስ ድምፅ የሰዎችን ልብ ወደ ፈጣሪ የምናቀርብበት ታላቅ አገልግሎት።",
      color: "from-indigo-600 to-blue-600",
      stats: "50+ Active Members"
    },
    {
      icon: Users2,
      title: "የወጣቶች ሚኒስትሪ",
      sub: "YOUTH LEGACY",
      desc: "ወጣቶች በቃሉ ታንፀው፣ በባህሪ ተቀይረው እና ለትውልድ ተፅዕኖ ፈጣሪ ሆነው እንዲያድጉ የምንሰራበት ክፍል።",
      color: "from-purple-600 to-pink-600",
      stats: "200+ Impacted"
    },
    {
      icon: Flame,
      title: "የጸሎት ተዋጊዎች",
      sub: "PRAYER WARRIORS",
      desc: "በማንኛውም ሰዓት ለሀገር፣ ለቤተክርስቲያን እና ለምእመናን ፍላጎት በጸሎት የሚቆሙ መንፈሳዊ ዘብ ጠባቂዎች።",
      color: "from-orange-600 to-red-600",
      stats: "24/7 Spiritual Watch"
    },
    {
      icon: Baby,
      title: "የልጆች አገልግሎት",
      sub: "KIDS KINGDOM",
      desc: "ህፃናት ከልጅነታቸው ጀምሮ ስለ እግዚአብሔር ፍቅር በትክክለኛው መንገድ እንዲማሩ እና እንዲያድጉ የምንረዳበት ክፍል።",
      color: "from-pink-600 to-rose-600",
      stats: "Growing Foundations"
    },
    {
      icon: Megaphone,
      title: "የሚዲያ ሚኒስትሪ",
      sub: "DIGITAL GOSPEL",
      desc: "የወንጌልን መልዕክት በቴክኖሎጂ፣ በቪዲዮ እና በማህበራዊ ሚዲያ አማካኝነት ለአለም የምናዳርስበት የቤተክርስቲያናችን ዲጂታል ክንፍ።",
      color: "from-blue-600 to-cyan-600",
      stats: "Global Outreach"
    },
    {
      icon: HeartHandshake,
      title: "የማህበራዊ አገልግሎት",
      sub: "SOCIAL COMPASSION",
      desc: "የተቸገሩ ወገኖችን በመርዳት፣ የተራቡትን በመመገብ እና ማህበራዊ ሃላፊነታችንን በክርስቶስ ፍቅር የምንወጣበት ዘርፍ።",
      color: "from-emerald-600 to-teal-600",
      stats: "1000+ Assisted"
    }
  ]

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-indigo-600 selection:text-white overflow-x-hidden transition-colors duration-1000 font-sans">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Cinematic Ambient Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 15, repeat: Infinity }} className="absolute -top-[10%] -left-[10%] w-full h-full bg-indigo-900/30 blur-[150px] rounded-full" />
        <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 12, repeat: Infinity }} className="absolute -bottom-[10%] -right-[10%] w-full h-full bg-purple-900/20 blur-[150px] rounded-full" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[50px]" />
      </div>

      <main className="relative pt-32 md:pt-48 pb-20">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          
          {/* Editorial Pro Header */}
          <section className="mb-24 md:mb-40">
             <motion.div 
               initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
               className="max-w-6xl space-y-8"
             >
                <div className="flex items-center gap-4">
                   <div className="w-16 h-[1px] bg-indigo-500" />
                   <span className="text-[10px] font-black uppercase tracking-[1em] text-indigo-400">Spirit & Excellence</span>
                </div>
                <h1 className="text-5xl md:text-8xl lg:text-[12vw] font-black leading-[0.8] tracking-tighter uppercase italic">
                   የአገልግሎት <br /> 
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-600 drop-shadow-2xl">ዘርፎች።</span>
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                   <p className="text-xl md:text-3xl text-gray-400 font-medium italic leading-[1.2] max-w-2xl border-l-4 border-indigo-500/20 pl-8">
                      በጸጋ የታነጹ፣ በቅድስና የታተሙ እና ለጌታ ክብር <span className="text-white">የተለዩ</span> የአገልግሎት ማዕከላት።
                   </p>
                   <div className="hidden md:flex flex-col items-end text-right">
                      <span className="text-4xl font-black italic text-white/10 uppercase mb-2">Since 2026</span>
                      <span className="text-[10px] font-black text-indigo-500/60 uppercase tracking-widest">Global Ministry Standards</span>
                   </div>
                </div>
             </motion.div>
          </section>

          {/* Hyper-Bento Interactive Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 mb-40">
            {ministries.map((m, i) => (
              <motion.div
                key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="group relative h-[600px] md:h-[700px] lg:h-[800px] rounded-[50px] bg-white/5 border border-white/5 overflow-hidden transition-all duration-1000 active:scale-95"
              >
                {/* Visual Treatment Background */}
                <div className="absolute inset-0 z-0">
                   <div className={`absolute inset-0 bg-gradient-to-br ${m.color} opacity-0 group-hover:opacity-20 transition-opacity duration-1000`} />
                   <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                </div>

                <div className="relative z-10 h-full flex flex-col p-10 md:p-12">
                   <div className="flex justify-between items-start mb-16">
                      <div className={`w-16 h-16 md:w-20 md:h-20 rounded-[24px] bg-gradient-to-br ${m.color} flex items-center justify-center shadow-2xl group-hover:rotate-[15deg] transition-all duration-700`}>
                        <m.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                      </div>
                      <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">{m.sub}</span>
                   </div>

                   <h3 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-[0.9] mb-6 group-hover:text-indigo-400 transition-colors">
                      {m.title}
                   </h3>
                   <p className="text-lg md:text-xl text-gray-400 font-medium italic leading-relaxed mb-auto group-hover:text-white/80 transition-colors">
                      {m.desc}
                   </p>

                   <div className="mt-8 pt-8 border-t border-white/5 flex items-end justify-between">
                      <div className="flex flex-col">
                         <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1">Impact Status</span>
                         <span className="text-lg font-black italic uppercase text-white">{m.stats}</span>
                      </div>
                      <Link to="/contact" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                         <ArrowUpRight className="w-5 h-5" />
                      </Link>
                   </div>
                </div>

                {/* Interactive Overlay */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
              </motion.div>
            ))}
          </section>

          {/* Vision Interstitial Section */}
          <section className="relative h-screen min-h-[800px] mb-40 rounded-[60px] overflow-hidden group">
             <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:scale-105 transition-transform duration-[5000ms]" />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
             
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pb-20">
                <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
                   <Quote className="w-20 h-20 text-indigo-500 opacity-30 mb-8" />
                   <h2 className="text-4xl md:text-7xl lg:text-[8vw] font-black text-white italic uppercase tracking-tighter leading-[0.85] mb-8 drop-shadow-2xl">
                      ጸጋዎን <br /> <span className="text-indigo-500">ያበርክቱ።</span>
                   </h2>
                   <p className="max-w-3xl text-xl md:text-3xl text-gray-300 font-medium italic mb-12 drop-shadow-xl">
                      "እያንዳንዱ ክርስቲያን ለአገልግሎት የተሰጠ ጸጋ አለው። እርስዎም በጸጋዎ ቤተክርስቲያንዎን ለማገልገል ዛሬውኑ ውሳኔ ይውሰዱ።"
                   </p>
                   <Link to="/register" className="px-12 py-6 bg-white text-black rounded-full text-xl font-black italic uppercase tracking-tighter hover:bg-indigo-600 hover:text-white transition-all shadow-3xl active:scale-95 inline-flex items-center gap-4">
                      ተሳታፊ ይሁኑ <ArrowRight className="w-6 h-6" />
                   </Link>
                </motion.div>
             </div>
          </section>

          {/* Final Call to Action Portal */}
          <section className="mb-40">
             <motion.div 
               initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
               className="relative p-20 rounded-[80px] bg-gradient-to-br from-indigo-900/40 to-black border border-white/5 overflow-hidden group text-center"
             >
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                <motion.div animate={{ x: [0, 50, 0], y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] rounded-full" />
                
                <h2 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter mb-8 leading-[0.9]">
                   ለማንኛውም ጥያቄ <br /> <span className="opacity-20">እዚህ አለን።</span>
                </h2>
                <div className="flex flex-col md:flex-row gap-6 justify-center">
                   <button className="px-10 py-5 bg-indigo-600 text-white rounded-3xl font-black italic uppercase text-lg shadow-2xl shadow-indigo-600/20 hover:-translate-y-2 transition-all active:scale-95 flex items-center justify-center gap-3">
                      <Megaphone className="w-5 h-5" /> ያግኙን
                   </button>
                   <Link to="/" className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-3xl font-black italic uppercase text-lg hover:bg-white/10 transition-all flex items-center justify-center">
                      ወደ መጀመሪያ ተመለስ
                   </Link>
                </div>
             </motion.div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ServicesPage

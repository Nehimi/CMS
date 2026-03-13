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
  Home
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
      desc: "በዝማሬ እግዚአብሔርን የምናመልክበት፣ በቅዱስ ድምፅ የሰዎችን ልብ ወደ ፈጣሪ የምናቀርብበት ታላቅ አገልግሎት።",
      color: "bg-indigo-600",
      features: ["ሳምንታዊ ልምምድ", "ልዩ ኮንሰርቶች", "የዝማሬ ስልጠና"],
      accent: "shadow-indigo-500/20"
    },
    {
      icon: Users2,
      title: "የወጣቶች ሚኒስትሪ",
      desc: "ወጣቶች በቃሉ ታንፀው፣ በባህሪ ተቀይረው እና ለትውልድ ተፅዕኖ ፈጣሪ ሆነው እንዲያድጉ የምንሰራበት ክፍል።",
      color: "bg-purple-600",
      features: ["የወጣቶች ኮንፈረንስ", "የስራ ፈጠራ ድጋፍ", "ማህበራዊ ተሳትፎ"],
      accent: "shadow-purple-500/20"
    },
    {
      icon: Flame,
      title: "የጸሎት ተዋጊዎች",
      desc: "በማንኛውም ሰዓት ለሀገር፣ ለቤተክርስቲያን እና ለምእመናን ፍላጎት በጸሎት የሚቆሙ መንፈሳዊ ዘብ ጠባቂዎች።",
      color: "bg-orange-600",
      features: ["የሌሊት ጸሎት", "የጾም ጸሎት ፕሮግราม", "የተማጽኖ ጸሎት"],
      accent: "shadow-orange-500/20"
    },
    {
      icon: Baby,
      title: "የልጆች አገልግሎት",
      desc: "ህፃናት ከልጅነታቸው ጀምሮ ስለ እግዚአብሔር ፍቅር በትክክለኛው መንገድ እንዲማሩ እና እንዲያድጉ የምንረዳበት ክፍል።",
      color: "bg-pink-600",
      features: ["የሰንበት ትምህርት", "የልጆች መዝሙር", "የስዕል እና ጥበብ ትምህርት"],
      accent: "shadow-pink-500/20"
    },
    {
      icon: Megaphone,
      title: "የሚዲያ ሚኒስትሪ",
      desc: "የወንጌልን መልዕክት በቴክኖሎጂ፣ በቪዲዮ እና በማህበራዊ ሚዲያ አማካኝነት ለአለም የምናዳርስበት የቤተክርስቲያናችን ዲጂታል ክንፍ።",
      color: "bg-blue-600",
      features: ["የቀጥታ ስርጭት", "የቪዲዮ ኤዲቲንግ", "የግራፊክስ ዲዛይን"],
      accent: "shadow-blue-500/20"
    },
    {
      icon: HeartHandshake,
      title: "የማህበራዊ አገልግሎት",
      desc: "የተቸገሩ ወገኖችን በመርዳት፣ የተራቡትን በመመገብ እና ማህበራዊ ሃላፊነታችንን በክርስቶስ ፍቅር የምንወጣበት ዘርፍ።",
      color: "bg-emerald-600",
      features: ["የምግብ ባንክ", "የህክምና እርዳታ", "የትምህርት ድጋፍ"],
      accent: "shadow-emerald-500/20"
    },
    {
      icon: UserPlus2,
      title: "የሴቶች ሚኒስትሪ",
      desc: "ሴቶች በመንፈሳዊ ህይወታቸው እንዲጠነክሩ፣ በቤተሰብ እና በስራ ውጤታማ እንዲሆኑ የምንደግፍበት አገልግሎት።",
      color: "bg-rose-500",
      features: ["የሴቶች ጸሎት", "የእጅ ስራ ስልጠና", "የቤተሰብ ምክር"],
      accent: "shadow-rose-500/20"
    },
    {
      icon: Globe2,
      title: "የወንጌል ስርጭት",
      desc: "የወንጌል ብርሃን ላልደረሰባቸው አካባቢዎች በሙሉ በመሄድ እና በማስተማር የጌታን ታላቅ ተልዕኮ የምንፈጽምበት ክፍል።",
      color: "bg-amber-600",
      features: ["የገጠር ሚሲዮን", "የከተማ ወንጌል", "የወንጌላውያን ስልጠና"],
      accent: "shadow-amber-500/20"
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-indigo-600 selection:text-white overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Ultra Decor Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-colors">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] bg-gradient-to-b from-indigo-50/50 dark:from-indigo-900/10 to-transparent transition-colors" />
        <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] bg-indigo-100/30 dark:bg-indigo-900/10 blur-[200px] rounded-full animate-pulse transition-colors" />
        <div className="absolute top-[60%] left-[-10%] w-[600px] h-[600px] bg-purple-50/40 dark:bg-purple-900/10 blur-[150px] rounded-full transition-colors" />
      </div>

      <main className="pt-8 md:pt-16 pb-4 md:pb-8">
        <div className="max-w-[1440px] mx-auto px-6">
          
          {/* Ultra Header */}
          <div className="mb-4 md:mb-8 relative border-b border-gray-100 dark:border-white/5 pb-2 md:pb-4 transition-colors">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-6xl"
            >
              <div className="flex items-center gap-1 md:gap-2 mb-1 md:mb-2">
                <div className="w-2 md:w-4 h-[1px] bg-indigo-600 dark:bg-indigo-400" />
                <span className="text-[6px] md:text-[8px] font-black uppercase tracking-[0.5em] text-indigo-600 dark:text-indigo-400 transition-colors">Service Ecosystem</span>
              </div>
              <h1 className="text-xl md:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white tracking-tighter leading-[0.75] uppercase italic transition-colors">
                የአገልግሎት <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 dark:from-gray-600 to-gray-400 dark:to-gray-700 drop-shadow-2xl">ዘርፎች።</span>
              </h1>
              <p className="text-xs md:text-xs lg:text-sm text-gray-400 dark:text-gray-500 font-medium max-w-xs md:max-w-sm lg:max-w-lg leading-relaxed italic mt-1 md:mt-3 transition-colors">
                 እያንዳንዱ ሰው በጸጋው እና በትጋት እንዲያገለግል የሚያስችሉ እጅግ ዘመናዊ እና የተቀናጁ የአግልግሎት ክፍሎች።
              </p>
            </motion.div>
          </div>

          {/* Ultra Bento Grid of Services */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 md:gap-3 mb-4 md:mb-8">
            {ministries.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative p-2 md:p-4 lg:p-8 bg-white dark:bg-white/5 rounded-[10px] md:rounded-[20px] lg:rounded-[30px] border border-gray-50 dark:border-white/10 shadow-[0_4px_10px_rgba(0,0,0,0.03)] dark:shadow-none hover:shadow-[0_8px_16px_-3px_rgba(79,70,229,0.1)] hover:-translate-y-1 transition-all duration-700 overflow-hidden cursor-pointer`}
              >
                {/* Background Accent Glow */}
                <div className={`absolute top-0 right-0 w-96 h-96 ${m.color} opacity-0 group-hover:opacity-5 blur-3xl rounded-full transition-opacity duration-700 -translate-y-1/2 translate-x-1/2`} />
                
                <div className={`w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 ${m.color} rounded-[8px] md:rounded-[10px] lg:rounded-[12px] flex items-center justify-center mb-2 md:mb-4 shadow-xl group-hover:scale-110 group-hover:rotate-[10deg] transition-all duration-700`}>
                   <m.icon className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 text-white" />
                </div>
                
                <h3 className="text-sm md:text-lg lg:text-xl font-black text-gray-900 dark:text-white mb-1 md:mb-2 tracking-tighter italic uppercase leading-none group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                   {m.title}
                </h3>
                <p className="text-[10px] md:text-xs lg:text-sm text-gray-400 dark:text-gray-500 leading-relaxed font-medium mb-2 md:mb-3 italic max-w-xs md:max-w-sm lg:max-w-md group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                   {m.desc}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 md:gap-2">
                   {m.features.map((f, fi) => (
                     <div key={fi} className="flex items-center gap-1 md:gap-2 text-gray-800 dark:text-gray-300 font-black italic uppercase text-[6px] md:text-[10px] tracking-widest transition-colors">
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-sm md:rounded-md bg-gray-50 dark:bg-white/5 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-50 dark:border-white/5 group-hover:bg-indigo-600 dark:group-hover:bg-indigo-500 group-hover:text-white transition-all">
                           <CheckCircle2 className="w-2 h-2 md:w-2 md:h-2" />
                         </div>
                        {f}
                     </div>
                   ))}
                </div>

                <div className="mt-2 md:mt-4 flex items-center gap-1 md:gap-2 text-[6px] md:text-[10px] font-black text-indigo-400 dark:text-indigo-500 uppercase tracking-[0.4em] group-hover:gap-1 md:group-hover:gap-2 transition-all">
                   VIEW DETAILS <ArrowRight className="w-2 h-2 md:w-3 md:h-3" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Ultra Hero Interstitial for Involvement */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-12 items-center mb-8 md:mb-16 px-1 md:px-2">
             <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-[8px] md:rounded-[20px] lg:rounded-[30px] overflow-hidden border-[4px] md:border-[8px] lg:border-[10px] border-white dark:border-white/5 shadow-[0_10px_20px_-3px_rgba(0,0,0,0.3)] dark:shadow-none group transition-colors"
             >
                <img 
                  src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1400" 
                  alt="Join Legacy" 
                  className="w-full h-auto grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[3000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 via-transparent to-transparent opacity-60 dark:opacity-80 transition-opacity" />
                
                {/* Floating badge */}
                <div className="absolute bottom-2 md:bottom-4 left-2 right-2 md:left-4 md:right-4 px-1 py-1 md:px-2 py-2 bg-white/90 dark:bg-black/90 glass dark:glass-dark rounded-lg md:rounded-xl border border-white/50 dark:border-white/10 backdrop-blur-3xl flex items-center gap-1 md:gap-2 shadow-3xl dark:shadow-none transition-colors">
                   <div className="w-4 h-4 md:w-6 md:h-6 bg-indigo-600 rounded-sm md:rounded-lg flex items-center justify-center shadow-2xl dark:shadow-none">
                      <Zap className="w-2 h-2 md:w-3 md:h-3 text-white fill-white" />
                   </div>
                   <div>
                      <h4 className="text-[8px] md:text-sm font-black text-gray-900 dark:text-white italic uppercase transition-colors">ቅድሚያ ለአገልግሎት</h4>
                      <p className="text-[8px] md:text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest transition-colors">100+ Active Servants</p>
                   </div>
                </div>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="space-y-2"
             >
                <div className="flex items-center gap-1">
                  <div className="w-2 h-[2px] bg-red-500 dark:bg-red-400" />
                  <span className="text-[8px] font-black uppercase tracking-[0.5em] text-red-500 dark:text-red-400 transition-colors">Call to Legacy</span>
                </div>
                <h2 className="text-lg md:text-2xl lg:text-3xl font-black text-gray-900 dark:text-white leading-[0.75] tracking-tighter italic uppercase transition-colors">
                  ጸጋዎን <br /> <span className="text-gray-300 dark:text-gray-700">ያበርክቱ።</span>
                </h2>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-medium leading-relaxed italic max-w-xs transition-colors">
                  እያንዳንዱ ክርስቲያን ለአገልግሎት የተሰጠ ጸጋ አለው። እርስዎም በጸጋዎ ቤተክርስቲያንዎን ለማገልገል ዛሬውኑ ውሳኔ ይውሰዱ።
                </p>
                <Link to="/register" className="inline-flex px-2 md:px-4 py-1 md:py-2 bg-gray-900 dark:bg-white text-white dark:text-black rounded-[10px] md:rounded-[15px] shadow-3xl dark:shadow-none group transition-all hover:-translate-y-1 hover:bg-indigo-600 dark:hover:bg-indigo-400 hover:text-white active:scale-95 items-center gap-1 italic uppercase font-black text-xs md:text-sm">
                   ይቀላቀሉ <HeartHandshake className="w-2 h-2 md:w-4 md:h-4 group-hover:scale-110 transition-transform" />
                </Link>
             </motion.div>
          </div>

          {/* Ultra CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-indigo-600 dark:bg-indigo-900/40 rounded-[10px] md:rounded-[20px] lg:rounded-[30px] p-2 md:p-4 lg:p-8 text-center relative overflow-hidden shadow-[0_10px_20px_-4px_rgba(79,70,229,0.4)] dark:shadow-none border border-transparent dark:border-white/5 transition-colors"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
            <div className="absolute top-0 right-0 w-[1200px] h-[1200px] bg-white/10 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <div className="relative z-10 space-y-2 md:space-y-4 max-w-sm md:max-w-xl lg:max-w-2xl mx-auto">
              <h2 className="text-lg md:text-2xl lg:text-3xl font-black text-white tracking-tighter leading-[0.75] mb-2 md:mb-4 italic uppercase drop-shadow-2xl">
                ለማንኛውም ጥያቄ <br /> <span className="opacity-40 font-black">እዚህ አለን።</span>
              </h2>
              <p className="text-[10px] md:text-xs lg:text-sm text-indigo-100 dark:text-indigo-200 font-medium italic leading-relaxed max-w-md md:max-w-lg lg:max-w-xl mx-auto transition-colors">
                ስለ አገልግሎቶችን በዝርዝር ማወቅ ከፈለጉ ወይም መጠየቅ የሚሁሉም ወሁሉ ክፍት ነው።
              </p>
              <div className="flex flex-col sm:flex-row gap-2 md:gap-4 justify-center items-center">
                 <button className="px-2 md:px-4 py-1 md:py-2 bg-white dark:bg-white text-indigo-600 dark:text-black rounded-[10px] md:rounded-[15px] font-black italic uppercase text-xs md:text-sm shadow-3xl dark:shadow-none hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1 md:gap-2">
                    <Megaphone className="w-2 h-2 md:w-4 md:h-4" /> ያግኙን
                 </button>
                 <Link to="/" className="text-white tracking-[0.5em] font-black text-[10px] md:text-xs hover:opacity-70 transition-opacity uppercase border-b-2 border-white/20 pb-1">
                    Back to Core
                 </Link>
              </div>
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ServicesPage

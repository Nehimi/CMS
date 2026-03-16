import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart, 
  Search, 
  ArrowRight, 
  Zap, 
  Globe, 
  Activity, 
  Star, 
  Play, 
  Clock, 
  User, 
  TrendingUp,
  HandHeart,
  Soup,
  GraduationCap,
  Sparkles,
  ChevronRight,
  Filter
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CharityPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('ሁሉም')
  const navigate = useNavigate()

  const projects = [
    {
      id: 1,
      title: "የተራቡትን መመገብ",
      subtitle: "Weekly Food Distribution",
      category: "ምግብ ድጋፍ",
      desc: "በየሳምንቱ ከ200 በላይ ለሚሆኑ አቅመ ደካማ ወገኖች እና ጎዳና ተዳዳሪዎች የምሳ መርሃ-ግብር እናዘጋጃለን።",
      stats: "2,400+ Meals/Month",
      icon: Soup,
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200",
      progress: 85
    },
    {
      id: 2,
      title: "የትምህርት ድጋፍ",
      subtitle: "Material & Fees",
      category: "ትምህርት",
      desc: "ለአቅመ ደካማ ተማሪዎች የትምህርት ቁሳቁስ፣ የደንብ ልብስ እና ወርሃዊ ክፍያ በመሸፈን የወደፊት ተስፋቸውን እናለመልማለን።",
      stats: "150+ Students",
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200",
      progress: 60
    },
    {
      id: 3,
      title: "የህክምና እርዳታ",
      subtitle: "Emergency medical fund",
      category: "ጤና",
      desc: "የህክምና ወጪያቸውን መሸፈን ለማይችሉ ወገኖች የመድሃኒት እና የህክምና ድጋፍ በማድረግ የፈውስ ተካፋይ እናደርጋለን።",
      stats: "300+ Helped",
      icon: Activity,
      image: "https://images.unsplash.com/photo-1576091160550-217359f48f4c?auto=format&fit=crop&q=80&w=1200",
      progress: 45
    },
    {
      id: 4,
      title: "የመጠለያ ፕሮጀክት",
      subtitle: "Home Construction",
      category: "መጠለያ",
      desc: "ቤት የሌላቸውን እና በተለያዩ አደጋዎች የተጎዱ ቤተሰቦችን መልሶ ለማቋቋም የምናደርገው የቤት ግንባታ ፕሮጀክት።",
      stats: "5 Houses Built",
      icon: Globe,
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=1200",
      progress: 30
    }
  ]

  const categories = ['ሁሉም', 'ምግብ ድጋፍ', 'ትምህርት', 'ጤና', 'መጠለያ', 'ሚሲዮን']

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === 'ሁሉም' || project.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#080808] selection:bg-rose-600 selection:text-white transition-colors duration-700 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Pro Dynamic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-rose-50/20 dark:from-rose-900/10 via-white dark:via-[#080808] to-transparent" />
        <div className="absolute top-[20%] right-[-10%] w-[1200px] h-[1200px] bg-rose-200/20 dark:bg-rose-900/5 blur-[300px] rounded-full animate-pulse" />
        <div className="absolute bottom-[20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-200/20 dark:bg-indigo-900/5 blur-[250px] rounded-full animate-float" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 dark:opacity-40 pointer-events-none" />
      </div>

      {/* Breaking Charity Ticker */}
      <div className="fixed top-16 md:top-24 left-0 w-full z-40 bg-white/80 dark:bg-black/40 backdrop-blur-xl border-y border-gray-100 dark:border-white/5 py-3 md:py-4 overflow-hidden">
        <div className="max-w-[1700px] mx-auto px-4 md:px-12 flex items-center gap-4 md:gap-12">
          <div className="flex items-center gap-2 md:gap-3 bg-rose-600 px-3 md:px-4 py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap">
            <HandHeart className="w-2.5 h-2.5 md:w-3 md:h-3 animate-pulse" /> Impact Now
          </div>
          <div className="flex-1 overflow-hidden whitespace-nowrap">
            <motion.div
              animate={{ x: [0, -2000] }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              className="inline-flex gap-24 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest"
            >
              {[1, 2, 3, 4].map(i => (
                <span key={i} className="flex items-center gap-6">
                  <Zap className="w-4 h-4 text-rose-500" /> አዲስ ድጋፍ፡ ለ50 ተማሪዎች የትምህርት ቁሳቁስ ተከፋፈለ •
                  <Globe className="w-4 h-4 text-blue-500" /> በወርቃማው በር ሰፈር የተጀመረው የምሳ መርሃ-ግብር በተሳካ ሁኔታ ቀጥሏል •
                  <TrendingUp className="w-4 h-4 text-green-500" /> 200+ አዳዲስ በጎ ፈቃደኞች በዚህ ወር ተቀላቅለዋል
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <main className="pt-28 md:pt-48 pb-16 md:pb-40">
        <div className="max-w-[900px] md:max-w-[1700px] mx-auto px-2 md:px-6 md:px-12">
          
          {/* Header Section */}
          <div className="mb-12 md:mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-[2px] bg-rose-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-rose-600 dark:text-rose-400">Works of Love</span>
              </div>
              <h1 className="text-6xl md:text-9xl font-black text-gray-900 dark:text-white tracking-tighter italic uppercase leading-[0.8] mb-8">
                የፍቅር <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600 dark:from-gray-600 dark:to-gray-800 italic stroke-text">ስራዎች።</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-500 font-medium italic max-w-3xl leading-relaxed">
                በተግባር የሚገለጥ ፍቅር። የተሰበረውን ለመጠገን፣ የወደቀውን ለማንሳት እና ተስፋ የሌላቸውን ለማበረታታት የምናደርጋቸው የበጎ አድራጎት ስራዎች።
              </p>
            </motion.div>
          </div>

          {/* Majesty Slim Nexus Search & Filter */}
          <section className="relative mb-12 md:mb-24 px-2 md:px-4">
            <div className="max-w-[1400px] mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative group flex flex-col lg:flex-row items-stretch lg:items-center gap-2 md:gap-4 p-2 md:p-3 bg-white/80 dark:bg-black/60 backdrop-blur-2xl border border-gray-100 dark:border-white/10 rounded-[28px] md:rounded-[35px] shadow-xl md:shadow-2xl overflow-hidden"
              >
                {/* Search Prism */}
                <div className="flex-1 relative flex items-center">
                  <Search className="absolute left-6 w-5 h-5 text-gray-400 group-hover:text-rose-500 transition-colors" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search projects, categories..."
                    className="w-full bg-gray-50/50 dark:bg-white/5 border-none outline-none pl-16 pr-8 py-5 md:py-6 rounded-2xl md:rounded-[28px] text-[13px] md:text-base font-bold italic placeholder:text-gray-400 transition-all focus:bg-white dark:focus:bg-white/10"
                  />
                  <div className="absolute right-6 hidden md:flex items-center gap-2 px-3 py-1 bg-rose-600 rounded-full text-[8px] font-black text-white uppercase tracking-widest">
                    <Activity className="w-3 h-3" /> Live
                  </div>
                </div>

                {/* Kinetic Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 lg:pb-0 px-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`relative px-6 py-4 md:py-5 rounded-2xl md:rounded-3xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap group/btn ${
                        activeCategory === cat ? 'text-white' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      <span className="relative z-10">{cat}</span>
                      {activeCategory === cat ? (
                        <motion.div
                          layoutId="starTabCharity"
                          className="absolute inset-0 bg-rose-600 z-0"
                          style={{ 
                            clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                          }}
                          transition={{ type: "spring", bounce: 0.3, duration: 0.8 }}
                        />
                      ) : (
                         <div className="absolute inset-0 bg-white/50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl -z-10 group-hover/btn:border-rose-500/50 transition-all" />
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 mb-20 md:mb-40">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white dark:bg-gray-900 rounded-[32px] md:rounded-[45px] border border-gray-100 dark:border-white/5 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer hover:-translate-y-2"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-black/90">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    
                    {/* Media Type Badges */}
                    <div className="absolute top-6 right-6 flex gap-2">
                       <div className="px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-full text-[9px] font-black text-gray-900 dark:text-white flex items-center gap-2 shadow-xl border border-white/20">
                        <Star className="w-3 h-3 fill-rose-500 text-rose-500" />
                        {project.category}
                      </div>
                    </div>

                    <div className="absolute bottom-6 left-6 flex items-center gap-3">
                      <div className="p-3 bg-rose-600 rounded-2xl shadow-xl shadow-rose-600/40 text-white animate-pulse">
                        <HandHeart className="w-4 h-4 fill-white" />
                      </div>
                      <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[9px] text-white font-black italic uppercase tracking-wider flex items-center gap-2">
                        <TrendingUp className="w-3 h-3 text-rose-400" /> {project.stats}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 md:p-10 space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white italic uppercase tracking-tighter group-hover:text-rose-600 transition-colors leading-tight">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500 font-bold italic">
                        <Sparkles className="w-4 h-4 text-rose-500" /> {project.subtitle}
                      </div>
                    </div>

                    <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed font-medium">
                      {project.desc}
                    </p>

                    <div className="pt-6 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                          {project.title[0]}
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">FUNDING</p>
                          <p className="text-xs font-black text-gray-900 dark:text-white italic uppercase">{project.progress}% Completed</p>
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center group-hover:bg-rose-600 group-hover:text-white transition-all">
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* Hyper-Premium Newsletter Portal */}
          <section className="relative py-20 px-4">
            <div className="max-w-[1400px] mx-auto bg-rose-600 rounded-[50px] md:rounded-[80px] p-8 md:p-24 overflow-hidden shadow-2xl shadow-rose-600/20">
              <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/20 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
              
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
                <div className="max-w-2xl text-center lg:text-left space-y-8">
                   <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] font-black uppercase tracking-[0.4em]">
                     <Star className="w-4 h-4 fill-current" /> Join the Mission
                   </div>
                   <h2 className="text-4xl md:text-7xl font-black text-white italic tracking-tighter leading-none uppercase">
                     ለለውጥ <br /> <span className="text-white/50">ተባባሪ ይሁኑ።</span>
                   </h2>
                   <p className="text-xl md:text-2xl text-rose-100 font-medium italic opacity-90 max-w-xl mx-auto lg:mx-0">
                     የእኛ በጎ አድራጎት ስራ በምእመናን ትብብር ላይ የተመሰረተ ነው። አዳዲስ የድጋፍ መቆያዎችን በኢሜልዎ እንዲደርሶት ይመዝገቡ።
                   </p>
                </div>

                <div className="w-full lg:w-auto">
                   <div className="relative group p-2 bg-white/10 backdrop-blur-2xl rounded-full border border-white/20 flex flex-col md:flex-row items-stretch gap-4 max-w-xl mx-auto">
                      <input 
                        type="email" 
                        placeholder="የኢሜል አድራሻ..." 
                        className="flex-1 bg-transparent border-none outline-none px-10 py-6 text-white placeholder:text-rose-100/50 font-bold italic"
                      />
                      <button className="px-12 py-6 bg-white text-rose-600 rounded-full font-black uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all shadow-xl active:scale-95">
                        ይመዝገቡ
                      </button>
                   </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100;300;400;500;700;900&display=swap');
        body { font-family: 'Outfit', sans-serif; }
      ` }} />
    </div>
  )
}

export default CharityPage

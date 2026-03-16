import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play,
  Search,
  Calendar,
  User,
  Tag,
  Download,
  Share2,
  Filter,
  ArrowRight,
  Headphones,
  Video,
  FileText,
  Clock,
  Sparkles,
  ChevronRight,
  Bookmark,
  TrendingUp,
  Zap,
  Globe,
  Bell,
  Activity,
  Star,
  Eye
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const SermonsPage = () => {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('ሁሉም')

  const categories = ['ሁሉም', 'የእሁድ ፕሮግራም', 'የጸሎት ጊዜ', 'ለወጣቶች', 'የትምህርት ተከታታይ', 'የሴቶች አገልግሎት']

  const sermons = [
    {
      id: 1,
      title: "የማይታለፍ አጥር",
      preacher: "ነቢይ ዮናታን አክሊሉ",
      date: "Mar 10, 2026",
      category: "የእሁድ ፕሮግራም",
      image: "https://i.imgur.com/1biXeTs.jpeg",
      duration: "45:20",
      type: ["video", "audio", "notes"],
      desc: "በዚህ ድንቅ ትምህርት ነቢይ ዮናታን በህይወታችን ዙሪያ እግዚአብሔር ስለሚያቆመው የማይታለፍ አጥር እና ጥበቃ በዝርዝር ያስተምረናል።",
      views: "2.4k"
    },
    {
      id: 2,
      title: "ወርቃማው በር",
      preacher: "መምህር በጋሻው ደሳለኝ",
      date: "Mar 05, 2026",
      category: "የእሁድ ፕሮግራም",
      image: "https://i.imgur.com/1biXeTs.jpeg",
      duration: "38:15",
      type: ["audio", "notes"],
      desc: "መምህር በጋሻው ስለ መንፈሳዊ ህይወት እድገት እና እግዚአብሔር ስለሚያዘጋጅልን ወርቃማ በሮች ጥልቅ የሆነ ትምህርት ይሰጡናል።",
      views: "1.8k"
    },
    {
      id: 3,
      title: "እግዚአብሔር ይረዳሃል",
      preacher: "ነቢይ ዮናታን አክሊሉ",
      date: "Feb 28, 2026",
      category: "የእሁድ ፕሮግራም",
      image: "https://i.imgur.com/1biXeTs.jpeg",
      duration: "52:40",
      type: ["video", "audio"],
      desc: "በማንኛውም ሁኔታ ውስጥ ስንሆን የእግዚአብሔር እርዳታ እንዴት እንደሚደርስልን የሚያሳስብ ተስፋ ሰጪ ትምህርት።",
      views: "3.1k"
    },
    {
      id: 4,
      title: "እግዚአብሔር ታላቅ ነው",
      preacher: "መምህር በጋሻው ደሳለኝ",
      date: "Feb 20, 2026",
      category: "የእሁድ ፕሮግራም",
      image: "https://i.imgur.com/1biXeTs.jpeg",
      duration: "29:10",
      type: ["audio"],
      desc: "የእግዚአብሔርን ታላቅነት እና በህይወታችን የሚያደርገውን ድንቅ ስራ የሚያሳይ ልብ የሚነካ ትምህርት።",
      views: "1.2k"
    }
  ]

  const filteredSermons = sermons.filter(sermon => {
    const matchesSearch = sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sermon.preacher.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === 'ሁሉም' || sermon.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#080808] selection:bg-indigo-600 selection:text-white transition-colors duration-700 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Pro Dynamic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-indigo-50/20 dark:from-indigo-900/10 via-white dark:via-[#080808] to-transparent" />
        <div className="absolute top-[20%] right-[-10%] w-[1200px] h-[1200px] bg-purple-200/20 dark:bg-purple-900/5 blur-[300px] rounded-full animate-pulse" />
        <div className="absolute bottom-[20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-200/20 dark:bg-indigo-900/5 blur-[250px] rounded-full animate-float" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 dark:opacity-40 pointer-events-none" />
      </div>

      {/* Breaking News Ticker adapted for Sermons */}
      <div className="fixed top-16 md:top-24 left-0 w-full z-40 bg-white/80 dark:bg-black/40 backdrop-blur-xl border-y border-gray-100 dark:border-white/5 py-3 md:py-4 overflow-hidden">
        <div className="max-w-[1700px] mx-auto px-4 md:px-12 flex items-center gap-4 md:gap-12">
          <div className="flex items-center gap-2 md:gap-3 bg-red-600 px-3 md:px-4 py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap">
            <Activity className="w-2.5 h-2.5 md:w-3 md:h-3 animate-pulse" /> Live Now
          </div>
          <div className="flex-1 overflow-hidden whitespace-nowrap">
            <motion.div
              animate={{ x: [0, -2000] }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              className="inline-flex gap-24 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest"
            >
              {[1, 2, 3, 4].map(i => (
                <span key={i} className="flex items-center gap-6">
                  <Zap className="w-4 h-4 text-amber-500" /> አዲስ ስብከት፡ "የማይታለፍ አጥር" በነቢይ ዮናታን አክሊሉ አሁን ተለቋል •
                  <Globe className="w-4 h-4 text-blue-500" /> የቀጥታ ስርጭት ትምህርት በየሰኞ ምሽት ከ2:00 ጀምሮ ይጠብቁ •
                  <TrendingUp className="w-4 h-4 text-green-500" /> 500+ አዳዲስ ተከታታዮች በዚህ ሳምንት ተቀላቅለዋል
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <main className="pt-28 md:pt-48 pb-16 md:pb-40">
        <div className="max-w-[900px] md:max-w-[1700px] mx-auto px-2 md:px-6 md:px-12">


          {/* Majesty Slim Nexus Search & Filter */}
          <section className="relative mb-12 md:mb-24 px-2 md:px-4">
            <div className="max-w-[1400px] mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative group flex flex-col lg:flex-row items-stretch lg:items-center gap-2 md:gap-4 p-2 md:p-3 bg-white/80 dark:bg-black/60 backdrop-blur-2xl border border-gray-100 dark:border-white/10 rounded-[28px] md:rounded-[35px] shadow-xl md:shadow-2xl overflow-hidden"
              >
                {/* Search Prism */}
                <div className="relative flex-1 group/search">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Search className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-focus-within/search:text-indigo-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search sermons, preachers..."
                    className="w-full bg-gray-50/50 dark:bg-white/5 border border-transparent focus:border-indigo-500/20 pl-12 pr-12 md:pl-14 md:pr-16 py-3 md:py-4 rounded-[20px] md:rounded-[24px] text-sm md:text-base text-gray-900 dark:text-white placeholder-gray-500 outline-none transition-all italic font-semibold"
                  />
                </div>

                {/* Filter Strip */}
                <div className="flex items-center gap-2 md:gap-4 overflow-x-auto no-scrollbar lg:justify-end py-1 px-1">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`flex-shrink-0 px-6 md:px-8 py-3 md:py-4 text-[8px] md:text-[10px] font-black uppercase tracking-widest transition-all duration-700 relative flex items-center justify-center gap-2 group/btn ${activeCategory === cat
                        ? 'text-white'
                        : 'text-gray-500 dark:text-gray-400 hover:text-indigo-500 transition-colors'
                        }`}
                    >
                      <span className="relative z-10">{cat}</span>
                      {activeCategory === cat ? (
                        <motion.div
                          layoutId="starTab"
                          className="absolute inset-0 bg-indigo-600 z-0"
                          style={{
                            clipPath: 'polygon(50% 0%, 63% 38%, 100% 38%, 69% 59%, 82% 100%, 50% 75%, 18% 100%, 31% 59%, 0% 38%, 37% 38%)',
                          }}
                          transition={{ type: "spring", bounce: 0.3, duration: 0.8 }}
                        />
                      ) : (
                        <div className="absolute inset-0 bg-white/50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl -z-10 group-hover/btn:border-indigo-500/50 transition-all" />
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Sermon Library Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 mb-20 md:mb-40">
            <AnimatePresence mode="popLayout">
              {filteredSermons.map((sermon, i) => (
                <motion.article
                  layout
                  key={sermon.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => navigate(`/sermons/play/${sermon.id}`)}
                  className="group bg-white dark:bg-gray-900 rounded-[32px] md:rounded-[45px] border border-gray-100 dark:border-white/5 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer hover:-translate-y-2"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={sermon.image}
                      alt={sermon.title}
                      className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Media Type Badges */}
                    <div className="absolute top-6 right-6 flex gap-2">
                      <div className="px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-full text-[9px] font-black text-gray-900 dark:text-white flex items-center gap-2 shadow-xl border border-white/20">
                        <Star className="w-3 h-3 fill-indigo-500 text-indigo-500" />
                        {sermon.category}
                      </div>
                    </div>

                    <div className="absolute bottom-6 left-6 flex items-center gap-3">
                      <div className="p-3 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-600/40 text-white animate-pulse">
                        <Play className="w-4 h-4 fill-white" />
                      </div>
                      <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[9px] text-white font-black italic uppercase tracking-wider flex items-center gap-2">
                        <Clock className="w-3 h-3 text-indigo-400" /> {sermon.duration}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 md:p-10 space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white italic uppercase tracking-tighter group-hover:text-indigo-600 transition-colors leading-tight">
                        {sermon.title}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500 font-bold italic">
                        <User className="w-4 h-4 text-indigo-500" /> {sermon.preacher}
                      </div>
                    </div>

                    <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed font-medium">
                      {sermon.desc}
                    </p>

                    <div className="pt-6 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                          {sermon.preacher[0]}
                        </div>
                        <div>
                          <p className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">{sermon.preacher}</p>
                          <p className="text-[10px] text-gray-400 font-bold">{sermon.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Eye className="w-4 h-4" />
                        <span className="text-xs font-black">{sermon.views}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {/* Hyper-Premium Newsletter Portal */}
          <section className="relative px-2">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-[120px] rounded-full" />
            <div className="relative group max-w-5xl mx-auto overflow-hidden rounded-[40px] md:rounded-[60px] bg-[#0A0A0A] border border-white/5 shadow-2xl">
              <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-48 md:h-auto overflow-hidden bg-gradient-to-br from-indigo-950 to-black p-10 flex flex-col justify-center">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Bell className="w-32 h-32 md:w-48 md:h-48 text-indigo-500 rotate-12" />
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 flex items-center justify-center border border-indigo-500/30">
                      <Bell className="w-6 h-6 text-indigo-400" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none">
                      Stay <br /> <span className="text-indigo-500">Spirit-Filled.</span>
                    </h2>
                    <p className="text-sm md:text-lg text-gray-400 font-medium italic">
                      Get the latest sermons and teachings delivered to your inbox.
                    </p>
                  </div>
                </div>

                <div className="p-8 md:p-16 flex flex-col justify-center bg-white/5 backdrop-blur-3xl border-l border-white/5">
                  <div className="space-y-6">
                    <div className="relative group/input">
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-2xl text-white placeholder-white/30 text-sm md:text-base outline-none focus:border-indigo-500 transition-all"
                      />
                    </div>
                    <button className="w-full py-4 bg-indigo-600 text-white font-black italic uppercase text-sm md:text-base rounded-2xl shadow-xl shadow-indigo-600/20 hover:bg-indigo-50 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-3">
                      Subscribe Now <ArrowRight className="w-5 h-5" />
                    </button>

                    <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
                      {[
                        { label: 'Weekly Sermons', icon: CheckCircle2 },
                        { label: 'Study Guides', icon: CheckCircle2 },
                        { label: 'Daily Bread', icon: CheckCircle2 }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-[10px] md:text-xs font-black italic uppercase text-gray-500">
                          <CheckCircle2 className="w-3 h-3 text-indigo-500" />
                          {item.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />

      <style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100;300;400;500;700;900&display=swap');
        
        body { font-family: 'Outfit', sans-serif; }
        
        .stroke-text {
          -webkit-text-stroke: 1px rgba(0,0,0,0.1);
        }
        
        .dark .stroke-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.05);
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
      ` }} />
    </div>
  )
}

const CheckCircle2 = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
)

export default SermonsPage

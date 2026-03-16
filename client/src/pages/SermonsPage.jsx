import React, { useState } from 'react'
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
  Bookmark
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const SermonsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('ሁሉም')

  const categories = ['ሁሉም', 'የእሁድ ፕሮግራም', 'የጸሎት ጊዜ', 'ለወጣቶች', 'የትምህርት ተከታታይ', 'የሴቶች አገልግሎት']

  const sermons = [
    {
      id: 1,
      title: "በክርስቶስ ያለን አዲሱ ማንነት",
      preacher: "ፓስተር ነህምያ ጉሉፋ",
      date: "2024-03-10",
      category: "የእሁድ ፕሮግራም",
      image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800",
      duration: "45:20",
      type: ["video", "audio", "notes"],
      desc: "በዚህ ሳምንት ፓስተር ነህምያ በክርስቶስ ኢየሱስ ስላገኘነው አዲስ ማንነት እና በጸጋው ስለተሰጠን ስልጣን በዝርዝር ያስተምሩናል።"
    },
    {
      id: 2,
      title: "የጸሎት ሃይል እና ስልጣን",
      preacher: "ፓስተር አብርሃም ልመንህ",
      date: "2024-03-05",
      category: "የጸሎት ጊዜ",
      image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?auto=format&fit=crop&q=80&w=800",
      duration: "38:15",
      type: ["audio", "notes"],
      desc: "ጸሎት ከእግዚአብሔር ጋር የምንገናኝበት ብቻ ሳይሆን በምድር ላይ ስልጣናችንን የምንለማመድበት መንገድ መሆኑን የሚያሳይ ትምህርት።"
    },
    {
      id: 3,
      title: "ትውልዱ እና መንፈሳዊ ተጽዕኖ",
      preacher: "ወንድም ሳሙኤል ተስፋዬ",
      date: "2024-02-28",
      category: "ለወጣቶች",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800",
      duration: "52:40",
      type: ["video", "audio"],
      desc: "ወጣቶች በዚህ በዲጂታል ዘመን እንዴት መንፈሳዊ ማንነታቸውን ጠብቀው ተጽዕኖ ፈጣሪ መሆን እንደሚችሉ የሚዳስስ ልዩ ሴሚናር።"
    },
    {
      id: 4,
      title: "የእግዚአብሔር ታማኝነት",
      preacher: "እህት ማርታ በቀለ",
      date: "2024-02-20",
      category: "የሴቶች አገልግሎት",
      image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=800",
      duration: "29:10",
      type: ["audio"],
      desc: "በህይወታችን ውጣ ውረዶች ውስጥ የእግዚአብሔር ታማኝነት እንዴት እንደሚገለጥ የሚያሳይ ልብ የሚነካ ስብከት።"
    }
  ]

  const filteredSermons = sermons.filter(sermon => {
    const matchesSearch = sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         sermon.preacher.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === 'ሁሉም' || sermon.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-indigo-600 selection:text-white transition-colors duration-500 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* ── Header Section ── */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-[2px] bg-indigo-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600 dark:text-indigo-400">Spirit & Truth</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter italic uppercase leading-[0.8]">
                የመንፈስ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 dark:from-gray-700 to-gray-500 dark:to-gray-800 italic stroke-text">ስብከቶች።</span>
              </h1>
              <p className="text-xl text-gray-500 font-medium italic max-w-2xl leading-relaxed">
                በእግዚአብሔር ቃል የታነጹ፣ ሕይወትን የሚለውጡ እና መንፈሳዊ ጥንካሬን የሚሰጡ ልዩ ልዩ ስብከቶችን እና ትምህርቶች እዚህ ያገኛሉ።
              </p>
            </motion.div>
          </div>

          {/* ── Filter & Search Section ── */}
          <div className="mb-12 space-y-8">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto pb-4 lg:pb-0">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 border ${
                      activeCategory === cat 
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-500/20' 
                      : 'bg-transparent text-gray-400 border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-96 group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                <input 
                  type="text" 
                  placeholder="ስብከቶችን ወይም ሰባኪዎችን ይፈልጉ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 text-sm font-medium focus:ring-2 focus:ring-indigo-600 outline-none transition-all placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>

          {/* ── Featured Sermon (Hero Card) ── */}
          {filteredSermons.length > 0 && activeCategory === 'ሁሉም' && searchTerm === '' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-[21/9] rounded-[40px] overflow-hidden mb-16 group cursor-pointer border border-gray-100 dark:border-white/5"
            >
              <img src={filteredSermons[0].image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2000ms] group-hover:scale-105" alt="Featured" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute inset-0 p-12 flex flex-col justify-end items-start space-y-6">
                <div className="flex items-center gap-4">
                  <span className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-[9px] font-black uppercase tracking-widest shadow-xl">ልዩ ስብከት</span>
                  <div className="flex items-center gap-2 text-white/60 text-[10px] font-bold">
                    <Calendar className="w-3 h-3" /> {filteredSermons[0].date}
                  </div>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter max-w-2xl">
                  {filteredSermons[0].title}
                </h2>
                <div className="flex items-center gap-4 text-white/80 font-bold italic uppercase tracking-widest text-xs">
                  <User className="w-4 h-4 text-indigo-400" /> {filteredSermons[0].preacher}
                </div>
                <button className="px-8 py-4 bg-white text-gray-900 rounded-2xl font-black uppercase italic tracking-widest text-xs flex items-center gap-3 hover:bg-indigo-600 hover:text-white transition-all shadow-2xl">
                  <Play className="w-4 h-4 fill-current" /> አሁኑኑ ይመልከቱ
                </button>
              </div>

              <div className="absolute top-12 right-12 w-20 h-20 rounded-full bg-white/10 backdrop-blur-3xl border border-white/20 flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500">
                <ArrowUpRight className="w-8 h-8" />
              </div>
            </motion.div>
          )}

          {/* ── Sermon Library Grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredSermons.map((sermon, i) => (
                <motion.div
                  layout
                  key={sermon.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white dark:bg-white/5 rounded-[30px] border border-gray-100 dark:border-white/5 overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img src={sermon.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" alt={sermon.title} />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                    
                    {/* Media Type Badges */}
                    <div className="absolute top-4 right-4 flex gap-2">
                       {sermon.type.includes('video') && <div className="p-2 bg-white/20 backdrop-blur-3xl rounded-lg text-white"><Video className="w-3 h-3" /></div>}
                       {sermon.type.includes('audio') && <div className="p-2 bg-white/20 backdrop-blur-3xl rounded-lg text-white"><Headphones className="w-3 h-3" /></div>}
                       {sermon.type.includes('notes') && <div className="p-2 bg-white/20 backdrop-blur-3xl rounded-lg text-white"><FileText className="w-3 h-3" /></div>}
                    </div>

                    <div className="absolute bottom-4 left-4 p-2 bg-black/60 backdrop-blur-xl rounded-lg text-white text-[8px] font-black uppercase tracking-widest flex items-center gap-2">
                       <Clock className="w-3 h-3" /> {sermon.duration}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl transform scale-50 group-hover:scale-100 transition-transform duration-500">
                         <Play className="w-6 h-6 text-indigo-600 fill-current ml-1" />
                      </div>
                    </div>
                  </div>

                  <div className="p-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{sermon.category}</span>
                      <Bookmark className="w-4 h-4 text-gray-300 hover:text-indigo-600 cursor-pointer transition-colors" />
                    </div>
                    <h3 className="text-xl font-black text-gray-900 dark:text-white italic uppercase tracking-tighter group-hover:text-indigo-600 transition-colors">
                      {sermon.title}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-bold italic">
                      <User className="w-3 h-3" /> {sermon.preacher}
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {sermon.desc}
                    </p>
                    
                    <div className="pt-6 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                      <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-900 dark:text-white hover:text-indigo-600 transition-colors">
                        ዝርዝር መረጃ <ChevronRight className="w-4 h-4" />
                      </button>
                      <div className="flex gap-4">
                        <Download className="w-4 h-4 text-gray-400 hover:text-indigo-600 cursor-pointer transition-colors" />
                        <Share2 className="w-4 h-4 text-gray-400 hover:text-indigo-600 cursor-pointer transition-colors" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* ── Empty State ── */}
          {filteredSermons.length === 0 && (
            <div className="py-32 text-center space-y-6">
              <div className="w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto">
                <Search className="w-10 h-10 text-gray-200" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tighter italic uppercase">ምንም ስብከቶች አልተገኙም</h3>
                <p className="text-gray-400 font-medium italic">የመረጡት ርዕስ ወይም ሰባኪ የለም። እባክዎ እንደገና ይሞክሩ።</p>
              </div>
              <button 
                onClick={() => { setSearchTerm(''); setActiveCategory('ሁሉም'); }}
                className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.3em] hover:opacity-70 transition-opacity"
              >
                ወደ መጀመሪያው ይመለሱ
              </button>
            </div>
          )}

          {/* ── Call to Action ── */}
          <section className="mt-32">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gray-900 rounded-[50px] p-12 md:p-20 text-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-indigo-600/10 mix-blend-overlay" />
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
              
              <div className="relative z-10 space-y-10">
                <div className="space-y-4">
                  <span className="text-indigo-400 font-black uppercase tracking-[0.5em] text-[10px] block mb-4">Life Eternal</span>
                  <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">
                    ቃሉ የእግር <br /> <span className="text-white/20">መብራት ነው።</span>
                  </h2>
                </div>
                <p className="text-xl text-white/40 font-medium italic max-w-2xl mx-auto leading-relaxed">
                  አዳዲስ ስብከቶች እና ትምህርቶች በየሳምንቱ ስለሚጫኑ በትዕግስት ይጠብቁ፡፡ ለበለጠ መረጃ በኢሜል አድራሻችን ያግኙን።
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <button className="px-12 py-6 bg-white text-gray-900 font-black uppercase italic rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all text-xs tracking-widest">
                    ለአገልግሎት ድጋፍ ያድርጉ
                  </button>
                </div>
              </div>
            </motion.div>
          </section>

        </div>
      </main>

      <Footer />

      <style dangerouslySetInnerHTML={{ __html: `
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
      ` }} />
    </div>
  )
}

const ArrowUpRight = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
)

export default SermonsPage

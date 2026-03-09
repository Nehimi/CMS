import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Share2, 
  Search,
  Bookmark,
  TrendingUp,
  Clock,
  Calendar,
  Eye,
  ArrowRight,
  Zap,
  Globe,
  Bell,
  MessageCircle,
  Hash,
  Activity
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const NewsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [activeCategory, setActiveCategory] = useState('ሁሉም')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['ሁሉም', 'ምስክርነት', 'ቤተክርስቲያን', 'መርሃ-ግብር', 'አለም-አቀፍ', 'ትምህርት']

  const newsItems = [
    {
      id: 1,
      category: "ምስክርነት",
      title: "በእምነት የተገኘው ታላቅ የህይወት መታደስ",
      excerpt: "ከዓመታት ስቃይ በኋላ በጌታ ጸጋ ያገኘሁት ነፃነት እና ሰላም ለሌሎችም ተስፋ እንዲሆን እመሰክራለሁ።",
      date: "Mar 09, 2026",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200",
      author: "ይሳቅ ደሳለኝ",
      size: "featured", // Extra Large
      readTime: "5 min",
      views: "1.2k"
    },
    {
      id: 2,
      category: "ቤተክርስቲያን",
      title: "የአዲሱ ህንፃ ግንባታ መጠናቀቂያ ደረጃ ላይ ደረሰ",
      excerpt: "የመቅደሱ ግንባታ በቅርቡ ተጠናቆ ለምእመናን አገልግሎት ክፍት ይሆናል ተብሎ ይጠበቃል።",
      date: "Mar 08, 2026",
      image: "https://images.unsplash.com/photo-1548625361-195fe576b550?auto=format&fit=crop&q=80&w=1000",
      author: "የቤተክርስቲያን አስተዳደር",
      size: "portrait",
      readTime: "3 min",
      views: "850"
    },
    {
      id: 3,
      category: "መርሃ-ግብር",
      title: "የወጣቶች የጸሎት ምሽት ልዩ መርሃ-ግብር",
      excerpt: "በሚመጣው አርብ ልዩ የሆነ የምስጋና እና የጸሎት ምሽት ለወጣቶች ብቻ ተዘጋጅቷል።",
      date: "Mar 07, 2026",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1000",
      author: "የወጣቶች ዘርፍ",
      size: "landscape",
      readTime: "4 min",
      views: "2.1k"
    },
    {
      id: 4,
      category: "ቤተክርስቲያን",
      title: "የዲጂታል አገልግሎት ማዕከል በይፋ ተመረቀ",
      excerpt: "ወንጌልን በዘመናዊ ቴክኖሎጂ ለማድረስ የታቀደው ማዕከል ስራውን በይፋ ጀምሯል።",
      date: "Mar 05, 2026",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000",
      author: "ቴክኖሎጂ ክፍል",
      size: "standard",
      readTime: "6 min",
      views: "3.4k"
    },
    {
      id: 5,
      category: "ትምህርት",
      title: "የመጽሐፍ ቅዱስ ጥናት ስልጠና",
      excerpt: "ለአዳዲስ አማኞች የተዘጋጀ መሰረታዊ የክርስቲያን ህይወት ስልጠና በቅርቡ ይጀምራል።",
      date: "Mar 04, 2026",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1000",
      author: "ትምህርት ዘርፍ",
      size: "standard",
      readTime: "8 min",
      views: "920"
    }
  ]

  const filteredNews = newsItems.filter(item => {
    const matchesCategory = activeCategory === 'ሁሉም' || item.category === activeCategory
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#080808] selection:bg-indigo-600 selection:text-white transition-colors duration-700 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Pro Dynamic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-indigo-50/20 dark:from-indigo-900/10 via-white dark:via-[#080808] to-transparent" />
         <div className="absolute top-[20%] right-[-10%] w-[1200px] h-[1200px] bg-purple-200/20 dark:bg-purple-900/5 blur-[300px] rounded-full animate-pulse" />
         <div className="absolute bottom-[20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-200/20 dark:bg-indigo-900/5 blur-[250px] rounded-full animate-float" />
      </div>

      {/* Breaking News Ticker */}
      <div className="fixed top-24 left-0 w-full z-40 bg-white/80 dark:bg-black/40 backdrop-blur-xl border-y border-gray-100 dark:border-white/5 py-4 overflow-hidden hidden md:block">
        <div className="max-w-[1700px] mx-auto px-12 flex items-center gap-12">
           <div className="flex items-center gap-3 bg-indigo-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap">
              <Activity className="w-3 h-3 animate-pulse" /> Breaking News
           </div>
           <div className="flex-1 overflow-hidden whitespace-nowrap">
              <motion.div 
                animate={{ x: [0, -2000] }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="inline-flex gap-24 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest"
              >
                 {[1,2,3,4].map(i => (
                   <span key={i} className="flex items-center gap-6">
                      <Zap className="w-4 h-4 text-indigo-500" /> የአዲሱ ህንፃ ግንባታ መጠናቀቂያ ደረጃ ላይ ደረሰ • 
                      <Globe className="w-4 h-4 text-purple-500" /> የወጣቶች የጸሎት ምሽት አርብ ይካሄዳል • 
                      <TrendingUp className="w-4 h-4 text-green-500" /> 100+ አዳዲስ ምስክርነቶች ዛሬ ተመዝግበዋል
                   </span>
                 ))}
              </motion.div>
           </div>
        </div>
      </div>

      <main className="pt-48 md:pt-72 pb-40">
        <div className="max-w-[1700px] mx-auto px-6 md:px-12">
          
          {/* Pro Hero Section - Immersive Featured Story */}
          <section className="mb-48 group">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative h-[800px] rounded-[80px] overflow-hidden border border-gray-100 dark:border-white/5 shadow-3xl"
            >
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1544427928-c49cdfebf49c?auto=format&fit=crop&q=80&w=2000" 
                  alt="Featured Story" 
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[4000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              <div className="absolute inset-0 p-12 md:p-32 flex flex-col justify-end">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-12 max-w-5xl"
                >
                  <div className="inline-flex items-center gap-4 px-8 py-3 bg-indigo-600 rounded-full text-xs font-black uppercase tracking-[0.4em] text-white">
                    <TrendingUp className="w-4 h-4" /> Top Story Today
                  </div>
                  
                  <h1 className="text-7xl md:text-[140px] font-black text-white leading-[0.85] tracking-tighter uppercase italic drop-shadow-2xl">
                    የለውጥ <br /> <span className="text-indigo-400">ድምፅ</span> በከተማችን።
                  </h1>
                  
                  <p className="text-2xl md:text-4xl text-gray-300 font-medium italic leading-relaxed max-w-3xl">
                     በቤተክርስቲያናችን እየተካሄደ ያለው መንፈሳዊ መነቃቃት በሺዎች ለሚቆጠሩ ወጣቶች አዲስ ተስፋ እና ራዕይ እየሰጠ ይገኛል።
                  </p>
                  
                  <div className="flex gap-12 items-center pt-8">
                     <button className="group px-12 py-6 bg-white text-black font-black italic uppercase text-xl rounded-full hover:bg-indigo-600 hover:text-white transition-all shadow-2xl flex items-center gap-4">
                        Read Story <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                     </button>
                     <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                           <Eye className="w-6 h-6 text-white" />
                        </div>
                        <div>
                           <p className="text-white font-black italic uppercase tracking-widest">15.4k Reads</p>
                           <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-[0.3em]">Trending Now</p>
                        </div>
                     </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </section>

          {/* Clean Dashboard Filter Bar */}
          <div className="sticky top-32 z-50 mb-40 px-6">
             <div className="glass-pro dark:glass-pro-dark p-2 rounded-[60px] border border-gray-100/50 dark:border-white/5 shadow-2xl flex flex-col xl:flex-row items-center gap-4 transition-all max-w-7xl mx-auto">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full xl:w-auto px-2 flex-nowrap">
                   <div className="w-12 h-12 flex-shrink-0 bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center text-indigo-500">
                      <Hash className="w-5 h-5" />
                   </div>
                   {categories.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-8 py-4 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] transition-all whitespace-nowrap flex-shrink-0 ${
                          activeCategory === cat 
                          ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-xl scale-105' 
                          : 'text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/10'
                        }`}
                      >
                        {cat}
                      </button>
                   ))}
                </div>
                
                <div className="w-full xl:flex-1 relative group px-2 xl:px-0">
                   <div className="absolute left-8 top-1/2 -translate-y-1/2">
                      <Search className="w-5 h-5 text-indigo-500 opacity-50 group-focus-within:opacity-100 transition-opacity" />
                   </div>
                   <input 
                     type="text" 
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     placeholder="ዜናዎችን ይፈልጉ..." 
                     className="w-full bg-gray-50/50 dark:bg-white/5 border border-transparent focus:border-indigo-500/20 pl-16 pr-8 py-4 rounded-[40px] text-sm font-bold text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 outline-none transition-all"
                   />
                </div>
             </div>
          </div>

          {/* Pro Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-64">
             <AnimatePresence mode="popLayout">
                {filteredNews.map((item, i) => (
                   <motion.article
                     layout
                     key={item.id}
                     initial={{ opacity: 0, y: 30 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.9 }}
                     transition={{ delay: i * 0.05, duration: 0.8 }}
                     className={`group relative rounded-[80px] overflow-hidden border border-gray-100 dark:border-white/5 transition-all duration-700 cursor-pointer ${
                        item.size === 'featured' ? 'md:col-span-12 h-[800px]' : 
                        item.size === 'portrait' ? 'md:col-span-4 h-[900px]' : 
                        item.size === 'landscape' ? 'md:col-span-8 h-[600px]' : 
                        'md:col-span-6 h-[700px]'
                     }`}
                   >
                     {/* Image Layer */}
                     <div className="absolute inset-0">
                        <img 
                           src={item.image} 
                           alt={item.title} 
                           className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2000ms]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent dark:from-black dark:via-black/60 dark:to-transparent" />
                     </div>

                     {/* Premium Info Overlay */}
                     <div className="absolute inset-0 p-12 md:p-20 flex flex-col justify-end text-white">
                        <div className="flex items-center gap-6 mb-10 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                           <div className="px-8 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-[10px] font-black uppercase tracking-[0.4em]">
                              {item.category}
                           </div>
                           <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest opacity-60">
                              <Clock className="w-4 h-4" /> {item.readTime} Read
                           </div>
                        </div>
                        
                        <h3 className={`font-black tracking-tighter italic uppercase leading-none mb-10 group-hover:text-indigo-400 transition-colors drop-shadow-xl ${
                           item.size === 'featured' ? 'text-7xl md:text-[120px]' : 'text-4xl md:text-6xl'
                        }`}>
                           {item.title}
                        </h3>
                        
                        <p className="text-2xl text-gray-300 font-medium italic mb-10 max-w-3xl line-clamp-3 opacity-0 group-hover:opacity-100 transition-all duration-700">
                           {item.excerpt}
                        </p>

                        <div className="flex justify-between items-center border-t border-white/10 pt-10">
                           <div className="flex items-center gap-6">
                              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black italic shadow-2xl group-hover:rotate-[360deg] transition-all duration-1000">
                                 {item.author[0]}
                              </div>
                              <div>
                                 <p className="text-sm font-black uppercase tracking-widest">{item.author}</p>
                                 <div className="flex items-center gap-3 text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-1">
                                    <Calendar className="w-3 h-3" /> {item.date}
                                 </div>
                              </div>
                           </div>
                           
                           <div className="group/btn relative w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:w-48 transition-all duration-500 overflow-hidden">
                              <ArrowRight className="w-8 h-8 group-hover/btn:translate-x-12 absolute transition-all" />
                              <span className="text-xs font-black uppercase tracking-widest opacity-0 group-hover/btn:opacity-100 transition-opacity pr-6">Open Article</span>
                           </div>
                        </div>
                     </div>

                     {/* Action Controls */}
                     <div className="absolute top-12 right-12 flex flex-col gap-4 opacity-0 group-hover:opacity-100 -translate-y-10 group-hover:translate-y-0 transition-all duration-700">
                        {[Share2, Bookmark, MessageCircle].map((Icon, idx) => (
                           <button key={idx} className="w-14 h-14 glass dark:glass-dark rounded-2xl flex items-center justify-center border border-white/20 hover:bg-white hover:text-black hover:scale-110 transition-all">
                              <Icon className="w-6 h-6" />
                           </button>
                        ))}
                     </div>
                   </motion.article>
                ))}
             </AnimatePresence>
          </div>

          {/* Cinematic Newsletter Interstitial */}
          <section className="relative px-6 md:px-0">
             <motion.div
               whileHover={{ scale: 1.01 }}
               className="bg-gray-900 border border-white/5 rounded-[120px] p-24 md:p-48 text-center relative overflow-hidden transition-all duration-700"
             >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/prism.png')] opacity-10 pointer-events-none" />
                <div className="absolute top-0 right-0 w-[1400px] h-[1400px] bg-indigo-600/10 blur-[250px] rounded-full translate-x-1/2 -translate-y-1/2" />
                
                <div className="relative z-10 max-w-6xl mx-auto space-y-16">
                   <div className="inline-flex items-center gap-4 px-10 py-4 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.8em]">
                      <Bell className="w-6 h-6 text-indigo-400 animate-swing" /> Stay Notified
                   </div>
                   <h2 className="text-7xl md:text-[180px] font-black text-white tracking-tighter leading-none mb-12 uppercase italic">
                      ትኩስ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-indigo-400">መረጃዎች።</span>
                   </h2>
                   <p className="text-3xl md:text-5xl text-gray-400 font-medium italic leading-[1.2]">
                      የቤተክርስቲያናችንን አነቃቂ ምስክርነቶች እና ወቅታዊ መረጃዎችን በቀጥታ በስልክዎ ወይም በኢሜልዎ ያግኙ።
                   </p>
                   
                   <div className="flex flex-col md:flex-row gap-8 justify-center max-w-4xl mx-auto pt-16">
                      <div className="flex-1 relative">
                        <input 
                          type="email" 
                          placeholder="Your email address..." 
                          className="w-full bg-white/5 border-2 border-white/10 px-12 py-10 rounded-[40px] text-2xl text-white font-bold placeholder-white/20 outline-none transition-all focus:border-indigo-600 focus:bg-white/10"
                        />
                      </div>
                      <button className="px-24 py-10 bg-indigo-600 text-white rounded-[40px] font-black italic uppercase text-3xl shadow-2xl hover:bg-white hover:text-indigo-600 transition-all active:scale-95 group flex items-center gap-6">
                         Join Now <ArrowRight className="w-10 h-10 group-hover:translate-x-3 transition-transform" />
                      </button>
                   </div>
                   
                   <div className="flex justify-center gap-12 pt-12 items-center text-white/40 text-xs font-black uppercase tracking-widest">
                      <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5" /> Weekly Digests</span>
                      <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5" /> Live Alerts</span>
                      <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5" /> No Spam Ever</span>
                   </div>
                </div>
             </motion.div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  )
}

const CheckCircle2 = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
)

export default NewsPage

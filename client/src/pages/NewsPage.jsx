import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Newspaper, 
  Share2, 
  ArrowUpRight, 
  MessageCircle, 
  Search,
  Bookmark,
  TrendingUp,
  Play,
  Bell,
  Clock,
  ChevronRight,
  Flame,
  Zap,
  Tag
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const NewsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [activeCategory, setActiveCategory] = useState('ሁሉም')

  const categories = ['ሁሉም', 'ምስክርነት', 'ቤተክርስቲያን', 'መርሃ-ግብር', 'አለም-አቀፍ']

  const newsItems = [
    {
      id: 1,
      category: "ምስክርነት",
      title: "በእምነት የተገኘው ታላቅ የህይወት መታደስ",
      excerpt: "ከዓመታት ስቃይ በኋላ በጌታ ጸጋ ያገኘሁት ነፃነት እና ሰላም ለሌሎችም ተስፋ እንዲሆን እመሰክራለሁ።",
      date: "ዛሬ",
      image: "/assets/testimonies.png",
      author: "ይሳቅ ደሳለኝ",
      size: "large", // For bento grid
      tags: ["#ለውጥ", "#ምስክርነት"]
    },
    {
      id: 2,
      category: "ቤተክርስቲያን",
      title: "የአዲሱ ህንፃ ግንባታ መጠናቀቂያ ደረጃ ላይ ደረሰ",
      excerpt: "የመቅደሱ ግንባታ በቅርቡ ተጠናቆ ለምእመናን አገልግሎት ክፍት ይሆናል ተብሎ ይጠበቃል።",
      date: "ትናንት",
      image: "/assets/modern_hero.png",
      author: "አስተዳደር",
      size: "small",
      tags: ["#ልማት"]
    },
    {
      id: 3,
      category: "መርሃ-ግብር",
      title: "የወጣቶች የጸሎት ምሽት ልዩ መርሃ-ግብር",
      excerpt: "በሚመጣው አርብ ልዩ የሆነ የምስጋና እና የጸሎት ምሽት ለወጣቶች ብቻ ተዘጋጅቷል።",
      date: "2 ቀናት በፊት",
      image: "/assets/groups.png",
      author: "የወጣቶች ዘርፍ",
      size: "medium",
      tags: ["#ጸሎት"]
    },
    {
      id: 4,
      category: "ቤተክርስቲያን",
      title: "የዲጂታል አገልግሎት ማዕከል በይፋ ተመረቀ",
      excerpt: "ወንጌልን በዘመናዊ ቴክኖሎጂ ለማድረስ የታቀደው ማዕከል ስራውን በይፋ ጀምሯል።",
      date: "ሳምንት በፊት",
      image: "/assets/dashboard.png",
      author: "ቴክኖሎጂ ክፍል",
      size: "small",
      tags: ["#ቴክኖሎጂ"]
    }
  ]

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Editorial Background */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-50/40 via-transparent to-transparent pointer-events-none" />

      <main className="pt-40 md:pt-56 pb-32">
        <div className="max-w-[1400px] mx-auto px-6">
          
          {/* Pro Header with Ticker */}
          <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-gray-100 pb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-4xl"
            >
              <div className="flex items-center gap-3 mb-8">
                <span className="w-12 h-[1px] bg-indigo-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600">The Newsroom</span>
              </div>
              <h1 className="text-7xl md:text-[140px] font-black text-gray-900 tracking-tighter leading-[0.8] mb-12 uppercase italic">
                እውነታውና <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-400">ዜናው።</span>
              </h1>
              <div className="flex flex-wrap gap-4 items-center">
                 <div className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest">
                    <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" /> ሰበር መረጃ
                 </div>
                 <div className="text-lg font-bold text-gray-400 italic">
                    "ቤተክርስቲያናችን ለትውልድ የሚሆን ትልቅ መሰረት እየጣለች ትገኛለች..."
                 </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:block relative group ml-12"
            >
               <div className="absolute inset-0 bg-indigo-600 blur-3xl opacity-10 group-hover:opacity-20 transition-opacity" />
               <div className="relative glass p-8 rounded-[40px] border border-white max-w-[300px] shadow-2xl">
                  <TrendingUp className="w-10 h-10 text-indigo-600 mb-6" />
                  <h4 className="text-xl font-black mb-4 uppercase italic">ትኩስ አርዕስት</h4>
                  <p className="text-sm text-gray-500 font-medium leading-relaxed italic mb-8">
                     በዘንድሮው የጥምቀት በዓል ላይ ከ500 በላይ አዳዲስ ነፍሳት ወደ ጌታ መጥተዋል።
                  </p>
                  <Link to="/vision" className="text-[10px] font-black uppercase tracking-widest text-indigo-600 flex items-center gap-2">
                     ተጨማሪ <ArrowUpRight className="w-4 h-4" />
                  </Link>
               </div>
            </motion.div>
          </div>

          {/* Search & Categories - Pro Bar */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-20 bg-white p-4 rounded-[40px] shadow-sm border border-gray-100">
             <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto px-4">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                      activeCategory === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-gray-400 hover:text-gray-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
             <div className="w-full lg:w-[400px] relative">
                <input 
                  type="text" 
                  placeholder="በዜናዎቹ ውስጥ ይፈልጉ..." 
                  className="w-full bg-gray-50/50 border-none px-8 py-5 rounded-full text-sm font-bold placeholder-gray-400 focus:ring-2 ring-indigo-100 transition-all"
                />
                <Search className="absolute right-8 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
             </div>
          </div>

          {/* Bento Grid Layout - The PRO look */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {newsItems.map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group relative overflow-hidden rounded-[80px] bg-white border border-gray-50 shadow-xl hover:shadow-2xl transition-all duration-700 ${
                  item.size === 'large' ? 'md:col-span-8 h-[600px]' : 
                  item.size === 'medium' ? 'md:col-span-7 h-[500px]' : 
                  'md:col-span-4 h-[500px]'
                }`}
              >
                 {/* Image */}
                 <div className="absolute inset-0">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4000ms] grayscale-[40%] group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80" />
                 </div>

                 {/* Content */}
                 <div className="absolute inset-0 p-12 md:p-16 flex flex-col justify-end text-white">
                    <div className="flex gap-4 mb-8">
                       <span className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-black uppercase tracking-widest">
                          {item.category}
                       </span>
                       <span className="flex items-center gap-2 text-[10px] font-black opacity-60 uppercase tracking-widest text-white">
                          <Clock className="w-4 h-4" /> {item.date}
                       </span>
                    </div>
                    
                    <h3 className={`font-black tracking-tighter mb-8 leading-none italic uppercase ${
                      item.size === 'large' ? 'text-4xl md:text-7xl' : 'text-3xl md:text-5xl'
                    }`}>
                      {item.title}
                    </h3>
                    
                    <p className="text-xl text-gray-300 font-medium italic mb-10 max-w-xl line-clamp-2">
                       {item.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-indigo-600 border-2 border-white flex items-center justify-center font-black italic">
                             {item.author[0]}
                          </div>
                          <span className="text-sm font-black uppercase tracking-widest italic">{item.author}</span>
                       </div>
                       
                       <button className="w-16 h-16 bg-white text-gray-900 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all group/btn">
                          <ArrowUpRight className="w-8 h-8 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                       </button>
                    </div>
                 </div>

                 {/* Floating Tags for Large */}
                 {item.size === 'large' && (
                   <div className="absolute top-12 right-12 flex flex-col gap-4">
                      {item.tags.map(tag => (
                        <div key={tag} className="px-4 py-2 bg-indigo-600/20 backdrop-blur-md text-indigo-400 text-[10px] font-bold rounded-xl border border-indigo-400/20">
                           {tag}
                        </div>
                      ))}
                   </div>
                 )}
              </motion.article>
            ))}
          </div>

          {/* Interactive Footer CTA for News */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-48 relative rounded-[100px] bg-indigo-600 p-24 md:p-40 text-center overflow-hidden"
          >
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
             <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-white/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
             
             <div className="relative z-10 max-w-4xl mx-auto space-y-16">
                <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white text-sm font-black uppercase tracking-[0.5em]">
                   <Bell className="w-5 h-5 text-yellow-400 animate-bounce" /> መቀላቀል ይፈልጋሉ?
                </div>
                <h2 className="text-6xl md:text-[120px] font-black text-white leading-none tracking-tighter italic uppercase">
                   አዲስ ታሪክ <br /> <span className="opacity-40">አብረን እንጽፍ።</span>
                </h2>
                <p className="text-2xl md:text-3xl text-indigo-100 font-medium italic leading-relaxed">
                   ሳምንታዊ የአገልግሎት ሪፖርቶችን እና መንፈሳዊ ድሎችን በቀጥታ በስልክዎ ያግኙ።
                </p>
                
                <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                   <button className="px-20 py-10 bg-white text-indigo-600 rounded-[40px] font-black italic uppercase text-2xl shadow-3xl hover:scale-105 active:scale-95 transition-all">
                      አባል ይሁኑ
                   </button>
                   <Link to="/" className="text-white font-black text-[12px] uppercase tracking-[0.6em] hover:opacity-70 transition-opacity">
                      BACK TO CORE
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

export default NewsPage

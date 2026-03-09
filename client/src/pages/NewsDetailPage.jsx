import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowLeft,
  Share2,
  Bookmark,
  MessageCircle,
  Calendar,
  Clock,
  User,
  Send,
  MoreHorizontal,
  ChevronRight,
  Image as ImageIcon,
  ArrowRight
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const NewsDetailPage = () => {
  const { id } = useParams()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 150])

  const newsItems = [
    {
      id: 1,
      category: "ምስክርነት",
      title: "በእምነት የተገኘው ታላቅ የህይወት መታደስ",
      content: `ለብዙ ዓመታት በጭንቀት እና በተስፋ መቁረጥ ውስጥ ስኖር ነበር። ህይወቴ ትርጉም አጥቶብኝ፣ በጨለማ ውስጥ እንደምጓዝ ሰው ነበርኩ። 

ነገር ግን ጌታ በምህረቱ ጉብኝት አደረገልኝ። በአንድ ምሽት ወደ ቤተክርስቲያን በሄድኩበት ወቅት፣ ቃሉ ልቤን ነካው።

የጌታ ፍቅር እና ሰላም በህይወቴ ነገሰ። ከዚያን ቀን ጀምሮ ህይወቴ ሙሉ በሙሉ ተለወጠ። ይህ ታላቅ መነቃቃት በቤተክርስቲያናችን ውስጥ በማገልገል ላይ ላሉት ሁሉ ትልቅ ማበረታቻ ሆኗል።`,
      date: "Mar 09, 2026",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200",
      author: "ይሳቅ ደሳለኝ",
      readTime: "5 min",
      views: "1.2k"
    },
    {
      id: 2,
      category: "ቤተክርስቲያን",
      title: "የአዲሱ ህንፃ ግንባታ መጠናቀቂያ ደረጃ ላይ ደረሰ",
      content: `የመቅደሱ ግንባታ በቅርቡ ተጠናቆ ለምእመናን አገልግሎት ክፍት ይሆናል ተብሎ ይጠበቃል።

በአምላክ ቸርነት እና በምእመናን ጠንካራ ተሳትፎ ይህ ትልቅ ፕሮጀክት እውን ሊሆን ችሏል። አዲሱ ህንፃ እጅግ ዘመናዊ የሆኑ የድምፅ እና የምስል ቴክኖሎጂዎችን ያካተተ ሲሆን፣ ለሁሉም አይነት አገልግሎቶች ምቹ ሆኖ ነው የተገነባው።

በቀጣዮቹ ጥቂት ወራት ውስጥ የማጠናቀቂያ ስራዎች እና የውስጥ ዝግጅቶች ሲያልቁ በይፋ ይመረቃል።`,
      date: "Mar 08, 2026",
      image: "https://images.unsplash.com/photo-1548625361-195fe576b550?auto=format&fit=crop&q=80&w=1000",
      author: "የቤተክርስቲያን አስተዳደር",
      readTime: "3 min",
      views: "850"
    },
    {
      id: 3,
      category: "መርሃ-ግብር",
      title: "የወጣቶች የጸሎት ምሽት ልዩ መርሃ-ግብር",
      content: `በሚመጣው አርብ ልዩ የሆነ የምስጋና እና የጸሎት ምሽት ለወጣቶች ብቻ ተዘጋጅቷል። 

ይህ ምሽት በእግዚአብሔር ፊት ጊዜን ለማሳለፍ፣ ለመጸለይ እና በቃሉ ለመታነፅ ልዩ እድል ነው። ሁሉም ወጣቶች በዚህ የጸጋ ጊዜ እንዲካፈሉ ተጋብዘዋል።`,
      date: "Mar 07, 2026",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1000",
      author: "የወጣቶች ዘርፍ",
      readTime: "4 min",
      views: "2.1k"
    },
    {
      id: 4,
      category: "ቤተክርስቲያን",
      title: "የዲጂታል አገልግሎት ማዕከል በይፋ ተመረቀ",
      content: `ወንጌልን በዘመናዊ ቴክኖሎጂ ለማድረስ የታቀደው ማዕከል ስራውን በይፋ ጀምሯል። 

በዚህ ማዕከል አማካኝነት በርካታ መንፈሳዊ ትምህርቶች፣ ስልጠናዎች እና ምስክርነቶች በመላው አለም ለሚገኙ ምእመናን በዲጂታል መንገድ ይደርሳሉ። ይህ ቴክኖሎጂ ወንጌልን በፍጥነት ለማዳረስ ትልቅ አስተዋፅኦ ይኖረዋል።`,
      date: "Mar 05, 2026",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000",
      author: "ቴክኖሎጂ ክፍል",
      readTime: "6 min",
      views: "3.4k"
    },
    {
      id: 5,
      category: "ትምህርት",
      title: "የመጽሐፍ ቅዱስ ጥናት ስልጠና",
      content: `ለአዳዲስ አማኞች የተዘጋጀ መሰረታዊ የክርስቲያን ህይወት ስልጠና በቅርቡ ይጀምራል።

ይህ ስልጠና የእግዚአብሔርን ቃል በጥልቀት ለመረዳት እና በመንፈሳዊ ህይወት ለማደግ ትልቅ መሰረት ይጥላል። ትምህርቱ በልምድ ካላቸው አገልጋዮች የሚሰጥ ሲሆን ለሁሉም ክፍት ነው።`,
      date: "Mar 04, 2026",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1000",
      author: "ትምህርት ዘርፍ",
      readTime: "8 min",
      views: "920"
    }
  ]

  const article = newsItems.find(n => n.id === parseInt(id)) || newsItems[0]

  const relatedNews = newsItems.filter(n => n.id !== article.id).slice(0, 3)

  const galleryImages = [
    "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=800"
  ]

  const comments = [
    { name: "ዮናስ ካሳሁን", date: "ከ 2 ሰዓት በፊት", text: "በጣም ድንቅ ዜና ነው! እግዚአብሔር ይመስገን።", avatar: "https://i.pravatar.cc/150?u=yonas" },
    { name: "ሳባ ግርማ", date: "ትናንት", text: "ለዚህ አዲስ ስራ እግዚአብሔር የተመሰገነ ይሁን አሜን።", avatar: "https://i.pravatar.cc/150?u=saba" }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#080808] text-gray-900 dark:text-white transition-colors duration-500 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* ── Hero ── */}
      <section className="relative min-h-[80vh] w-full overflow-hidden flex flex-col">
        <motion.div style={{ y: y1 }} className="absolute inset-0">
          <img src={article.image} className="w-full h-full object-cover brightness-[0.4]" alt="" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/90" />
        </motion.div>

        <div className="relative z-10 flex-1 w-full max-w-[1200px] mx-auto px-6 flex flex-col justify-end pt-40 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center px-5 py-2 rounded-full bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-600/30">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur text-white/80 text-[10px] font-bold uppercase tracking-widest">
                <Clock className="w-3 h-3" /> {article.readTime} Read
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black italic tracking-tighter text-white leading-[1.1] max-w-5xl drop-shadow-2xl">
              {article.title}
            </h1>

            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black italic shadow-xl text-lg relative overflow-hidden">
                {article.author[0]}
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black text-white italic tracking-wider">{article.author}</span>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                  <Calendar className="w-3 h-3" /> {article.date} • {article.views} Views
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-20 px-6 max-w-[1000px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          
          <div className="md:col-span-12 space-y-10">
            {/* Action Bar */}
            <div className="flex items-center justify-between py-6 border-y border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-3">
                 <button className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <Share2 className="w-4 h-4" /> አጋራ
                 </button>
              </div>
              <div className="flex items-center gap-3">
                 <button className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                    <Bookmark className="w-4 h-4" /> አስቀምጥ
                 </button>
              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-lg dark:prose-invert prose-indigo max-w-none text-xl leading-[2] text-gray-700 dark:text-gray-200 font-medium whitespace-pre-line space-y-8">
              {article.content}
            </div>

            {/* ── 4. Image Gallery Section ── */}
            <div className="my-16 space-y-4">
               <div className="flex items-center gap-3 mb-6">
                  <ImageIcon className="w-5 h-5 text-indigo-500" />
                  <h4 className="text-xl font-black italic uppercase">ተጨማሪ ምስሎች</h4>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {galleryImages.map((img, idx) => (
                     <div key={idx} className="h-64 rounded-3xl overflow-hidden border border-gray-100 dark:border-white/5 group cursor-pointer">
                        <img 
                           src={img} 
                           alt={`Gallery ${idx}`} 
                           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[20%] group-hover:grayscale-0"
                        />
                     </div>
                  ))}
               </div>
               <p className="text-sm font-medium text-gray-400 text-center pt-2 italic">ለማሳደግ ምስሎቹ ላይ ይጫኑ</p>
            </div>

            {/* Tags area */}
            <div className="pt-10 flex gap-4 border-t border-gray-100 dark:border-white/5 mt-16">
               <span className="px-4 py-2 bg-gray-100 dark:bg-white/5 rounded-full text-xs font-bold text-gray-600 dark:text-gray-300 transition-colors hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer">#ዜና</span>
               <span className="px-4 py-2 bg-gray-100 dark:bg-white/5 rounded-full text-xs font-bold text-gray-600 dark:text-gray-300 transition-colors hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer">#{article.category}</span>
               <span className="px-4 py-2 bg-gray-100 dark:bg-white/5 rounded-full text-xs font-bold text-gray-600 dark:text-gray-300 transition-colors hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer">#ቤተክርስቲያን</span>
            </div>

            {/* ── 5. Author Profile Box ── */}
            <div className="mt-16 p-8 md:p-12 rounded-[40px] bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/5 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
               <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-white text-3xl font-black italic shadow-2xl flex-shrink-0">
                  {article.author[0]}
               </div>
               <div className="space-y-4">
                  <div>
                     <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">ስለ ጸሐፊው</span>
                     <h4 className="text-2xl font-black italic mt-1">{article.author}</h4>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed max-w-2xl">
                     ይህ ጸሐፊ በቤተክርስቲያናችን ዙሪያ ያሉትን አዳዲስ ክንውኖች፣ ምስክርነቶች እና ታላላቅ መርሃ-ግብሮችን ወደ እናንተ በማድረስ የረጅም ጊዜ ልምድ አለው።
                  </p>
                  <button className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-indigo-600 transition-colors pt-2">
                     ሁሉንም የጸሐፊውን ዜናዎች ይመልከቱ <ArrowRight className="w-4 h-4" />
                  </button>
               </div>
            </div>

            {/* ── 1. Related Articles ── */}
            <div className="mt-20 space-y-8">
               <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/5 pb-6">
                  <h3 className="text-2xl font-black italic">ተያያዥ ዜናዎች</h3>
                  <Link to="/news" className="text-sm font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 transition-colors flex items-center gap-1">
                     ተጨማሪ <ChevronRight className="w-4 h-4" />
                  </Link>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedNews.map(news => (
                     <Link to={`/news/${news.id}`} key={news.id} className="group rounded-3xl overflow-hidden border border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-zinc-900/30 hover:-translate-y-2 transition-transform duration-500 flex flex-col h-full hidden md:flex">
                        <div className="h-48 overflow-hidden">
                           <img 
                              src={news.image} 
                              alt={news.title}
                              className="w-full h-full object-cover group-hover:scale-110 group-hover:grayscale-0 grayscale-[30%] transition-all duration-700"
                           />
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                           <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-2">{news.category}</span>
                           <h5 className="font-bold text-lg leading-tight mb-4 group-hover:text-indigo-400 transition-colors line-clamp-2">{news.title}</h5>
                           <div className="mt-auto flex items-center gap-2 text-xs text-gray-400 font-medium">
                              <Calendar className="w-3 h-3" /> {news.date}
                           </div>
                        </div>
                     </Link>
                  ))}
               </div>
            </div>

            {/* ── Comments Section ── */}
            <section className="pt-20 border-t border-gray-100 dark:border-white/5 mt-16 space-y-10">
              <div className="flex items-center gap-4">
                <h3 className="text-2xl font-black italic text-gray-900 dark:text-white">አስተያየቶች</h3>
                <span className="px-3 py-1.5 bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-black">
                  {comments.length}
                </span>
              </div>

              {/* Input box */}
              <div className="flex gap-4 items-start">
                <div className="w-11 h-11 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center flex-shrink-0 border border-gray-200 dark:border-white/20">
                  <User className="w-5 h-5 text-gray-500 dark:text-gray-300" />
                </div>
                <div className="flex-1 relative">
                  <textarea
                    placeholder="ውይይቱን ይቀላቀሉ..."
                    className="w-full bg-white dark:bg-zinc-800 border-2 border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 focus:border-indigo-600 dark:focus:border-indigo-500 rounded-2xl p-5 pr-16 text-base font-medium outline-none transition-all min-h-[130px] resize-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 shadow-sm"
                  />
                  <button className="absolute bottom-4 right-4 p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-600/30">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Comment list */}
              <div className="space-y-8 pt-4">
                {comments.map((c, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <div className="w-11 h-11 rounded-full overflow-hidden border border-gray-100 dark:border-white/10 flex-shrink-0">
                      <img src={c.avatar} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="font-black text-base text-gray-900 dark:text-white">{c.name}</span>
                          <span className="text-[10px] uppercase font-bold text-gray-400">{c.date}</span>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-600 dark:hover:text-white">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-medium">{c.text}</p>
                      <div className="flex gap-5 pt-1">
                        <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-indigo-600 transition-colors">ወደድኩ</button>
                        <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-indigo-600 transition-colors">መልስ</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default NewsDetailPage

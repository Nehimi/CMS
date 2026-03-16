import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  Pause, 
  Volume2, 
  Maximize, 
  Share2, 
  Download, 
  Heart, 
  ChevronLeft, 
  User, 
  Calendar, 
  Clock, 
  FileText, 
  MessageSquare,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Zap,
  Globe,
  Star,
  Activity,
  ChevronRight
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const SermonPlayPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [liked, setLiked] = useState(false)

  // Mock data matching SermonsPage.jsx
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
      videoUrl: "https://www.youtube.com/embed/S_7n_T0_KAg", 
      views: "3.2k",
      desc: "በዚህ ድንቅ ትምህርት ነቢይ ዮናታን በህይወታችን ዙሪያ እግዚአብሔር ስለሚያቆመው የማይታለፍ አጥር እና ጥበቃ በዝርዝር ያስተምረናል። ይህ ትምህርት ማንነታችን በአለም ሳይሆን በእግዚአብሔር ቃል ላይ የተመሰረተ መሆኑን ያስገነዝበናል።",
      notes: [
        "የማይታለፍ አጥር ምንነት እና አስፈላጊነት",
        "የእግዚአብሔር ጥበቃ በህይወታችን ውስጥ ያለው ሚና",
        "በአጥሩ ውስጥ የመኖር በረከቶች እና ፀጋ"
      ]
    },
    {
      id: 2,
      title: "ወርቃማው በር",
      preacher: "መምህር በጋሻው ደሳለኝ",
      date: "Mar 05, 2026",
      category: "የእሁድ ፕሮግራም",
      image: "https://i.imgur.com/1biXeTs.jpeg",
      duration: "38:15",
      type: ["video", "audio", "notes"],
      videoUrl: "https://www.youtube.com/embed/o_76wH_eNnE", 
      views: "2.1k",
      desc: "መምህር በጋሻው ስለ መንፈሳዊ ህይወት እድገት እና እግዚአብሔር ስለሚያዘጋጅልን ወርቃማ በሮች ጥልቅ የሆነ ትምህርት ይሰጡናል።",
      notes: [
        "ወርቃማው በር ምንድነው?",
        "በሩን ለመክፈት የሚያስፈልጉ ቅድመ ሁኔታዎች",
        "የእግዚአብሔር ፈቃድ እና በሮቻችን"
      ]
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
      videoUrl: "https://www.youtube.com/embed/Wc-T_lD_KAg",
      views: "4.5k",
      desc: "በማንኛውም ሁኔታ ውስጥ ስንሆን የእግዚአብሔር እርዳታ እንዴት እንደሚደርስልን የሚያሳስብ ተስፋ ሰጪ ትምህርት።",
      notes: [
        "የእግዚአብሔር እርዳታ ምንጭ",
        "በትዕግስት መጠበቅ",
        "የእርዳታው ውጤት"
      ]
    },
    {
      id: 4,
      title: "እግዚአብሔር ታላቅ ነው",
      preacher: "መምህር በጋሻው ደሳለኝ",
      date: "Feb 20, 2026",
      category: "የእሁድ ፕሮግራም",
      image: "https://i.imgur.com/1biXeTs.jpeg",
      duration: "29:10",
      type: ["video", "audio"],
      videoUrl: "https://www.youtube.com/embed/y8V_5nL_L0",
      views: "1.8k",
      desc: "የእግዚአብሔርን ታላቅነት እና በህይወታችን የሚያደርገውን ድንቅ ስራ የሚያሳይ ልብ የሚነካ ትምህርት።",
      notes: [
        "የእግዚአብሔር ታላቅነት መገለጫዎች",
        "በታሪክ ውስጥ ያደረጋቸው ድንቆች",
        "የኛ ድርሻ እና ምስጋና"
      ]
    }
  ]

  const sermon = sermons.find(s => s.id === parseInt(id)) || sermons[0]
  const relatedSermons = sermons.filter(s => s.id !== sermon.id).slice(0, 3)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  return (
    <div className="min-h-screen bg-[#080808] selection:bg-indigo-600 selection:text-white transition-colors duration-700 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Majestic Cinema Background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[800px] bg-indigo-900/10 blur-[180px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-[-10%] w-[1000px] h-[1000px] bg-purple-900/5 blur-[250px] rounded-full" />
        <div className="absolute inset-0 bg-[#080808]/80 backdrop-blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none" />
      </div>

      <main className="pt-24 md:pt-40 pb-20">
        <div className="max-w-[1700px] mx-auto px-4 md:px-12">
          
          {/* Breadcrumbs & Dynamic Navigation */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6 mb-12"
          >
            <button 
              onClick={() => navigate('/sermons')}
              className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-indigo-600/20 hover:border-indigo-500/50 transition-all group"
            >
              <ChevronLeft className="w-5 h-5 text-white group-hover:-translate-x-1 transition-transform" />
            </button>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-500 mb-1">Spirit Portal</span>
              <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-gray-500">
                <Link to="/sermons" className="hover:text-white transition-colors">ሁሉም ስብከቶች</Link>
                <ChevronRight className="w-3 h-3" />
                <span className="text-white italic">አሁን እየታየ ያለው</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 md:gap-16">
            
            {/* ── Main Cinema Area ── */}
            <div className="xl:col-span-8 space-y-12">
              
              {/* Ultra-Cinematic Video Player */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative aspect-video rounded-[30px] md:rounded-[60px] overflow-hidden border border-white/10 bg-black shadow-[0_0_100px_rgba(79,70,229,0.1)] group"
              >
                <iframe 
                  className="w-full h-full object-cover"
                  src={sermon.videoUrl}
                  title={sermon.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>

                {/* Ambient Glow Overlays */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute top-8 right-8 pointer-events-none">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 border border-white/10 rounded-full flex items-center justify-center backdrop-blur-md bg-white/5"
                  >
                    <Activity className="w-6 h-6 text-indigo-500" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Title, Stats & Premium Interaction Bar */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-white/5">
                <div className="space-y-6 max-w-4xl">
                  <div className="flex items-center gap-4">
                    <span className="px-5 py-1.5 rounded-full bg-indigo-600 text-[10px] font-black uppercase tracking-[0.3em] text-white shadow-lg shadow-indigo-600/30">
                      {sermon.category}
                    </span>
                    <div className="flex items-center gap-2 text-indigo-400 font-black italic text-xs">
                       <TrendingUp className="w-4 h-4" /> {sermon.views} Views
                    </div>
                  </div>
                  
                  <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-none text-white">
                    {sermon.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-8 text-gray-400 text-sm font-bold italic uppercase tracking-widest pt-2">
                    <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                      <Calendar className="w-4 h-4 text-indigo-500" /> {sermon.date}
                    </div>
                    <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                      <Clock className="w-4 h-4 text-indigo-500" /> {sermon.duration}
                    </div>
                  </div>
                </div>

                {/* Interaction Cluster */}
                <div className="flex items-center gap-4">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setLiked(!liked)}
                    className={`p-6 rounded-3xl border transition-all duration-500 flex items-center justify-center ${liked ? 'bg-red-600 border-red-600 text-white shadow-xl shadow-red-600/40' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'}`}
                  >
                    <Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} />
                  </motion.button>
                  
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all"
                  >
                    <Share2 className="w-6 h-6" />
                  </motion.button>

                  <motion.button 
                    whileHover={{ y: -5 }}
                    className="flex items-center gap-4 px-10 py-6 rounded-3xl bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest text-xs transition-all shadow-2xl shadow-indigo-600/30 group"
                  >
                    <Download className="w-6 h-6 group-hover:animate-bounce" /> አውርድ
                  </motion.button>
                </div>
              </div>

              {/* Description & Spirit Notes Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10">
                <div className="lg:col-span-7 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-1.5 h-8 bg-indigo-600 rounded-full" />
                    <h3 className="text-3xl font-black italic uppercase tracking-tight text-white">ስለ ስብከቱ</h3>
                  </div>
                  <p className="text-gray-400 font-medium italic leading-relaxed text-xl md:text-2xl opacity-80">
                    {sermon.desc}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-8 p-10 rounded-[50px] bg-white/5 border border-white/10 backdrop-blur-3xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/10 blur-[60px] rounded-full group-hover:bg-indigo-600/20 transition-colors duration-1000" />
                  
                  <div className="relative z-10 space-y-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 flex items-center justify-center border border-indigo-500/30">
                          <FileText className="w-6 h-6 text-indigo-400" />
                        </div>
                        <h3 className="text-xl font-black italic uppercase tracking-tight text-white">የስብከት ነጥቦች</h3>
                      </div>
                      <button className="text-[10px] font-black uppercase text-indigo-400 hover:text-white transition-colors tracking-[0.3em]">Download PDF</button>
                    </div>
                    
                    <div className="space-y-6">
                      {sermon.notes.map((note, i) => (
                        <div key={i} className="flex gap-6 p-6 rounded-3xl bg-black/40 border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-950/20 transition-all duration-500 cursor-default">
                          <span className="text-indigo-500 font-black italic text-xl">{i+1}.</span>
                          <p className="text-base text-gray-300 font-medium italic leading-snug">{note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Comments System */}
              <div className="pt-24 space-y-12">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-black italic uppercase tracking-tight flex items-center gap-6 text-white">
                     የአድማጮች አስተያየት <span className="px-4 py-1.5 bg-indigo-600/20 text-indigo-400 rounded-2xl text-sm font-black">24</span>
                  </h3>
                </div>
                
                <div className="relative group p-1 bg-gradient-to-br from-white/10 to-transparent rounded-[40px]">
                   <textarea 
                    placeholder="Share your testimony or reflection..."
                    className="w-full bg-[#0F0F0F] rounded-[39px] p-10 min-h-[180px] outline-none border border-transparent focus:border-indigo-500/50 transition-all font-medium italic text-lg text-white placeholder:text-gray-600 shadow-inner"
                   />
                   <button className="absolute bottom-8 right-8 px-12 py-5 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-xl active:scale-95">
                      አስተያየት ይላኩ
                   </button>
                </div>
              </div>
            </div>

            {/* ── Majesty Sidebar ── */}
            <div className="xl:col-span-4 space-y-12">
              
              {/* Preacher Spotlight Card */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="relative p-12 rounded-[60px] bg-gradient-to-br from-[#111] to-black border border-white/10 text-center space-y-8 shadow-2xl overflow-hidden group"
              >
                <div className="absolute inset-0 bg-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                
                <div className="relative w-40 h-40 mx-auto">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-4 border border-dashed border-indigo-500/30 rounded-full"
                  />
                  <img 
                    src={sermon.image} 
                    className="w-full h-full rounded-full object-cover border-4 border-white/10 relative z-10 grayscale group-hover:grayscale-0 transition-all duration-700" 
                    alt="Preacher"
                  />
                </div>

                <div className="space-y-3 relative z-10">
                  <p className="text-[11px] font-black uppercase text-indigo-500 tracking-[0.5em] leading-none">ባለራዕዩ መሪ</p>
                  <h3 className="text-4xl font-black italic uppercase tracking-tighter text-white">{sermon.preacher}</h3>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-6 rounded-3xl bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-indigo-600 hover:text-white transition-all shadow-xl"
                >
                  ተከታተል
                </motion.button>
              </motion.div>

              {/* Related Masterpieces */}
              <div className="space-y-10">
                <div className="flex items-center justify-between px-4">
                  <h3 className="text-2xl font-black italic uppercase tracking-tight text-white">ተዛማጅ ስብከቶች</h3>
                  <Link to="/sermons" className="text-[11px] font-black uppercase text-indigo-400 hover:text-white transition-colors tracking-widest flex items-center gap-2">
                    ሁሉንም <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                
                <div className="space-y-8">
                  {relatedSermons.map((rel, i) => (
                    <motion.div 
                      key={rel.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      onClick={() => navigate(`/sermons/play/${rel.id}`)}
                      className="group flex gap-8 p-6 rounded-[40px] bg-white/5 border border-transparent hover:border-indigo-500/30 hover:bg-white/10 cursor-pointer transition-all duration-500"
                    >
                      <div className="relative w-36 aspect-[4/3] rounded-[24px] overflow-hidden shrink-0 shadow-xl">
                        <img src={rel.image} className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-125" alt={rel.title} />
                        <div className="absolute inset-0 bg-indigo-600/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <Play className="w-6 h-6 fill-white text-white" />
                        </div>
                      </div>
                      
                      <div className="flex flex-col justify-center gap-2">
                        <span className="text-[9px] font-black uppercase text-indigo-500 tracking-widest">{rel.category}</span>
                        <h4 className="text-lg font-black italic uppercase text-gray-200 group-hover:text-white transition-colors line-clamp-2 leading-tight tracking-tight">
                          {rel.title}
                        </h4>
                        <span className="text-xs text-gray-500 font-bold italic">{rel.preacher}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Impact Card */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-10 rounded-[60px] bg-indigo-600 text-white space-y-8 relative overflow-hidden group shadow-2xl shadow-indigo-600/40"
              >
                 <div className="absolute top-0 right-0 w-48 h-48 bg-white/20 blur-[60px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-1000" />
                 <h4 className="text-3xl font-black italic uppercase leading-none relative z-10 tracking-tighter">አገልግሎቱን <br /> በስጦታዎ <br /> <span className="text-white/40">ይደግፉ።</span></h4>
                 <button 
                  onClick={() => navigate('/offerings')}
                  className="flex items-center gap-4 px-10 py-5 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-black hover:text-white active:scale-95 transition-all relative z-10 shadow-xl"
                 >
                   ይሳተፉ <ArrowRight className="w-5 h-5 rotate-[-45deg]" />
                 </button>
              </motion.div>

            </div>
          </div>
        </div>
      </main>

      <Footer />

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100;300;400;500;700;900&display=swap');
        body { font-family: 'Outfit', sans-serif; }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #080808;
        }
        ::-webkit-scrollbar-thumb {
          background: #222;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #333;
        }
      ` }} />
    </div>
  )
}

export default SermonPlayPage

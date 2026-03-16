import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from 'framer-motion'
import {
   Star,
   Quote,
   ArrowRight,
   Sparkles,
   Heart,
   MessageSquare,
   Share2,
   Bookmark,
   PlusCircle,
   Play,
   Flame,
   Zap,
   ChevronRight,
   TrendingUp,
   Award,
   ShieldCheck,
   Search,
   Activity,
   Calendar,
   Clock,
   PlayCircle,
   Eye,
   Volume2,
   Waves,
   ArrowUpRight,
   Target,
   X,
   Send,
   Camera
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Abstract background component for ultra-premium feel
const CinematicBackground = () => {
   return (
      <div className="fixed inset-0 -z-20 overflow-hidden bg-white dark:bg-[#020202] transition-colors duration-1000">
         <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] bg-yellow-600/5 dark:bg-yellow-600/5 blur-[250px] rounded-full animate-pulse" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-indigo-500/5 dark:bg-indigo-900/10 blur-[200px] rounded-full transition-all duration-1000" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] dark:opacity-20 contrast-150 mix-blend-overlay" />
      </div>
   )
}

const CharacterReveal = ({ text, className }) => {
   return (
      <span className={className}>
         {text.split('').map((char, i) => (
            <motion.span
               key={i}
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.4, delay: i * 0.02, ease: "easeOut" }}
               viewport={{ once: true }}
               className="inline-block"
            >
               {char === ' ' ? '\u00A0' : char}
            </motion.span>
         ))}
      </span>
   )
}

const TestimoniesPage = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false)
   const [activeCategory, setActiveCategory] = useState('ሁሉም')
   const [searchQuery, setSearchQuery] = useState('')
   const [isSubmissionOpen, setIsSubmissionOpen] = useState(false)
   const [testimonies, setTestimonies] = useState([])
   const [loading, setLoading] = useState(true)
   const [error, setError] = useState(null)
   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

   const { user } = useUser()

   useEffect(() => {
      const handleMouseMove = (e) => {
         setMousePosition({ x: e.clientX, y: e.clientY })
      }
      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
   }, [])

   // Form State... (rest of logic remains same)
   const [formData, setFormData] = useState({
      title: '',
      content: '',
      category: 'የህይወት ለውጥ',
      isAnonymous: false
   })
   const [isSubmitting, setIsSubmitting] = useState(false)

   useEffect(() => {
      const fetchTestimonies = async () => {
         try {
            setLoading(true)
            const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://alpha-cms-server.vercel.app'
            const response = await fetch(`${API_BASE}/api/testimonies`)
            const result = await response.json()

            if (result.success) {
               setTestimonies(result.data)
            } else {
               setError(result.message)
            }
         } catch (err) {
            setError("መረጃውን ማግኘት አልተቻለም። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ።")
         } finally {
            setLoading(false)
         }
      }

      fetchTestimonies()
   }, [])

   const containerRef = useRef(null)
   const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start start", "end end"]
   })

   const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

   const categories = ['ሁሉም', 'ፈውስ', 'የህይወት ለውጥ', 'ቤተሰብ', 'አገልግሎት', 'በረከት']

   const stats = [
      { label: "የተለወጡ ህይወቶች", value: "12,400+", icon: ShieldCheck, color: "text-blue-500" },
      { label: "የቀጥታ ምስክሮች", value: testimonies.length + 850 + "+", icon: Activity, color: "text-yellow-500" },
      { label: "የመለኮት ስራዎች", value: "2,100+", icon: Flame, color: "text-orange-500" },
   ]

   const filtered = testimonies.filter(item => {
      const type = item.tags && item.tags.length > 0 ? item.tags[0] : 'ምስክርነት'
      const name = item.isAnonymous ? 'የተከበረ ምስክር' : `${item.author?.firstName || ''} ${item.author?.lastName || ''}`

      const matchesCategory = activeCategory === 'ሁሉም' || type === activeCategory
      const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
         item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
         item.content.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
   })

   return (
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#080808] selection:bg-yellow-500 selection:text-black transition-colors duration-700 overflow-x-hidden">
         <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

         {/* v20 Dynamic Background System */}
         <div className="fixed inset-0 -z-10 pointer-events-none">
            <motion.div
               animate={{
                  x: mousePosition.x - 400,
                  y: mousePosition.y - 400,
               }}
               transition={{ type: "spring", damping: 50, stiffness: 100, mass: 0.5 }}
               className="absolute w-[800px] h-[800px] bg-yellow-500/5 dark:bg-yellow-600/10 blur-[150px] rounded-full"
            />
            <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-yellow-50/20 dark:from-yellow-900/10 via-white dark:via-[#080808] to-transparent" />
            <div className="absolute top-[10%] right-[-5%] w-[800px] h-[800px] bg-yellow-200/20 dark:bg-yellow-900/10 blur-[200px] rounded-full animate-pulse" />
            <div className="absolute bottom-[20%] left-[-5%] w-[700px] h-[700px] bg-indigo-200/20 dark:bg-indigo-900/10 blur-[180px] rounded-full animate-float" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 dark:opacity-40" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
         </div>

         <main className="relative z-10 w-full pt-24 md:pt-44 pb-16 md:pb-40 px-6">
            <div className="max-w-[1700px] mx-auto">

               {/* Section 1: Supreme Majesty v20 Header */}
               <section className="relative mb-16 md:mb-32 px-4">
                  <motion.div
                     initial={{ opacity: 0, y: 30 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="space-y-12 md:space-y-20"
                  >
                     <div className="space-y-8 md:space-y-12">
                        <div className="flex items-center gap-4">
                           <div className="px-5 py-2 bg-yellow-500/10 backdrop-blur-xl rounded-full border border-yellow-500/20 text-yellow-600 dark:text-yellow-500 text-[10px] font-black uppercase tracking-[0.4em]">
                              <Sparkles className="w-3 h-3 md:w-4 md:h-4 inline-block mr-2 animate-pulse" /> Chronicles of Faith
                           </div>
                        </div>

                        <h1 className="text-6xl md:text-9xl font-black text-gray-900 dark:text-white tracking-tighter italic uppercase leading-[0.8]">
                           የብርሃን <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-800 italic stroke-text">ምስክሮች።</span>
                        </h1>

                        <div className="max-w-4xl">
                           <p className="text-xl md:text-3xl text-gray-500 font-medium italic leading-relaxed border-l-4 border-yellow-500/40 pl-8 md:pl-12">
                              እግዚአብሔር በሰዎች ህይወት ውስጥ እያደረገ ያለውን ድንቅ ስራ የሚያሳዩ፣ <span className="text-gray-900 dark:text-white">ተስፋን የሚለምልሙ</span> እውነተኛ ታሪኮች።
                           </p>
                        </div>
                     </div>

                     {/* Premium Milestone Grid */}
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 border-t border-gray-100 dark:border-white/5 pt-12 md:pt-16">
                        {stats.map((s, i) => (
                           <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 + i * 0.1 }}
                              className="group"
                           >
                              <div className="flex items-center gap-4 mb-4">
                                 <div className="p-3 bg-yellow-500/10 rounded-2xl border border-yellow-500/20 group-hover:bg-yellow-500 group-hover:text-black transition-all duration-500">
                                    <s.icon className="w-5 h-5 md:w-6 md:h-6" />
                                 </div>
                                 <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 group-hover:text-yellow-600 transition-colors">{s.label}</p>
                              </div>
                              <p className="text-4xl md:text-7xl font-black italic text-gray-900 dark:text-white tracking-tighter group-hover:scale-105 transition-transform origin-left duration-500">{s.value}</p>
                           </motion.div>
                        ))}
                     </div>
                  </motion.div>
               </section>

               {/* Majesty v20 Filter Portal */}
               <section className="relative mb-16 md:mb-24">
                  <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-white/40 dark:bg-white/5 backdrop-blur-2xl p-3 rounded-[40px] border border-white/10 shadow-2xl">
                     <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-2 w-full md:w-auto">
                        {categories.map((cat) => (
                           <button
                              key={cat}
                              onClick={() => setActiveCategory(cat)}
                              className={`relative px-6 md:px-8 py-4 md:py-5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap group/btn ${activeCategory === cat ? 'text-white' : 'text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'
                                 }`}
                           >
                              <span className="relative z-10">{cat}</span>
                              {activeCategory === cat ? (
                                 <motion.div
                                    layoutId="testimonyTab"
                                    className="absolute inset-0 bg-yellow-500 z-0"
                                    style={{
                                       clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                                    }}
                                    transition={{ type: "spring", bounce: 0.3, duration: 0.8 }}
                                 />
                              ) : (
                                 <div className="absolute inset-0 bg-transparent border border-transparent group-hover/btn:border-yellow-500/30 rounded-full -z-10 transition-all" />
                              )}
                           </button>
                        ))}
                     </div>
                  </div>
               </section>

               {/* Section 3: v20 Ultra-Modern Testimony Grid */}
               <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14 mb-24 md:mb-48 px-2">
                  {filtered.map((story, i) => (
                     <motion.article
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                        key={story._id || story.id}
                        className="group relative h-[500px] md:h-[650px] rounded-[45px] overflow-hidden border border-gray-100 dark:border-white/5 bg-[#ffffff] dark:bg-[#0f0f0f] shadow-2xl transition-all duration-700 cursor-pointer hover:border-yellow-500/30 hover:shadow-[0_45px_100px_-20px_rgba(234,179,8,0.15)]"
                     >
                        {/* Background Identity Layer */}
                        <div className="absolute inset-0">
                           <motion.img
                              src={story.author?.profileImageUrl || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200"}
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2000ms] brightness-[0.4] dark:brightness-[0.3]"
                              alt={story.author?.firstName}
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                        </div>

                        {/* Focus Adaptive Glass Surface */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-10" />

                        {/* Pro Interface Layer */}
                        <div className="absolute inset-x-8 top-8 flex justify-between items-start z-20">
                           <div className="space-y-3">
                              <div className="px-5 py-2 bg-yellow-500 border border-yellow-400/50 text-black text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl">
                                 {story.tags?.[0] || 'ምስክርነት'}
                              </div>
                              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/50 backdrop-blur-md px-3 py-1 bg-black/20 rounded-full">
                                 <Clock className="w-3.5 h-3.5 text-yellow-500" /> {new Date(story.createdAt).toLocaleDateString('am-ET')}
                              </div>
                           </div>
                           <button className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white hover:bg-yellow-500 hover:text-black transition-all group-hover:rotate-12 duration-500">
                              <Share2 className="w-5 h-5" />
                           </button>
                        </div>

                        {/* Main Content Area */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 pb-32 z-10">
                           <Quote className="w-12 h-12 text-yellow-500/20 mb-6 group-hover:scale-125 transition-transform duration-[1500ms]" />

                           <Link to={`/testimonies/${story._id || story.id}`} className="space-y-4">
                              <h4 className="text-[10px] font-black text-yellow-400 uppercase tracking-[0.3em] mb-3 transition-colors duration-1000">
                                 {story.title}
                              </h4>

                              <h3 className="text-2xl md:text-4xl font-black italic tracking-tighter leading-[0.9] text-white max-w-full drop-shadow-2xl">
                                 <CharacterReveal text={`"${story.content.substring(0, 80)}..."`} />
                              </h3>
                           </Link>
                        </div>

                        {/* Fixed Bottom UI */}
                        <div className="absolute inset-x-8 bottom-8 flex items-center justify-between border-t border-white/10 pt-8 z-20">
                           <div className="flex items-center gap-5">
                              <div className="w-14 h-14 rounded-[22px] overflow-hidden border-2 border-yellow-500/20 group-hover:border-yellow-500 transition-all duration-700 shadow-2xl">
                                 <img src={story.author?.profileImageUrl || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400"} className="w-full h-full object-cover" />
                              </div>
                              <div className="text-left">
                                 <p className="text-[10px] text-yellow-500/50 font-black uppercase tracking-widest mb-1">AUTHOR</p>
                                 <p className="text-lg font-black italic uppercase text-white tracking-tighter leading-none">
                                    {story.isAnonymous ? 'የተከበረ ምስክር' : `${story.author?.firstName || ''} ${story.author?.lastName || ''}`}
                                 </p>
                              </div>
                           </div>
                           <Link to={`/testimonies/${story._id || story.id}`} className="w-14 h-14 bg-white text-black rounded-2xl hover:bg-yellow-500 transition-all shadow-2xl flex items-center justify-center active:scale-90">
                              <ArrowUpRight className="w-6 h-6" />
                           </Link>
                        </div>

                        {/* v20 Kinetic Border Reveal */}
                        <div className="absolute bottom-0 left-0 w-full h-[6px] bg-yellow-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left" />
                     </motion.article>
                  ))}
               </section>

               {/* Section 4: Cinematic Footer CTA Upgrade - Compact Mobile */}
               <section className="relative py-10 md:py-20 px-4">
                  <motion.div
                     whileHover={{ scale: 1.01 }}
                     className="max-w-6xl mx-auto bg-[#0f0f0f] rounded-[40px] md:rounded-[60px] p-8 md:p-24 overflow-hidden shadow-2xl shadow-yellow-600/10 text-center space-y-8 md:space-y-12 group"
                  >
                     <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-yellow-600/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
                     <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />

                     <div className="relative z-10 space-y-6 md:space-y-10">
                        <div className="inline-flex items-center gap-3 md:gap-4 px-5 py-2 md:px-6 md:py-3 bg-white/5 backdrop-blur-xl rounded-full text-white text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] border border-white/10">
                           <PlusCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-yellow-500 group-hover:rotate-90 transition-transform duration-700" /> Share your miracle
                        </div>

                        <h2 className="text-3xl md:text-8xl font-black text-white italic tracking-tighter leading-none uppercase">
                           የእርስዎ ታሪክ <br /> <span className="text-white/30 transition-colors group-hover:text-yellow-500/30">ቃል ነው።</span>
                        </h2>

                        <p className="text-sm md:text-2xl text-gray-400 font-medium italic opacity-90 max-w-3xl mx-auto leading-relaxed">
                           የእግዚአብሔር ታማኝነት በህይወትዎ ላይ ያተመው አሻራ ለሌሎች ተስፋ ይሁን። ድምጽዎን ያሰሙ፤ ዓለምን ያብሩ።
                        </p>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 pt-6 md:pt-10">
                           <button
                              onClick={() => setIsSubmissionOpen(true)}
                              className="w-full md:w-auto px-10 py-5 md:px-12 md:py-7 bg-yellow-500 text-black rounded-[24px] md:rounded-[30px] font-black uppercase tracking-widest text-xs md:text-sm hover:bg-white transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4 group/btn"
                           >
                              ታሪኬን ላክ <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover/btn:translate-x-2 transition-transform" />
                           </button>
                           <div className="flex items-center gap-4 px-6 py-5 md:px-8 md:py-7 bg-white/5 rounded-[24px] md:rounded-[30px] border border-white/10 text-gray-400 italic text-xs">
                              <Target className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" /> ምስክርነትዎ ለሺዎች የብርሃን ምንጭ ይሆናል።
                           </div>
                        </div>
                     </div>
                  </motion.div>
               </section>

               {/* Section 5: Massively Cinematic Footer Finale */}
               <footer className="pb-32 text-center">
                  <div className="max-w-4xl mx-auto space-y-12">
                     <p className="text-2xl md:text-5xl text-gray-400 dark:text-gray-600 font-medium italic leading-[1.1] tracking-tighter opacity-50 group-hover:opacity-100 transition-opacity">
                        የማይቻለው ሲሆን፣ <br /> ምስክሮች ይወጣላሉ።
                     </p>
                     <div className="w-48 h-[1px] bg-yellow-500/20 mx-auto" />
                  </div>
               </footer>

            </div>
         </main>

         {/* Modern Story Submission Modal */}
         <AnimatePresence>
            {isSubmissionOpen && (
               <div className="fixed inset-0 z-[100] flex items-start justify-center pt-10 pb-10 px-4 md:px-6 overflow-y-auto">
                  <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     onClick={() => setIsSubmissionOpen(false)}
                     className="fixed inset-0 bg-black/90 backdrop-blur-2xl"
                  />

                  <motion.div
                     initial={{ opacity: 0, scale: 0.9, y: 30 }}
                     animate={{ opacity: 1, scale: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.9, y: 30 }}
                     className="relative w-full max-w-3xl md:max-w-4xl bg-white dark:bg-zinc-900 rounded-[24px] md:rounded-[32px] lg:rounded-[40px] border border-white/10 shadow-2xl my-auto"
                  >
                     <button
                        onClick={() => setIsSubmissionOpen(false)}
                        className="absolute top-4 md:top-6 right-4 md:right-6 w-8 h-8 md:w-12 md:h-12 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all z-20"
                     >
                        <X className="w-4 h-4 md:w-5 md:h-5" />
                     </button>

                     <div className="grid grid-cols-1 md:grid-cols-2 min-h-[400px] md:min-h-[600px] overflow-hidden rounded-[24px] md:rounded-[32px] lg:rounded-[40px]">
                        {/* Left Side: Visual/Context */}
                        <div className="relative hidden md:block overflow-hidden bg-black">
                           <img
                              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800"
                              className="w-full h-full object-cover opacity-60 grayscale"
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                           <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 right-6 md:right-12 space-y-2 md:space-y-4">
                              <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-yellow-500" />
                              <h2 className="text-2xl md:text-4xl font-black italic text-white uppercase leading-tight">ያጋሩን፤ <br /> ጌሎችን ያበርቱ።</h2>
                              <p className="text-sm md:text-gray-400 font-medium">የእግዚአብሔር ስራ በህይወትዎ ላይ ምን ይመስላል? ይህንን ብርሃን ለሌሎች ያጋሩ።</p>
                           </div>
                        </div>

                        {/* Right Side: Form */}
                        <div className="p-6 md:p-8 lg:p-12 overflow-y-auto max-h-[60vh] md:max-h-[80vh] lg:max-h-[700px]">
                           <div className="space-y-6 md:space-y-8">
                              <div className="space-y-2 pr-4 md:pr-10">
                                 <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter">ምስክርነትዎን ይላኩ</h3>
                                 <div className="w-8 md:w-12 h-1 bg-yellow-500" />
                              </div>

                              <div className="space-y-4 md:space-y-6">
                                 <div className="space-y-2">
                                    <label className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">ሙሉ ስም</label>
                                    <input type="text" placeholder="ስምዎን እዚህ ይጻፉ" className="w-full bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/10 p-3 md:p-4 font-bold outline-none focus:border-yellow-500 transition-colors text-gray-900 dark:text-white" />
                                 </div>

                                 <div className="space-y-2">
                                    <label className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">የምስክርነቱ ርዕስ</label>
                                    <input
                                       type="text"
                                       value={formData.title}
                                       onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                       placeholder="አጭር እና ማራኪ ርዕስ"
                                       className="w-full bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/10 p-3 md:p-4 font-bold outline-none focus:border-yellow-500 transition-colors text-gray-900 dark:text-white"
                                    />
                                 </div>

                                 <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">የምስክረነቱ ዓይነት</label>
                                    <div className="flex flex-wrap gap-2">
                                       {categories.filter(c => c !== 'ሁሉም').map(c => (
                                          <button
                                             key={c}
                                             type="button"
                                             onClick={() => setFormData({ ...formData, category: c })}
                                             className={`px-4 py-2 rounded-full border text-[10px] font-bold uppercase transition-all ${formData.category === c
                                                ? 'bg-yellow-500 border-yellow-500 text-black'
                                                : 'border-gray-200 dark:border-white/10 hover:bg-yellow-500/20'
                                                }`}
                                          >
                                             {c}
                                          </button>
                                       ))}
                                    </div>
                                 </div>

                                 <div className="space-y-2">
                                    <label className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">ሙሉ ታሪክ</label>
                                    <textarea
                                       value={formData.content}
                                       onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                       placeholder="እግዚአብሔር ያደረገለዎትን ድንቅ ነገር በዝርዝር ይጻፉ..."
                                       className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl md:rounded-2xl p-3 md:p-5 font-medium outline-none focus:border-yellow-500 transition-colors h-24 md:h-36 resize-none text-gray-900 dark:text-white"
                                    />
                                 </div>

                                 <div className="flex items-center gap-2 md:gap-3">
                                    <input
                                       type="checkbox"
                                       id="isAnonymous"
                                       checked={formData.isAnonymous}
                                       onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                                       className="w-4 h-4 md:w-5 md:h-5 accent-yellow-500"
                                    />
                                    <label htmlFor="isAnonymous" className="text-xs md:text-sm font-bold italic text-gray-400">በምስጢር ይላክ (Anonymous)</label>
                                 </div>

                                 <button
                                    disabled={isSubmitting}
                                    onClick={async () => {
                                       setIsSubmitting(true)
                                       try {
                                          let token = null;
                                          try {
                                             token = await getToken();
                                          } catch (e) {
                                             console.log("No token available, proceeding as guest");
                                          }

                                          const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://alpha-cms-server.vercel.app';

                                          const response = await fetch(`${API_BASE}/api/testimonies`, {
                                             method: 'POST',
                                             headers: {
                                                'Content-Type': 'application/json',
                                                ...(token && { 'Authorization': `Bearer ${token}` })
                                             },
                                             body: JSON.stringify({
                                                ...formData,
                                                tags: [formData.category],
                                                // Include user details from Clerk so the server can sync if needed
                                                firstName: user?.firstName,
                                                lastName: user?.lastName,
                                                email: user?.primaryEmailAddress?.emailAddress,
                                                profileImageUrl: user?.imageUrl
                                             })
                                          })

                                          const result = await response.json()
                                          if (result.success) {
                                             alert("ምስክርነትዎ በተሳካ ሁኔታ ተልኳል። በሚገባ ታይቶ ይለቀቃል።")
                                             setIsSubmissionOpen(false)
                                             setFormData({ title: '', content: '', category: 'የህይወት ለውጥ', isAnonymous: false })
                                          } else {
                                             alert(`ምስክርነቱን መላክ አልተቻለም: ${result.message || 'ያልታወቀ ስህተት'}`)
                                          }
                                       } catch (err) {
                                          console.error("Submission Error:", err);
                                          alert("ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።");
                                       } finally {
                                          setIsSubmitting(false)
                                       }
                                    }}
                                    className="w-full py-3 md:py-5 bg-black dark:bg-yellow-500 text-white dark:text-black rounded-xl md:rounded-2xl font-black italic uppercase text-sm md:text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 md:gap-4 disabled:opacity-50"
                                 >
                                    {isSubmitting ? 'በመላክ ላይ...' : 'ምስክርነቱን ላክ'} <Send className="w-4 h-4 md:w-5 md:h-5" />
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                  </motion.div>
               </div>
            )}
         </AnimatePresence>

         <Footer />
      </div>
   )
}

export default TestimoniesPage

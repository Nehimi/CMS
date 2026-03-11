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

   const { user, isSignedIn } = useUser()

   // Form State
   const [formData, setFormData] = useState({
      title: '',
      content: '',
      category: 'የህይወት ለውጥ',
      isAnonymous: false,
      image: ''
   })
   const [imagePreview, setImagePreview] = useState(null)
   const [isSubmitting, setIsSubmitting] = useState(false)

   useEffect(() => {
      const fetchTestimonies = async () => {
         try {
            setLoading(true)
            const API_BASE = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || 'http://localhost:5000'
            const response = await fetch(`${API_BASE}/api/testimonies`)
            const result = await response.json()

            if (result.success) {
               setTestimonies(result.data)
               console.log(result.message)
            } else {
               setError(result.message)
               console.log(result.message)
            }
         } catch (err) {
            setError("መረጃውን ማግኘት አልተቻለም። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ።")
            console.log(err)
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
   const videoScale = useTransform(smoothProgress, [0, 0.5], [1, 1.2])
   const heroOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0])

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
      <div className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white selection:bg-yellow-500 selection:text-black transition-colors duration-1000 font-sans overflow-x-hidden">
         <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
         <CinematicBackground />

         <main className="relative z-10 w-full pt-48 md:pt-64">
            <div className="max-w-[1800px] mx-auto px-6 md:px-12">

               {/* Section 1: Editorial Pro Header - Mobile Optimized */}
               <section className="relative mb-32 md:mb-64 group">
                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
                     <div className="max-w-6xl space-y-8 md:space-y-12">
                        <div className="flex items-center gap-4 md:gap-6">
                           <div className="w-12 md:w-16 h-[2px] bg-yellow-500/50" />
                           <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.6em] md:tracking-[1em] text-yellow-600 dark:text-yellow-500">Chronicles of Faith</span>
                        </div>

                        <h1 className="text-[15vw] md:text-[8vw] font-black leading-[0.85] md:leading-[0.75] tracking-tighter uppercase italic text-gray-900 dark:text-white drop-shadow-2xl">
                           የብርሃን <br />
                           <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600">ምስክሮች።</span>
                        </h1>

                        <p className="max-w-4xl text-xl md:text-5xl text-gray-500 dark:text-gray-400 font-medium italic leading-[1.2] md:leading-[1.05] transition-colors border-l-4 border-yellow-500/20 pl-6 md:pl-10">
                           እግዚአብሔር በሰዎች ህይወት ውስጥ እያደረገ ያለውን ድንቅ ስራ የሚያሳዩ፣ <span className="text-gray-900 dark:text-white">ተስፋን የሚያለምልሙ</span> እውነተኛ ታሪኮች።
                        </p>
                     </div>

                     <div className="flex flex-row md:flex-col gap-8 md:gap-12 lg:pb-12 text-left md:text-right overflow-x-auto no-scrollbar pb-4 md:pb-0">
                        {stats.map((s, i) => (
                           <div key={i} className="flex-shrink-0 space-y-1">
                              <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-gray-400 dark:text-gray-600">{s.label}</p>
                              <p className="text-4xl md:text-6xl font-black italic text-gray-900 dark:text-white">{s.value}</p>
                           </div>
                        ))}
                     </div>
                  </div>
               </section>

               {/* Section 2: Pro Interactive Navigator */}
               <section className="sticky top-24 z-50 mb-48">
                  <div className="max-w-6xl mx-auto glass-pro dark:glass-pro-dark p-2 rounded-full border border-gray-100 dark:border-white/5 shadow-4xl flex items-center justify-between backdrop-blur-3xl bg-white/40 dark:bg-black/40 transition-colors">
                     <div className="flex items-center gap-1 overflow-x-auto no-scrollbar px-2">
                        {categories.map(c => (
                           <button
                              key={c}
                              onClick={() => setActiveCategory(c)}
                              className={`px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.3em] transition-all whitespace-nowrap ${activeCategory === c ? 'bg-yellow-500 text-black' : 'text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'
                                 }`}
                           >
                              {c}
                           </button>
                        ))}
                     </div>
                     <div className="hidden md:flex relative group w-[300px] px-2">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-yellow-500/40" />
                        <input
                           type="text"
                           value={searchQuery}
                           onChange={(e) => setSearchQuery(e.target.value)}
                           placeholder="ታሪኮችን ይፈልጉ..."
                           className="w-full bg-gray-100 dark:bg-white/5 border border-transparent focus:border-yellow-500/20 pl-14 pr-6 py-4 rounded-full text-sm font-bold text-gray-900 dark:text-white outline-none transition-all"
                        />
                     </div>
                  </div>
               </section>

               {/* Section 3: High-End Interactive Grid View */}
               <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-64">
                  {filtered.map((story, i) => (
                     <motion.article
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        key={story._id || story.id}
                        className="group relative h-[600px] rounded-[32px] md:rounded-[40px] overflow-hidden border border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-gray-900 shadow-5xl transition-colors"
                     >
                        {/* Background Image / Creative Treatment */}
                        <div className="absolute inset-0">
                           <motion.img
                              style={{ scale: 1.1 }}
                              src={story.image || story.author?.profileImageUrl || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200"}
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-100 transition-all duration-[2000ms] brightness-[0.5] dark:brightness-[0.3]"
                              alt={story.title}
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                        </div>

                        {/* Pro Interface Layer */}
                        <div className="absolute inset-x-6 top-6 flex justify-between items-start z-20">
                           <div className="space-y-3">
                              <div className="px-4 py-1.5 bg-yellow-500 text-black text-[8px] md:text-[9px] font-black uppercase tracking-widest rounded-full inline-block shadow-lg">
                                 {story.tags?.[0] || 'ምስክርነት'}
                              </div>
                              <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-white/70">
                                 <Clock className="w-3 h-3 text-emerald-400" /> {new Date(story.createdAt).toLocaleDateString('am-ET')}
                              </div>
                           </div>
                           <div className="flex gap-2">
                              <button className="w-10 h-10 rounded-full glass dark:glass-dark border border-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all">
                                 <Share2 className="w-4 h-4" />
                              </button>
                           </div>
                        </div>

                        {/* Main Content Area */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 pb-32 z-10">
                           <Quote className="w-8 h-8 md:w-12 md:h-12 text-yellow-500/30 mb-4" />

                           <Link to={`/testimonies/${story._id || story.id}`} className="group/link block">
                              <h4 className="text-[10px] md:text-sm font-black text-yellow-400 dark:text-yellow-500 uppercase tracking-widest mb-3 transition-all group-hover/link:text-white duration-1000 drop-shadow-lg">
                                 {story.title}
                              </h4>

                              <h3 className="text-xl md:text-3xl font-black italic tracking-tighter leading-tight text-white max-w-full mb-4 md:mb-6 drop-shadow-2xl">
                                 <CharacterReveal text={`"${story.content.substring(0, 100)}..."`} />
                              </h3>
                           </Link>

                           <p className="text-[10px] md:text-sm text-gray-300 font-medium italic max-w-full line-clamp-3 transition-all duration-1000 shadow-black drop-shadow-md">
                              {story.content}
                           </p>
                        </div>

                        {/* Fixed Bottom UI */}
                        <div className="absolute inset-x-8 bottom-8 flex items-center justify-between border-t border-white/10 pt-6 z-20">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden border border-yellow-500/20 group-hover:rotate-6 transition-transform shadow-xl">
                                 <img src={story.author?.profileImageUrl || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400"} className="w-full h-full object-cover" />
                              </div>
                              <div className="text-left">
                                 <p className="text-sm md:text-lg font-black italic uppercase text-white drop-shadow-lg">
                                    {story.isAnonymous ? 'የተከበረ ምስክር' : `${story.author?.firstName || ''} ${story.author?.lastName || ''}`}
                                 </p>
                                 <span className="text-[8px] font-bold text-yellow-500 uppercase tracking-widest flex items-center gap-2">
                                    <Heart className="w-3 h-3 fill-current" /> {story.views || 0}
                                 </span>
                              </div>
                           </div>
                           <Link to={`/testimonies/${story._id || story.id}`} className="hidden sm:flex p-3 bg-white text-black rounded-xl hover:bg-yellow-500 transition-all shadow-2xl active:scale-95">
                              <ArrowUpRight className="w-5 h-5" />
                           </Link>
                        </div>
                     </motion.article>
                  ))}
               </section>

               <section className="mb-64">
                  <motion.div
                     whileHover={{ scale: 1.002 }}
                     className="relative rounded-[32px] md:rounded-[48px] bg-gray-50 dark:bg-zinc-900 p-8 md:p-16 lg:p-24 overflow-hidden shadow-2xl group transition-all duration-700"
                  >
                     <div className="absolute inset-0 bg-black/5" />
                     <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-yellow-500/30 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2" />

                     <div className="relative z-10 flex flex-col lg:flex-row items-center gap-24">
                        <div className="flex-1 space-y-8">
                           <div className="inline-flex items-center gap-4 px-6 py-2 bg-black dark:bg-yellow-500 rounded-full text-white dark:text-black text-[10px] font-black uppercase tracking-[0.4em]">
                              ምስክርነት ላኩልን
                           </div>
                           <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-black dark:text-white leading-[0.9] tracking-tighter italic uppercase">
                              የእርስዎ ታሪክ <br /> <span className="text-gray-400 dark:text-gray-500 transition-colors">ቃል ነው።</span>
                           </h2>
                           <p className="text-lg md:text-2xl text-gray-700 dark:text-gray-300 font-medium italic leading-relaxed max-w-2xl transition-colors">
                              የእግዚአብሔር ታማኝነት በህይወትዎ ላይ ያተመው አሻራ ለሌሎች ተስፋ ይሁን። ድምጽዎን ያሰሙ።
                           </p>
                        </div>

                        <div className="flex flex-col gap-6 w-full lg:w-[420px]">
                           <button
                              onClick={() => setIsSubmissionOpen(true)}
                              className="w-full py-6 md:py-8 bg-black dark:bg-white text-white dark:text-black rounded-[20px] md:rounded-[24px] font-black italic uppercase text-xl md:text-2xl hover:bg-yellow-500 hover:text-black transition-all flex items-center justify-center gap-4 group/btn shadow-xl active:scale-95"
                           >
                              <span className="tracking-tighter">ታሪኬን ላክ</span>
                              <PlusCircle className="w-6 h-6 md:w-8 md:h-8 group-hover/btn:rotate-90 transition-transform text-yellow-500" />
                           </button>
                           <div className="p-6 md:p-8 rounded-[24px] md:rounded-[32px] border border-black/5 dark:border-white/5 bg-black/5 dark:bg-white/5 flex items-center gap-4 md:gap-6 backdrop-blur-xl transition-colors">
                              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black dark:bg-yellow-500 flex items-center justify-center flex-shrink-0">
                                 <Target className="w-5 h-5 md:w-6 md:h-6 text-yellow-500 dark:text-black" />
                              </div>
                              <p className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-200 italic leading-snug">
                                 ምስክርነትዎ ለሺዎች የብርሃን ምንጭ ይሆናል።
                              </p>
                           </div>
                        </div>
                     </div>
                  </motion.div>
               </section>

               {/* Section 5: Massively Cinematic Footer Finale */}
               <footer className="pb-32 text-center text-black/5 dark:text-white/5 transition-colors duration-1000">
                  <div className="max-w-4xl mx-auto space-y-12">
                     <p className="text-4xl text-gray-400 dark:text-gray-600 font-medium italic leading-[1.1] transition-colors">
                        የማይቻለው ሲሆን፣ ምስክሮች ይወጣሉ።
                     </p>
                     <div className="w-48 h-[1px] bg-yellow-500/30 mx-auto" />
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
                     className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-[32px] md:rounded-[40px] border border-white/10 shadow-2xl my-auto"
                  >
                     <button
                        onClick={() => setIsSubmissionOpen(false)}
                        className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all z-20"
                     >
                        <X className="w-5 h-5" />
                     </button>

                     <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px] overflow-hidden rounded-[32px] md:rounded-[40px]">
                        {/* Left Side: Visual/Context */}
                        <div className="relative hidden md:block overflow-hidden bg-black">
                           <img
                              src={imagePreview || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800"}
                              className="w-full h-full object-cover opacity-60 grayscale"
                           />
                           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent shadow-inner" />

                           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-6">
                              <label className="cursor-pointer group/upload">
                                 <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => {
                                       const file = e.target.files[0]
                                       if (file) {
                                          const reader = new FileReader()
                                          reader.onloadend = () => {
                                             setImagePreview(reader.result)
                                             setFormData({ ...formData, image: reader.result })
                                          }
                                          reader.readAsDataURL(file)
                                       }
                                    }}
                                 />
                                 <div className="w-24 h-24 rounded-full bg-yellow-500/20 backdrop-blur-3xl border-2 border-yellow-500/50 flex items-center justify-center group-hover/upload:scale-110 group-hover/upload:bg-yellow-500 transition-all">
                                    <Camera className="w-10 h-10 text-yellow-500 group-hover/upload:text-black transition-colors" />
                                 </div>
                                 <p className="mt-4 text-[10px] font-black uppercase tracking-[0.3em] text-white/50 text-center">ፎቶ ይምረጡ</p>
                              </label>
                           </div>

                           <div className="absolute bottom-12 left-12 right-12 space-y-4">
                              <Sparkles className="w-12 h-12 text-yellow-500" />
                              <h2 className="text-4xl font-black italic text-white uppercase leading-tight">ያጋሩን፤ <br /> ሌሎችን ያበርቱ።</h2>
                              <p className="text-gray-400 font-medium">የእግዚአብሔር ስራ በህይወትዎ ላይ ምን ይመስላል? ይህንን ብርሃን ለሌሎች ያጋሩ።</p>
                           </div>
                        </div>

                        {/* Right Side: Form */}
                        <div className="p-8 md:p-12 overflow-y-auto max-h-[80vh] md:max-h-[700px]">
                           <div className="space-y-8">
                              <div className="space-y-2 pr-10">
                                 <h3 className="text-2xl font-black italic uppercase tracking-tighter">ምስክርነትዎን ይላኩ</h3>
                                 <div className="w-12 h-1 bg-yellow-500" />
                              </div>

                              <div className="space-y-6">
                                 <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">ሙሉ ስም</label>
                                    <input type="text" placeholder="ስምዎን እዚህ ይጻፉ" className="w-full bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/10 p-4 font-bold outline-none focus:border-yellow-500 transition-colors text-gray-900 dark:text-white" />
                                 </div>

                                 <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">የምስክርነቱ ርዕስ</label>
                                    <input
                                       type="text"
                                       value={formData.title}
                                       onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                       placeholder="አጭር እና ማራኪ ርዕስ"
                                       className="w-full bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/10 p-4 font-bold outline-none focus:border-yellow-500 transition-colors text-gray-900 dark:text-white"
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
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">ሙሉ ታሪክ</label>
                                    <textarea
                                       value={formData.content}
                                       onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                       placeholder="እግዚአብሔር ያደረገለዎትን ድንቅ ነገር በዝርዝር ይጻፉ..."
                                       className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5 font-medium outline-none focus:border-yellow-500 transition-colors h-36 resize-none text-gray-900 dark:text-white"
                                    />
                                 </div>

                                 <div className="flex items-center gap-3">
                                    <input
                                       type="checkbox"
                                       id="isAnonymous"
                                       checked={formData.isAnonymous}
                                       onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                                       className="w-5 h-5 accent-yellow-500"
                                    />
                                    <label htmlFor="isAnonymous" className="text-sm font-bold italic text-gray-400">በምስጢር ይላክ (Anonymous)</label>
                                 </div>

                                 <button
                                    disabled={isSubmitting || !isSignedIn}
                                    onClick={async () => {
                                       // if (!isSignedIn) return alert("እባክዎ መጀመሪያ ይግቡ (Please sign in first)") // Disabled for TESTING
                                       if (!formData.title || !formData.content) return alert("እባክዎ ሁሉንም መረጃዎች ይሙሉ")

                                       setIsSubmitting(true)
                                       try {
                                          const token = (isSignedIn && window.Clerk.session) ? await window.Clerk.session.getToken() : 'test_token';
                                          const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://alpha-cms-server.vercel.app'; // Fallback to your production server URL

                                          const response = await fetch(`${API_BASE}/api/testimonies`, {
                                             method: 'POST',
                                             headers: {
                                                'Content-Type': 'application/json',
                                                'Authorization': `Bearer ${token}`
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
                                             setFormData({ title: '', content: '', category: 'የህይወት ለውጥ', isAnonymous: false, image: '' })
                                             setImagePreview(null)
                                          } else {
                                             alert(`ምስክርነቱን መላክ አልተቻለም: ${result.message || 'ያልታወቀ ስህተት'}`)
                                          }
                                       } catch (err) {
                                          console.error("Submission Error:", err);
                                          alert("ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ። (Hint: Check image size)");
                                       } finally {
                                          setIsSubmitting(false)
                                       }
                                    }}
                                    className="w-full py-5 bg-black dark:bg-yellow-500 text-white dark:text-black rounded-2xl font-black italic uppercase text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                                 >
                                    {isSubmitting ? 'በመላክ ላይ...' : 'ምስክርነቱን ላክ'} <Send className="w-5 h-5" />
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

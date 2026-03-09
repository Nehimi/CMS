import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Star, 
  Quote, 
  ArrowRight, 
  MessageSquare, 
  Sparkles, 
  Heart, 
  Share2, 
  Bookmark,
  PlusCircle,
  Play,
  CheckCircle2,
  Users,
  Flame,
  Zap
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const TestimoniesPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [activeFilter, setActiveFilter] = useState('ሁሉም')

  const stats = [
    { label: "New Stories Today", value: "24+", icon: Zap },
    { label: "Lives Transformed", value: "10K+", icon: Users },
    { label: "Divine Miracles", value: "500+", icon: Flame },
  ]

  const testimonies = [
    {
      id: 1,
      name: "ቤተልሔም ሰለሞን",
      type: "የህይወት ለውጥ",
      quote: "ጌታ በህይወቴ ያደረገው ነገር ቃላት ሊገልጹት ከሚችሉት በላይ ነው። ከጨለማ ወደ ብርሃን የወጣሁበትን ቀን መቼም አልረሳውም።",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
      views: "1.2k",
      date: "Mar 09, 2026",
      size: "large"
    },
    {
      id: 2,
      name: "ዳንኤል አበበ",
      type: "ፈውስ",
      quote: "ለዓመታት ተስፋ ተቆርጦባቸው የነበሩ ህመሞቼ በጌታ ኃይል ተፈውሰዋል። ዛሬ እሰልፋለሁ ምክንያቱም እግዚአብሔር ታማኝ ነው።",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      views: "850",
      date: "Mar 08, 2026",
      size: "small"
    },
    {
      id: 3,
      name: "ኤልሳቤት ሃይሉ",
      type: "ቤተሰብ",
      quote: "የተበታተነው ቤተሰባችን በጸሎት እና በእግዚአብሔር ጸጋ ተመልሶ አንድ ሆኗል። የሰላም ንጉስ ጌታ ክብር ይግባው!",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
      views: "2.1k",
      date: "Mar 07, 2026",
      size: "small"
    },
    {
      id: 4,
      name: "ዮናስ መኮንን",
      type: "አገልግሎት",
      quote: "በቤተክርስቲያን በጀመርኩት አገልግሎት የህይወት ትርጉም አግኝቻለሁ። እግዚአብሔርን ማገልገል ታላቅ ክብር ነው።",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
      views: "3.4k",
      date: "Mar 05, 2026",
      size: "medium"
    }
  ]

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#080808] selection:bg-yellow-500 selection:text-white transition-colors duration-700 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Immersive Cinematic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-[1200px] bg-gradient-to-b from-yellow-50/30 dark:from-yellow-900/10 via-white dark:via-[#080808] to-transparent transition-colors duration-700" />
         <div className="absolute top-[10%] right-[-10%] w-[1200px] h-[1200px] bg-yellow-100/20 dark:bg-yellow-900/5 blur-[300px] rounded-full animate-pulse" />
         <div className="absolute bottom-[20%] left-[-5%] w-[1000px] h-[1000px] bg-indigo-100/10 dark:bg-indigo-900/5 blur-[250px] rounded-full transition-colors" />
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 dark:opacity-20 pointer-events-none" />
      </div>

      <main className="pt-48 md:pt-72 pb-40">
        <div className="max-w-[1700px] mx-auto px-6 md:px-12">
          
          {/* Pro Editorial Header */}
          <section className="mb-48 relative overflow-hidden p-1">
             <motion.div
               initial={{ opacity: 0, y: 100 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
               className="relative z-10"
             >
                <div className="flex items-center gap-6 mb-16">
                   <Star className="w-10 h-10 text-yellow-500 fill-yellow-500" />
                   <span className="text-[12px] font-black uppercase tracking-[1em] text-yellow-600 dark:text-yellow-400">Transforming Lives Together</span>
                </div>
                
                <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-24">
                   <h1 className="text-8xl md:text-[220px] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.7] uppercase italic select-none">
                      አስደናቂ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 drop-shadow-2xl">ተዓምራት።</span>
                   </h1>
                   
                   <div className="max-w-3xl space-y-12 pb-8">
                      <p className="text-3xl md:text-5xl text-gray-400 dark:text-gray-500 font-medium italic leading-[1.1] transition-colors">
                         ጌታ በሰዎች ህይወት ውስጥ እያደረገ ያለውን ታላቅ ስራ የምንመሰክርበት እና ለሌሎች ተስፋ የምንዘራበት የተቀደሰ መድረክ።
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
                         {stats.map((stat, i) => (
                           <div key={i} className="space-y-4">
                              <p className="text-4xl font-black text-gray-900 dark:text-white italic transition-colors leading-none">{stat.value}</p>
                              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-3 transition-colors">
                                 <stat.icon className="w-4 h-4 text-yellow-500" /> {stat.label}
                              </p>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </motion.div>
             
             {/* Background Text Overlay */}
             <div className="absolute top-0 right-0 text-[400px] font-black text-gray-900/5 dark:text-white/5 leading-none select-none pointer-events-none italic translate-x-1/4 translate-y-[-10%] transition-colors">
                MIRACLES
             </div>
          </section>

          {/* Testimonies Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-64">
             {testimonies.map((story, i) => (
               <motion.div
                 key={story.id}
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className={`group relative rounded-[100px] overflow-hidden border border-gray-100 dark:border-white/5 bg-white dark:bg-white/5 transition-all duration-700 cursor-pointer shadow-xl hover:-translate-y-6 ${
                    story.size === 'large' ? 'md:col-span-8 h-[800px]' : 
                    story.size === 'medium' ? 'md:col-span-7 h-[700px]' : 
                    'md:col-span-4 h-[700px]'
                 }`}
               >
                 <div className="absolute inset-0">
                    <img src={story.image} alt={story.name} className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[3000ms]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/30 to-transparent dark:from-black dark:via-black/50 dark:to-transparent" />
                 </div>

                 <div className="absolute inset-0 p-16 flex flex-col justify-end text-white">
                    <Quote className="w-16 h-16 text-yellow-500 mb-12 opacity-0 group-hover:opacity-100 -translate-x-10 group-hover:translate-x-0 transition-all duration-700" />
                    
                    <div className="inline-flex items-center gap-4 px-8 py-3 bg-yellow-500 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-12 w-fit">
                       {story.type}
                    </div>
                    
                    <p className={`font-black italic uppercase leading-tight mb-12 group-hover:text-yellow-400 transition-colors ${
                       story.size === 'large' ? 'text-4xl md:text-6xl max-w-4xl' : 'text-3xl md:text-4xl'
                    }`}>
                       "{story.quote}"
                    </p>

                    <div className="flex justify-between items-center border-t border-white/10 pt-12">
                       <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-full bg-white dark:bg-yellow-500 flex items-center justify-center font-black italic shadow-2xl text-gray-900 dark:text-white border-4 border-white/20 transition-all">
                             {story.name[0]}
                          </div>
                          <div>
                             <p className="text-xl font-black italic uppercase tracking-wider">{story.name}</p>
                             <p className="text-[10px] font-bold text-yellow-500 uppercase tracking-widest mt-1">{story.date}</p>
                          </div>
                       </div>
                       
                       <div className="flex gap-4">
                          {[Share2, Bookmark].map((Icon, idx) => (
                             <button key={idx} className="w-14 h-14 bg-white/10 backdrop-blur-3xl rounded-3xl flex items-center justify-center border border-white/20 hover:bg-white hover:text-black transition-all">
                                <Icon className="w-6 h-6" />
                             </button>
                          ))}
                       </div>
                    </div>
                 </div>
               </motion.div>
             ))}
          </div>

          {/* Share Your Story - Ultra Cinematic CTA */}
          <section className="relative">
             <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative rounded-[150px] bg-gray-900 dark:bg-white p-32 md:p-64 text-center overflow-hidden transition-colors duration-700 shadow-3xl"
             >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 dark:opacity-5" />
                <div className="absolute top-0 right-0 w-[1400px] h-[1400px] bg-yellow-500/20 blur-[250px] rounded-full translate-x-1/2 -translate-y-1/2 transition-colors" />
                
                <div className="relative z-10 max-w-6xl mx-auto space-y-20">
                   <div className="inline-flex items-center gap-6 px-12 py-5 bg-white/10 dark:bg-black/5 backdrop-blur-3xl rounded-full border border-white/20 dark:border-black/5 text-white dark:text-black text-[12px] font-black uppercase tracking-[0.8em]">
                      <PlusCircle className="w-8 h-8 text-yellow-500" /> Share Your Story
                   </div>
                   <h2 className="text-8xl md:text-[180px] font-black text-white dark:text-black tracking-tighter leading-none mb-12 uppercase italic transition-colors">
                      ምስክርነት <br /> <span className="opacity-40 font-black">ይስጡ።</span>
                   </h2>
                   <p className="text-3xl md:text-5xl text-gray-400 dark:text-gray-500 font-medium italic leading-tight transition-colors">
                      እግዚአብሔር በህይወትዎ ያደረገውን ታላቅ ስራ በመናገር ለሌሎች ተስፋ ይሁኑ። ምስክርነትዎን ለዓለም ያካፍሉ።
                   </p>
                   
                   <div className="flex flex-col md:flex-row gap-16 justify-center items-center pt-16 transition-colors">
                      <button className="group px-24 py-12 bg-yellow-500 text-white rounded-[50px] font-black italic uppercase text-4xl shadow-3xl hover:bg-white hover:text-yellow-600 transition-all active:scale-95 flex items-center gap-8">
                         ምስክርነት ላክ <ArrowRight className="w-12 h-12 group-hover:translate-x-4 transition-transform" />
                      </button>
                      <Link to="/" className="text-2xl font-black text-white dark:text-black uppercase tracking-[0.8em] hover:opacity-60 transition-all transition-colors">
                         BACK TO CORE
                      </Link>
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

export default TestimoniesPage

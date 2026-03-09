import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  ArrowLeft, 
  ArrowRight,
  Heart, 
  Share2, 
  Quote, 
  Clock, 
  Calendar,
  Sparkles,
  Volume2,
  Bookmark,
  MessageCircle,
  Play,
  Target
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const TestimonyDetailPage = () => {
  const { id } = useParams()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  // Mock data - in a real app, this would be fetched from an API
  const testimonies = [
    {
      id: 1,
      name: "ቤተልሔም ሰለሞን",
      type: "የህይወት ለውጥ",
      headline: "ከጨለማው ጉዞ ወደ ብርሃኑ ዓለም።",
      quote: "ከእንግዲህ ሞት አይገዛኝም፤ በጌታ ጸጋ ካገኘሁት ነፃነት የተነሳ ዛሬ በደስታ እዘምራለሁ።",
      content: `
        ለብዙ ዓመታት በጭንቀት እና በተስፋ መቁረጥ ውስጥ ስኖር ነበር። ህይወቴ ትርጉም አጥቶብኝ፣ በጨለማ ውስጥ እንደምጓዝ ሰው ነበርኩ። 
        ነገር ግን ጌታ በምህረቱ ጉብኝት አደረገልኝ። በአንድ ምሽት ወደ ቤተክርስቲያን በሄድኩበት ወቅት፣ ቃሉ ልቤን ነካው። 
        የጌታ ፍቅር እና ሰላም በህይወቴ ነገሰ። ከዚያን ቀን ጀምሮ ህይወቴ ሙሉ በሙሉ ተለወጠ። 
        አሁን እኔ የአዲሱ ህይወት ማረጋገጫ ነኝ። ጌታን ለዘላለም አመሰግነዋለሁ።
      `,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200",
      date: "መጋቢት 2026",
      likes: "1.2k",
      readingTime: "4 min read"
    },
    {
      id: 2,
      name: "ዳንኤል አበበ",
      type: "ፈውስ",
      headline: "ሕክምናው ያቆመበት - የመለኮት እጅ የጀመረበት።",
      quote: "ተስፋ በቆረጠው ህመሜ ላይ ድንቅ ተዓምር ተደረገ፤ ጌታ ፈዋሽ ነው!",
      content: `
        በአካላዊ ህመም ለዓመታት ስሰቃይ ነበር። ብዙ ሆስፒታሎችን ብዞርም ተስፋ የሚሰጠኝ ዶክተር አጥቼ ነበር። 
        ነገር ግን እግዚአብሔር ታማኝ ነው። በአገልጋዮቹ ጸሎት አማካኝነት ሙሉ በሙሉ ፈወሰኝ። 
        ዶክተሮች ያልቻሉትን ጌታ አደረገው። ዛሬ እኔ ጤነኛ ነኝ፤ መሮጥ እና መስራት እችላለሁ። 
        ለጌታ ክብር ይሁን!
      `,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      date: "የካቲት 2026",
      likes: "850",
      readingTime: "3 min read"
    }
  ]

  const story = testimonies.find(t => t.id === parseInt(id)) || testimonies[0]

  return (
    <div className="min-h-screen bg-white dark:bg-[#080808] text-gray-900 dark:text-white transition-colors duration-1000 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute inset-0">
          <img src={story.image} className="w-full h-full object-cover brightness-50" alt="" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#080808]" />
        </motion.div>

        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 flex flex-col justify-end pb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Link to="/testimonies" className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass dark:glass-dark text-xs font-bold uppercase tracking-widest text-white hover:scale-105 transition-all">
              <ArrowLeft className="w-4 h-4" /> ወደ ምስክርነቶች
            </Link>
            
            <div className="flex items-center gap-4">
              <span className="px-4 py-1.5 bg-yellow-500 text-black text-[10px] font-black uppercase tracking-widest rounded-full">{story.type}</span>
              <span className="text-white/60 text-xs font-medium flex items-center gap-2"><Clock className="w-3 h-3" /> {story.readingTime}</span>
            </div>

            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black italic tracking-tighter text-white leading-[0.9] max-w-5xl">
              {story.headline}
            </h1>

            <div className="flex items-center gap-6 pt-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-yellow-500/30">
                <img src={story.image} className="w-full h-full object-cover" alt="" />
              </div>
              <div className="text-left">
                <p className="text-xl font-black text-white italic">{story.name}</p>
                <p className="text-sm font-bold text-yellow-500/80 uppercase tracking-widest">{story.date}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative py-24 px-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main Story Content */}
          <div className="lg:col-span-8 space-y-12">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="relative p-12 rounded-[40px] bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-white/5"
            >
              <Quote className="absolute top-8 left-8 w-16 h-16 text-yellow-500/10" />
              <p className="text-2xl md:text-4xl font-bold italic leading-relaxed text-gray-800 dark:text-gray-200">
                "{story.quote}"
              </p>
            </motion.div>

            <div className="prose prose-2xl dark:prose-invert max-w-none space-y-8 text-xl md:text-2xl leading-relaxed text-gray-600 dark:text-gray-400 font-medium whitespace-pre-line px-4">
              {story.content}
            </div>

            {/* Interaction Footer */}
            <div className="pt-12 border-t border-gray-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-8">
               <div className="flex items-center gap-4">
                  <button className="flex items-center gap-3 px-8 py-4 bg-yellow-500 text-black rounded-full font-black uppercase text-sm hover:scale-105 transition-all shadow-xl shadow-yellow-500/20">
                    <Heart className="w-5 h-5 fill-current" /> {story.likes} ያመሰገኑ
                  </button>
                  <button className="flex items-center gap-3 px-8 py-4 glass dark:glass-dark rounded-full font-black uppercase text-sm hover:bg-gray-100 dark:hover:bg-white/10 transition-all">
                    <Share2 className="w-5 h-5" /> ለወዳጆ ያጋሩ
                  </button>
               </div>
               
               <div className="flex items-center gap-2">
                  {[1, 2, 3].map(i => (
                    <button key={i} className="w-12 h-12 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 hover:text-yellow-500 transition-colors">
                       {i === 1 ? <Bookmark className="w-5 h-5" /> : i === 2 ? <MessageCircle className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                    </button>
                  ))}
               </div>
            </div>
          </div>

          {/* Sidebar / More Stories */}
          <div className="lg:col-span-4 space-y-12">
            <div className="p-8 rounded-[32px] bg-black dark:bg-yellow-500 text-white dark:text-black">
               <Sparkles className="w-10 h-10 mb-6 opacity-50" />
               <h3 className="text-3xl font-black italic mb-4">የእግዚአብሔር ታማኝነት ማለቂያ የለውም።</h3>
               <p className="text-sm font-medium opacity-80 leading-relaxed mb-8">
                 የእርስዎም ምስክርነት ለሌሎች የብርሃን ምንጭ ሊሆን ይችላል። ድምጽዎን በማሰማት ሌሎችን ያበረታቱ።
               </p>
               <Link to="/testimonies" className="inline-flex items-center gap-3 font-black uppercase text-xs tracking-widest border-b-2 border-current pb-2 hover:gap-6 transition-all">
                 ታሪኬን ላክ <ArrowRight className="w-4 h-4" />
               </Link>
            </div>

            <div className="space-y-8">
               <h4 className="text-xl font-black uppercase tracking-widest text-gray-400">ሌሎች ምስክርነቶች</h4>
               {testimonies.filter(t => t.id !== story.id).map(t => (
                  <Link key={t.id} to={`/testimonies/${t.id}`} className="group block space-y-4">
                    <div className="aspect-video rounded-3xl overflow-hidden border border-gray-100 dark:border-white/5">
                      <img src={t.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500">{t.type}</span>
                      <h5 className="text-xl font-bold group-hover:text-yellow-500 transition-colors leading-tight mt-1">{t.headline}</h5>
                    </div>
                  </Link>
               ))}
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  )
}

export default TestimonyDetailPage

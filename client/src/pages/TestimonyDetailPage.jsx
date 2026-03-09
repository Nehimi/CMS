import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Share2,
  Quote,
  Clock,
  Sparkles,
  Bookmark,
  MessageCircle,
  Send,
  User,
  MoreHorizontal
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const TestimonyDetailPage = () => {
  const { id } = useParams()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 150])

  const testimonies = [
    {
      id: 1,
      name: "ቤተልሔም ሰለሞን",
      type: "የህይወት ለውጥ",
      headline: "ከጨለማው ጉዞ ወደ ብርሃኑ ዓለም።",
      quote: "ከእንግዲህ ሞት አይገዛኝም፤ በጌታ ጸጋ ካገኘሁት ነፃነት የተነሳ ዛሬ በደስታ እዘምራለሁ።",
      content: `ለብዙ ዓመታት በጭንቀት እና በተስፋ መቁረጥ ውስጥ ስኖር ነበር። ህይወቴ ትርጉም አጥቶብኝ፣ በጨለማ ውስጥ እንደምጓዝ ሰው ነበርኩ።

ነገር ግን ጌታ በምህረቱ ጉብኝት አደረገልኝ። በአንድ ምሽት ወደ ቤተክርስቲያን በሄድኩበት ወቅት፣ ቃሉ ልቤን ነካው።

የጌታ ፍቅር እና ሰላም በህይወቴ ነገሰ። ከዚያን ቀን ጀምሮ ህይወቴ ሙሉ በሙሉ ተለወጠ።

አሁን እኔ የአዲሱ ህይወት ማረጋገጫ ነኝ። ጌታን ለዘላለም አመሰግነዋለሁ።`,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200",
      date: "መጋቢት 2026",
      likes: "1.2k",
      readingTime: "4 ደቂቃ"
    },
    {
      id: 2,
      name: "ዳንኤል አበበ",
      type: "ፈውስ",
      headline: "ሕክምናው ያቆመበት - የመለኮት እጅ የጀመረበት።",
      quote: "ተስፋ በቆረጠው ህመሜ ላይ ድንቅ ተዓምር ተደረገ፤ ጌታ ፈዋሽ ነው!",
      content: `በአካላዊ ህመም ለዓመታት ስሰቃይ ነበር። ብዙ ሆስፒታሎችን ብዞርም ተስፋ የሚሰጠኝ ዶክተር አጥቼ ነበር።

ነገር ግን እግዚአብሔር ታማኝ ነው። በአገልጋዮቹ ጸሎት አማካኝነት ሙሉ በሙሉ ፈወሰኝ።

ዶክተሮች ያልቻሉትን ጌታ አደረገው። ዛሬ እኔ ጤነኛ ነኝ፤ መሮጥ እና መስራት እችላለሁ።

ለጌታ ክብር ይሁን!`,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      date: "የካቲት 2026",
      likes: "850",
      readingTime: "3 ደቂቃ"
    }
  ]

  const story = testimonies.find(t => t.id === parseInt(id)) || testimonies[0]

  const comments = [
    { name: "ዮናስ ካሳሁን", date: "ከ 2 ሰዓት በፊት", text: "በጣም ድንቅ ምስክርነት ነው! እግዚአብሔር ይመስገን።", avatar: "https://i.pravatar.cc/150?u=yonas" },
    { name: "ሳባ ግርማ", date: "ከ 5 ሰዓት በፊት", text: "ይህ ታሪክ ለኔ ትልቅ ብርታት ሆኖኛል። ተመስገን!", avatar: "https://i.pravatar.cc/150?u=saba" },
    { name: "ሄኖክ ተክሌ", date: "ትናንት", text: "ጌታ በህይወታችን የሚያደርገው ነገር ሁልጊዜም ግሩም ነው።", avatar: "https://i.pravatar.cc/150?u=henok" }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#080808] text-gray-900 dark:text-white transition-colors duration-500 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* ── Hero ── */}
      <section className="relative h-[75vh] w-full overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute inset-0">
          <img src={story.image} className="w-full h-full object-cover brightness-50" alt="" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
        </motion.div>

        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 flex flex-col justify-end pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-5"
          >
            {/* Badges */}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-5 py-2 rounded-full bg-yellow-500 text-black text-[10px] font-black uppercase tracking-widest shadow-lg shadow-yellow-500/30">
                {story.type}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur text-white/70 text-[10px] font-bold uppercase tracking-widest">
                <Clock className="w-3 h-3" /> {story.readingTime}
              </span>
            </div>

            <h1 className="text-3xl md:text-6xl lg:text-7xl font-black italic tracking-tighter text-white leading-[0.9] max-w-5xl">
              {story.headline}
            </h1>

            <div className="flex items-center gap-4 pt-2">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-yellow-500/40 flex-shrink-0">
                <img src={story.image} className="w-full h-full object-cover" alt="" />
              </div>
              <div>
                <p className="text-lg font-black text-white italic">{story.name}</p>
                <p className="text-xs font-bold text-yellow-500/80 uppercase tracking-widest">{story.date}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-20 px-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">

          {/* Main column */}
          <div className="lg:col-span-8 space-y-10">

            {/* Quote block */}
            <div className="relative p-8 md:p-12 rounded-3xl bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-yellow-500/10">
              <Quote className="absolute top-6 left-6 w-10 h-10 text-yellow-500/30" />
              <p className="text-xl md:text-3xl font-bold italic leading-relaxed text-gray-900 dark:text-white pl-2">
                &ldquo;{story.quote}&rdquo;
              </p>
            </div>

            {/* Story body */}
            <div className="text-lg md:text-xl leading-[1.9] text-gray-700 dark:text-gray-200 font-medium whitespace-pre-line space-y-6 px-2">
              {story.content}
            </div>

            {/* Action bar */}
            <div className="pt-8 border-t border-gray-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2.5 px-6 py-3.5 bg-yellow-500 text-black rounded-full font-black uppercase text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-yellow-500/20">
                  <Heart className="w-4 h-4 fill-current" /> {story.likes}
                </button>
                <button className="flex items-center gap-2.5 px-6 py-3.5 border border-gray-200 dark:border-white/10 rounded-full font-black uppercase text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
                  <Share2 className="w-4 h-4" /> ያጋሩ
                </button>
              </div>
              <div className="flex items-center gap-2">
                {[<Bookmark className="w-5 h-5" />, <MessageCircle className="w-5 h-5" />, <Sparkles className="w-5 h-5" />].map((icon, i) => (
                  <button key={i} className="w-11 h-11 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-400 hover:text-yellow-500 hover:border-yellow-500/30 transition-all">
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Comment Section ── */}
            <section className="pt-16 space-y-10 border-t border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-4">
                <h3 className="text-2xl font-black italic text-gray-900 dark:text-white">አስተያየቶች</h3>
                <span className="px-3 py-1.5 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 rounded-full text-xs font-black">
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
                    placeholder="አስተያየትዎን ይጻፉ..."
                    className="w-full bg-white dark:bg-zinc-800 border-2 border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 focus:border-yellow-500 dark:focus:border-yellow-500 rounded-2xl p-5 pr-16 text-base font-medium outline-none transition-all min-h-[130px] resize-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 shadow-sm"
                  />
                  <button className="absolute bottom-4 right-4 p-3 bg-yellow-500 text-black rounded-xl hover:bg-yellow-400 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-yellow-500/30">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Comment list */}
              <div className="space-y-8">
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
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{c.text}</p>
                      <div className="flex gap-5 pt-1">
                        <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-yellow-500 transition-colors">ወደድኩ</button>
                        <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-yellow-500 transition-colors">መልስ</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            <div className="p-8 rounded-[28px] bg-black dark:bg-yellow-500 text-white dark:text-black">
              <Sparkles className="w-8 h-8 mb-5 opacity-60" />
              <h3 className="text-2xl font-black italic mb-3">የእርስዎ ምስክርነት ሌሎችን ይለውጣል።</h3>
              <p className="text-sm font-medium opacity-75 leading-relaxed mb-6">
                ድምጽዎን ያሰሙ — ታሪክዎ ለሌሎች የተስፋ ምንጭ ሊሆን ይችላል።
              </p>
              <Link to="/testimonies" className="inline-flex items-center gap-2 font-black uppercase text-xs tracking-widest border-b-2 border-current pb-1.5 hover:gap-4 transition-all">
                ታሪኬን ላክ <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-6">
              <h4 className="text-sm font-black uppercase tracking-widest text-gray-400">ሌሎች ምስክርነቶች</h4>
              {testimonies.filter(t => t.id !== story.id).map(t => (
                <Link key={t.id} to={`/testimonies/${t.id}`} className="group flex gap-4 items-start">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100 dark:border-white/5">
                    <img src={t.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" />
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-yellow-500">{t.type}</span>
                    <h5 className="text-base font-bold group-hover:text-yellow-500 transition-colors leading-snug mt-0.5 text-gray-900 dark:text-white">{t.headline}</h5>
                    <p className="text-xs text-gray-400 mt-1">{t.date}</p>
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

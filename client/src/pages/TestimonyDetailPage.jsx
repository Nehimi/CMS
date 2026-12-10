import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Heart, Share2, Quote, Clock, Send, User } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const TestimonyDetailPage = () => {
  const { id } = useParams()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <Link to="/testimonies" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
              <ArrowLeft className="w-4 h-4" /> ወደ ምስክርነቶች ተመለስ
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <article className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden shadow-sm">
                <div className="aspect-video bg-gray-100 dark:bg-zinc-800 overflow-hidden">
                  <img src={story.image} alt={story.headline} className="w-full h-full object-cover" />
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 font-medium">
                      {story.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-gray-500 dark:text-gray-400">
                      <Clock className="w-3.5 h-3.5" /> {story.readingTime}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">{story.date}</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-snug">
                    {story.headline}
                  </h1>

                  <div className="flex items-center gap-3 pb-6 border-b border-gray-100 dark:border-zinc-800">
                    <img src={story.image} alt={story.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{story.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">ምስክር</p>
                    </div>
                  </div>

                  <blockquote className="p-5 rounded-lg bg-gray-50 dark:bg-zinc-950 border-l-4 border-indigo-600 text-gray-800 dark:text-gray-200 font-medium flex gap-3">
                    <Quote className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>"{story.quote}"</span>
                  </blockquote>

                  <div className="text-base leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line">
                    {story.content}
                  </div>

                  <div className="pt-6 border-t border-gray-100 dark:border-zinc-800 flex items-center gap-3">
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors">
                      <Heart className="w-4 h-4 fill-current" /> {story.likes}
                    </button>
                    <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-zinc-700 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                      <Share2 className="w-4 h-4" /> ያጋሩ
                    </button>
                  </div>
                </div>
              </article>

              {/* Comments */}
              <section className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  አስተያየቶች ({comments.length})
                </h2>

                <div className="flex gap-3 mb-6">
                  <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <textarea
                      placeholder="አስተያየትዎን ይጻፉ..."
                      rows={3}
                      className="w-full p-3 rounded-lg bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 text-sm outline-none focus:border-indigo-500 resize-none"
                    />
                    <div className="mt-2 flex justify-end">
                      <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg inline-flex items-center gap-1.5">
                        <Send className="w-3.5 h-3.5" /> ላክ
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {comments.map((c, idx) => (
                    <div key={idx} className="flex gap-3">
                      <img src={c.avatar} alt={c.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">{c.name}</span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{c.date}</span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-indigo-600 rounded-xl p-6 text-white space-y-3">
                <h3 className="text-lg font-bold">የእርስዎ ምስክርነት ሌሎችን ይለውጣል</h3>
                <p className="text-sm text-indigo-100">
                  ድምጽዎን ያሰሙ — ታሪክዎ ለሌሎች የተስፋ ምንጭ ሊሆን ይችላል።
                </p>
                <Link
                  to="/testimonies"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors"
                >
                  ታሪኬን ላክ <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 space-y-4">
                <h4 className="text-base font-semibold text-gray-900 dark:text-white">ሌሎች ምስክርነቶች</h4>
                <div className="space-y-4">
                  {testimonies.filter(t => t.id !== story.id).map(t => (
                    <Link key={t.id} to={`/testimonies/${t.id}`} className="flex gap-3 items-start group">
                      <img src={t.image} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" />
                      <div>
                        <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">{t.type}</span>
                        <h5 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 line-clamp-2">{t.headline}</h5>
                        <p className="text-xs text-gray-500 mt-0.5">{t.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default TestimonyDetailPage

import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Play, Share2, Download, Heart, ChevronLeft, Calendar, Clock, FileText, ArrowRight, Eye } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const SermonPlayPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [liked, setLiked] = useState(false)

  const sermons = [
    {
      id: 1,
      title: "የማይታለፍ አጥር",
      preacher: "ነቢይ ዮናታን አክሊሉ",
      date: "Mar 10, 2026",
      category: "የእሁድ ፕሮግራም",
      image: "https://i.imgur.com/1biXeTs.jpeg",
      duration: "45:20",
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
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <button
              onClick={() => navigate('/sermons')}
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <ChevronLeft className="w-4 h-4" /> ወደ ስብከቶች ተመለስ
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Video Area */}
            <div className="lg:col-span-8 space-y-6">
              <div className="aspect-video rounded-xl overflow-hidden bg-black border border-gray-200 dark:border-zinc-800 shadow-sm">
                <iframe
                  className="w-full h-full"
                  src={sermon.videoUrl}
                  title={sermon.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-gray-100 dark:border-zinc-800">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-medium mb-2">
                      {sermon.category}
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                      {sermon.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
                      <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {sermon.date}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {sermon.duration}</span>
                      <span className="inline-flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {sermon.views}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLiked(!liked)}
                      className={`p-2.5 rounded-lg border transition-colors ${
                        liked
                          ? 'bg-red-50 border-red-200 text-red-600 dark:bg-red-950/40 dark:border-red-900'
                          : 'border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                    </button>
                    <button className="p-2.5 rounded-lg border border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors">
                      <Download className="w-4 h-4" /> አውርድ
                    </button>
                  </div>
                </div>

                <div className="pt-5 space-y-6">
                  <div>
                    <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-2">ስለ ስብከቱ</h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{sermon.desc}</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> የስብከት ነጥቦች
                      </h2>
                    </div>
                    <ul className="space-y-2">
                      {sermon.notes.map((note, i) => (
                        <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 text-sm text-gray-700 dark:text-gray-300">
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">{i + 1}.</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Comments */}
              <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
                  የአድማጮች አስተያየት
                </h3>
                <textarea
                  placeholder="አስተያየትዎን ወይም ምስክርነትዎን እዚህ ይጻፉ..."
                  rows={3}
                  className="w-full p-3 rounded-lg bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 text-sm text-gray-900 dark:text-white outline-none focus:border-indigo-500 resize-none"
                />
                <div className="mt-3 flex justify-end">
                  <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors">
                    አስተያየት ይላኩ
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 text-center">
                <img
                  src={sermon.image}
                  alt={sermon.preacher}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-3 border border-gray-200 dark:border-zinc-700"
                />
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mb-1">ሰባኪ</p>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{sermon.preacher}</h3>
                <button className="w-full py-2 rounded-lg border border-gray-300 dark:border-zinc-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                  ተከታተል
                </button>
              </div>

              <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">ተዛማጅ ስብከቶች</h3>
                  <Link to="/sermons" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1">
                    ሁሉንም <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="space-y-3">
                  {relatedSermons.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => navigate(`/sermons/play/${rel.id}`)}
                      className="flex gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800/60 cursor-pointer transition-colors"
                    >
                      <div className="relative w-24 aspect-video rounded-md overflow-hidden shrink-0 bg-gray-100 dark:bg-zinc-800">
                        <img src={rel.image} alt={rel.title} className="w-full h-full object-cover object-top" />
                        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-white" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">{rel.title}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{rel.preacher}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-indigo-600 rounded-xl p-6 text-white space-y-3">
                <h4 className="text-lg font-bold">አገልግሎቱን በስጦታዎ ይደግፉ</h4>
                <p className="text-sm text-indigo-100">የወንጌልን ስራ ለማስፋፋት የበኩልዎን አስተዋጽኦ ያድርጉ።</p>
                <button
                  onClick={() => navigate('/offerings')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors"
                >
                  ይሳተፉ <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default SermonPlayPage

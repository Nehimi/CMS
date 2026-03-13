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
  ArrowRight,
  Heart,
  Eye,
  TrendingUp,
  Facebook,
  Twitter,
  Linkedin,
  Copy,
  ThumbsUp,
  Star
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
      category: "ስልጠና",
      title: "ለወጣቶች የሚሰጠው የክህሎት ማበልጸጊያ ስልጠና ተጀመረ",
      content: `ማዕከሉ በህንፃው ውስጥ ባዘጋጀው ዘመናዊ ክፍል ለወጣቶች የቴክኖሎጂ እና የመንፈሳዊ ህይወት ስልጠና መስጠት ጀምሯል።

ይህ ስልጠና ወጣቶችን በዘመናዊ ቴክኖሎጂ እንዲያውቁ እና በመንፈሳዊ ህይወታቸው እንዲሳደጉ ይረዳቸዋል። በማዕከሉ የሚሰጡት ትምህርቶች ለወጣቶች በጣም ጠቃሚ ናቸው።`,
      date: "Mar 08, 2026",
      image: "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/546103461_1146420504043326_8434275950020022883_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEOY6ulJnYL0iQOiGV93e05LlA4PiOeBvMuUDg-I54G8_vVETDsejOK237WDn1o4-bUcEL1e6pBpG38ZoQByvIl&_nc_ohc=Wf0_sX-Ir1EQ7kNvwH2Jmap&_nc_oc=AdlhbS2oRVSZq2kEgLMO3kupDMkJ-pZWIAWXOBCix6331ioiLfUznN43C_QPNlfYgbE&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=s_6z1zViHwXqmR_nWLZnOQ&_nc_ss=8&oh=00_Afxo8dBOpwFidUKkz0V3X9RVA2Bf2Hy9DO3e2oaB6wvazQ&oe=69BA1D71",
      author: "የወጣቶች አገልግሎት",
      readTime: "2 min",
      views: "850"
    },
    {
      id: 3,
      category: "መርሃ-ግብር",
      title: "የወጣቶች የጸሎት ምሽት ልዩ መርሃ-ግብር",
      content: `በሚመጣው የወጣቶች አገልግሎት እና ጸሎት ልዩ የሆነ የምስጋና እና የጸሎት ምሽት ተዘጋጅቷል። 

ይህ ምሽት በእግዚአብሔር ፊት ጊዜን ለማሳለፍ፣ ለመጸለይ እና በቃሉ ለመታነፅ ልዩ እድል ነው። ሁሉም ወጣቶች በዚህ የጸጋ ጊዜ እንዲካፈሉ ተጋብዘዋል።`,
      date: "Mar 07, 2026",
      image: "https://z-p3-scontent.fadd1-1.fna.fbcdn.net/v/t39.30808-6/651275746_122103621051261629_2761068081207510669_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFOESRI5GjLEKxMuOOrFbDFWlme2t_uqzxaWZ7a3-6rPFhcNSdfZYRiMmFHzwmAlqzCFJKKauIaHSqPqZ5mh9GM&_nc_ohc=F8guDpkMpZcQ7kNvwHwGNQc&_nc_oc=Adl54-KyIybmShp19AUMHceFDBoeHQgbVP6Q0M5gD_y_aYPZbcJfFqhyuCPGhW-6MwM&_nc_zt=23&_nc_ht=z-p3-scontent.fadd1-1.fna&_nc_gid=-aCF19UXpFHdEECh32dk2g&_nc_ss=8&oh=00_AfyHw7tEdFnGsSXIRKiSL3LtxQiHuRMNeoV5ohTabwjUPw&oe=69BA18A8",
      author: "የወጣቶች ዘርፍ",
      readTime: "4 min",
      views: "2.1k"
    },
    {
      id: 4,
      category: "ቤተክርስቲያን",
      title: "የአካባቢያችንን የቴክኖሎጂ ተጠቃሚነት ለማሳደግ የሚረዳው የዲጂታል አገልግሎት ማዕከል ግንባታ በከፍተኛ ፍጥነት እየተከናወነ ይገኛል። በቅርቡ ተጠናቆ ለአገልግሎት ክፍት ይሆናል።",
      content: `የዘመኑን ቴክኖሎጂ በመጠቀም ወንጌልን ለዓለም ለማድረስ የተቋቋመው ማዕከላችን ስራውን ለመጀመር በመጨረሻው ምዕራፍ ላይ ይገኛል። 

በዚህ ማዕከል አማካኝነት በርካታ መንፈሳዊ ትምህርቶች፣ ስልጠናዎች እና ምስክርነቶች በመላው አለም ለሚገኙ ምእመናን በዲጂታል መንገድ ይደርሳሉ። ይህ ቴክኖሎጂ ወንጌልን በፍጥነት ለማዳረስ ትልቅ አስተዋፅኦ ይኖረዋል።`,
      date: "Mar 05, 2026",
      image: "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/649049934_1285164960168879_1558058704694922733_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFOzND4Ga4axEbko9d_3EYTzsXtXSw5lobOxe1dLDmWhvLaSrJdZ6QJLtf8srzOIb9eLrhnt__LRpDeS5tDFSJr&_nc_ohc=gAFJvxWYoRoQ7kNvwE1MdQ9&_nc_oc=Admc-Xb089aZm4qmyV-Gk_hzMfqVG58p7pb6OlkZK1oCWpp6ZCJ95rFI00OU5zrk7jI&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=kR9CynVnPWfPGQN_aXBkXA&_nc_ss=8&oh=00_AfwXCjok1Yh0DnhtRIFoCnc5gT_ssf4nMfw7drcR2FnC_w&oe=69BA2A85",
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
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Clean Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/news" className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to News</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Professional Hero Section */}
      <section className="relative">
        <div className="relative h-[70vh] max-h-[800px] overflow-hidden">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          {/* Floating Content Card */}
          <div className="absolute bottom-0 left-0 right-0">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
              <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 md:p-10">
                {/* Category Badge */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold shadow-lg">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{article.views} views</span>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
                  {article.title}
                </h1>

                {/* Author Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-xl font-bold text-white">
                          {article.author[0]}
                        </span>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white text-lg">{article.author}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {article.date}
                      </p>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all hover:scale-105">
                      <Bookmark className="w-5 h-5" />
                    </button>
                    <button className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all hover:scale-105">
                      <Share2 className="w-5 h-5" />
                    </button>
                    <button className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transition-all hover:scale-105">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Article Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <article className="prose prose-xl dark:prose-invert max-w-none">
          <div className="text-xl leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line font-serif">
            {article.content}
          </div>
        </article>

        {/* Reading Progress Bar */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Reading Progress</h3>
            <span className="text-sm text-gray-600 dark:text-gray-400">100% Complete</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full" style={{width: '100%'}}></div>
          </div>
        </div>

        {/* Professional Image Gallery */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gallery</h2>
            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors flex items-center gap-2 font-medium">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="group relative aspect-video rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <img 
                  src={img} 
                  alt={`Gallery image ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-semibold">Image {idx + 1}</p>
                    <p className="text-white/80 text-sm">Click to view details</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Tags */}
        <div className="mt-16">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Tags</h3>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-800 rounded-full text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors cursor-pointer">
              #{article.category}
            </span>
            <span className="px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 rounded-full text-sm font-medium text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors cursor-pointer">
              #ዜና
            </span>
            <span className="px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 rounded-full text-sm font-medium text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors cursor-pointer">
              #ቤተክርስቲያን
            </span>
          </div>
        </div>
      </main>

      {/* Professional Author Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-3xl p-8 md:p-12 border border-gray-200 dark:border-gray-700">
          <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl">
                <span className="text-4xl font-bold text-white">
                  {article.author[0]}
                </span>
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-gray-900 flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="text-center lg:text-left flex-1">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{article.author}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg leading-relaxed">
                ይህ ጸሐፊ በቤተክርስቲያናችን ዙሪያ ያሉትን አዳዲስ ክንውኖች፣ ምስክርነቶች እና ታላላቅ መርሃ-ግብሮችን ለደእንተ በማድረስ የረጅም ጊዜ ልምድ አለው።
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 font-semibold">
                  View More Articles
                </button>
                <button className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all font-semibold">
                  Follow Author
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-4 text-center">
              <div className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">127</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Articles</p>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">12.5k</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Followers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Related Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Related Articles</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover more stories and insights from our community
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedNews.map((news) => (
            <article key={news.id} className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <Link to={`/news/${news.id}`} className="block">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {news.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {news.date}
                    </span>
                    <span className="text-gray-300 dark:text-gray-600">•</span>
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>{news.readTime}</span>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-lg line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
                    {news.content.substring(0, 120)}...
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {news.author[0]}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{news.author}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/news" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 font-semibold">
            View All Articles <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Professional Comments Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-xl">
          <div className="p-8 md:p-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Community Discussion</h2>
                <p className="text-gray-600 dark:text-gray-400">Join the conversation with {comments.length} comments</p>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-gray-400" />
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">{comments.length}</span>
              </div>
            </div>

            {/* Enhanced Comment Form */}
            <div className="mb-12">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <textarea
                      placeholder="Share your thoughts and insights..."
                      className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 text-lg"
                      rows={4}
                    />
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          <ImageIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          <Star className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </button>
                      </div>
                      <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 font-semibold">
                        <Send className="w-4 h-4 inline mr-2" />
                        Post Comment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                  <div className="flex gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        <img src={comment.avatar} className="w-full h-full object-cover" alt={comment.name} />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white text-lg">{comment.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {comment.date}
                          </p>
                        </div>
                        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">{comment.text}</p>
                      <div className="flex items-center gap-6">
                        <button className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          <ThumbsUp className="w-4 h-4" />
                          <span>Like</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          <MessageCircle className="w-4 h-4" />
                          <span>Reply</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          <Share2 className="w-4 h-4" />
                          <span>Share</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More Comments */}
            <div className="text-center mt-8">
              <button className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all font-semibold">
                Load More Comments
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default NewsDetailPage

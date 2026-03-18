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
      image: "https://i.imgur.com/LQhpGKS.jpeg",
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
      image: "https://i.imgur.com/2Dc5RVd.jpeg",
      author: "የወጣቶች ዘርፍ",
      readTime: "4 min",
      views: "2.1k"
    },
    {
      id: 4,
      category: "ቤተክርስቲያን",
      title: "በታላቅ አምልኮ እና ምስጋና የተከናወነ ልዩ የአምልኮ እና የጸሎት ምሽት",
      content: `ከሁለት ቀናት በፊት በማዕከላችን የተከናወነው ልዩ የአምልኮ ጊዜ በብዙ በረከት እና የምስጋና ስግደት የተሞላ ድንቅ ቆይታ ነበር። 

በእግዚአብሔር ፊት ጊዜን ለማሳለፍ፣ ለመጸለይ እና በቃሉ ለመታነፅ ልዩ እድል ነበር። ሁሉም ወጣት እና አገልጋይ በዚህ የጸጋ ጊዜ በንቃት ተሳትፏል።`,
      date: "ከሁለት ቀን በፊት",
      image: "https://i.imgur.com/4OR7Exg.jpeg",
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
    },
    {
      id: 6,
      category: "መንፈሳዊ ህይወት",
      title: "በልባዊ አምልኮ እና በምልጃ የተሞላ ድንቅ ቆይታ",
      content: `ዕድሜና ጾታ ሳይለይ መላው ማህበረሰብ በአንድነት ተሰብስቦ የእግዚአብሔርን ፊት የፈለገበትና በመለኮታዊ ኃይል የታደሰበት ልዩ የአምልኮ ጊዜ ነበር።

በዚህ የልባዊ አምልኮ ጊዜ፣ ሁሉሉን በመገንባት የተሳተፉትን ሰዎታት እግዚአብሔር በፍቅር አሳደግናል። በአማኛውም ጊዜ የተለመደው መንፈሳዊ ስግኅ ለብዙሃን እድሜዎች መሰደጥ ጀመረ።`,
      date: "መጋቢት 04, 2018",
      image: "https://i.imgur.com/RKJKZfF.jpeg",
      author: "የሚዲያ ክፍል",
      readTime: "4 min",
      views: "1,240"
    },
    {
      id: 7,
      category: "ልዩ መርሃ-ግብር",
      title: "የምስጋና እና የክብር ምሽት በደመቀ ሁኔታ ተከበረ",
      content: `በዝማሬ እና በቃል የታጀበው ልዩ ፕሮግራማችን እጅግ በረከት የሞላችን እና የለጣቶች ተሳትፎ የታየበት ነበር።

በዝማሬ እና በቃል የታጀበው ልዩ ፕሮግራማችን እጅግ በረከት የሞላችን እና የለጣቶች ተሳትፎ የታየበት ነበር።`,
      date: "መጋቢት 05, 2026",
      image: "https://imgur.com/83XEqX1",
      author: "የሚዲያ ክፍል",
      readTime: "5 min",
      views: "1,850"
    },
    {
      id: 8,
      category: "ትምህርት",
      title: "ራዕይን መከተልና በትውልድ ላይ ተፅዕኖ መፍጠር",
      content: `ራዕይ የነገው ማንነታችን መነጽር ነው። በዚህ ልዩ የትምህርት መርሃ-ግብር ላይ ባለራዕዩ መሪ መጋቢ (ፓስተር) ለአገልግሎታችን እና ለማህበረሰባችን ያለውን ትልቅ ራዕይ አጋርተዋል። ትውልድን በወንጌልና በቴክኖሎጂ የማነጽ ጉዟችን የዚሁ ትልቅ ራዕይ አካል ሲሆን፣ እያንዳንዱ አማኝ የራሱን ድርሻ እንዲወጣ ጥሪ ቀርቧል።`,
      date: "መጋቢት 04, 2026",
      image: "https://i.imgur.com/lnMY61P.jpeg",
      author: "የአመራር ዘርፍ",
      readTime: "7 min",
      views: "2.8k"
    }
  ]

  const article = newsItems.find(n => n.id === parseInt(id)) || newsItems[0]

  const relatedNews = newsItems.filter(n => n.id !== article.id).slice(0, 3)

  const galleryImages = [
    "https://imgur.com/WN2E9M0.jpeg",
    "https://imgur.com/UWkPW73.jpeg",
    "https://imgur.com/r9acn25.jpeg"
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

      {/* Modern Hero Section */}
      <section className="relative">
        <div className="relative h-auto md:h-[600px] overflow-hidden bg-gray-100 dark:bg-gray-900">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-contain max-h-[600px]"
            onError={(e) => {
              console.error('Image failed to load:', article.image);
              console.log('Article ID:', article.id);
              console.log('Article title:', article.title);
              // Try a fallback image
              e.target.src = 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1200';
            }}
            onLoad={() => {
              console.log('Image loaded successfully:', article.image);
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="relative -mt-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-6 md:p-8">
            {/* Category and Metadata */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium">
                {article.category}
              </span>
              <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{article.readTime}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                <Eye className="w-4 h-4" />
                <span>{article.views} views</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Author Info */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-gray-600 dark:text-gray-300">
                  {article.author[0]}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{article.author}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {article.date}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <div className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {article.content}
          </div>
        </article>

        {/* Image Gallery */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="aspect-video rounded-lg overflow-hidden">
                <img
                  src={img}
                  alt={`Gallery image ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="mt-12 flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300">
            #{article.category}
          </span>
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300">
            #ዜና
          </span>
          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-700 dark:text-gray-300">
            #ቤተክርስቲያን
          </span>
        </div>
      </main>

      {/* Author Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
            <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-semibold text-gray-600 dark:text-gray-300">
                {article.author[0]}
              </span>
            </div>
            <div className="text-center md:text-left flex-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{article.author}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                ይህ ጸሐፊ በቤተክርስቲያናችን ዙሪያ ያሉትን አዳዲስ ክንውኖች፣ ምስክርነቶች እና ታላላቅ መርሃ-ግብሮችን ለደእንተ በማድረስ የረጅም ጊዜ ልምድ አለው።
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  View More Articles
                </button>
                <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  Follow Author
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Related Articles</h2>
          <Link to="/news" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors flex items-center gap-1">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedNews.map((news) => (
            <article key={news.id} className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-shadow">
              <Link to={`/news/${news.id}`} className="block">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {news.category}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {news.date}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {news.content.substring(0, 100)}...
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Comments Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Comments ({comments.length})
          </h2>

          {/* Comment Form */}
          <div className="mb-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </div>
              <div className="flex-1">
                <textarea
                  placeholder="Share your thoughts..."
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800"
                  rows={3}
                />
                <div className="mt-2 flex justify-end">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Send className="w-4 h-4 inline mr-2" />
                    Post Comment
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.map((comment, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <img src={comment.avatar} className="w-full h-full object-cover" alt={comment.name} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{comment.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{comment.date}</p>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">{comment.text}</p>
                  <div className="mt-2 flex gap-4">
                    <button className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                      <ThumbsUp className="w-4 h-4 inline mr-1" />
                      Like
                    </button>
                    <button className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default NewsDetailPage

import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Share2,
  Search,
  Bookmark,
  TrendingUp,
  Clock,
  Calendar,
  Eye,
  ArrowRight,
  Zap,
  Globe,
  Bell,
  MessageCircle,
  Hash,
  Activity,
  Star,
  Sparkles
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const NewsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [activeCategory, setActiveCategory] = useState('ሁሉም')
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const categories = ['ሁሉም', 'ምስክርነት', 'ቤተክርስቲያን', 'መርሃ-ግብር', 'አለም-አቀፍ', 'ትምህርት']

  const newsItems = [
    {
      id: 1,
      category: "ምስክርነት",
      title: "በእምነት የተገኘው ታላቅ የህይወት መታደስ",
      excerpt: "ከዓመታት ስቃይ በኋላ በጌታ ጸጋ ያገኘሁት ነፃነት እና ሰላም ለሌሎችም ተስፋ እንዲሆን እመሰክራለሁ።",
      date: "Mar 09, 2026",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200",
      author: "ይሳቅ ደሳለኝ",
      size: "featured", // Extra Large
      readTime: "5 min",
      views: "1.2k"
    },
    {
      id: 2,
      category: "ስልጠና",
      title: "ለወጣቶች የሚሰጠው የክህሎት ማበልጸጊያ ስልጠና ተጀመረ",
      excerpt: "ማዕከሉ በህንፃው ውስጥ ባዘጋጀው ዘመናዊ ክፍል ለወጣቶች የቴክኖሎጂ እና የመንፈሳዊ ህይወት ስልጠና መስጠት ጀምሯል።",
      date: "Mar 08, 2026",
      image: "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/546103461_1146420504043326_8434275950020022883_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEOY6ulJnYL0iQOiGV93e05LlA4PiOeBvMuUDg-I54G8_vVETDsejOK237WDn1o4-bUcEL1e6pBpG38ZoQByvIl&_nc_ohc=Wf0_sX-Ir1EQ7kNvwH2Jmap&_nc_oc=AdlhbS2oRVSZq2kEgLMO3kupDMkJ-pZWIAWXOBCix6331ioiLfUznN43C_QPNlfYgbE&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=s_6z1zViHwXqmR_nWLZnOQ&_nc_ss=8&oh=00_Afxo8dBOpwFidUKkz0V3X9RVA2Bf2Hy9DO3e2oaB6wvazQ&oe=69BA1D71",
      author: "የወጣቶች አገልግሎት",
      size: "portrait",
      readTime: "2 min",
      views: "850"
    },
    {
      id: 3,
      category: "መርሃ-ግብር",
      title: "የወጣቶች የጸሎት ምሽት ልዩ መርሃ-ግብር",
      excerpt: "በሚመጣው የወጣቶች አገልግሎት እና ጸሎት ልዩ የሆነ የምስጋና እና የጸሎት ምሽት ተዘጋጅቷል።",
      date: "Mar 07, 2026",
      image: "https://z-p3-scontent.fadd1-1.fna.fbcdn.net/v/t39.30808-6/651275746_122103621051261629_2761068081207510669_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFOESRI5GjLEKxMuOOrFbDFWlme2t_uqzxaWZ7a3-6rPFhcNSdfZYRiMmFHzwmAlqzCFJKKauIaHSqPqZ5mh9GM&_nc_ohc=F8guDpkMpZcQ7kNvwHwGNQc&_nc_oc=Adl54-KyIybmShp19AUMHceFDBoeHQgbVP6Q0M5gD_y_aYPZbcJfFqhyuCPGhW-6MwM&_nc_zt=23&_nc_ht=z-p3-scontent.fadd1-1.fna&_nc_gid=-aCF19UXpFHdEECh32dk2g&_nc_ss=8&oh=00_AfyHw7tEdFnGsSXIRKiSL3LtxQiHuRMNeoV5ohTabwjUPw&oe=69BA18A8",
      author: "የወጣቶች ዘርፍ",
      size: "landscape",
      readTime: "4 min",
      views: "2.1k"
    },
    {
      id: 4,
      category: "ቤተክርስቲያን",
      title: "የአካባቢያችንን የቴክኖሎጂ ተጠቃሚነት ለማሳደግ የሚረዳው የዲጂታል አገልግሎት ማዕከል ግንባታ በከፍተኛ ፍጥነት እየተከናወነ ይገኛል። በቅርቡ ተጠናቆ ለአገልግሎት ክፍት ይሆናል።",
      excerpt: "የዘመኑን ቴክኖሎጂ በመጠቀም ወንጌልን ለዓለም ለማድረስ የተቋቋመው ማዕከላችን ስራውን ለመጀመር በመጨረሻው ምዕራፍ ላይ ይገኛል።",
      date: "Mar 05, 2026",
      image: "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/649049934_1285164960168879_1558058704694922733_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeFOzND4Ga4axEbko9d_3EYTzsXtXSw5lobOxe1dLDmWhvLaSrJdZ6QJLtf8srzOIb9eLrhnt__LRpDeS5tDFSJr&_nc_ohc=gAFJvxWYoRoQ7kNvwE1MdQ9&_nc_oc=Admc-Xb089aZm4qmyV-Gk_hzMfqVG58p7pb6OlkZK1oCWpp6ZCJ95rFI00OU5zrk7jI&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=kR9CynVnPWfPGQN_aXBkXA&_nc_ss=8&oh=00_AfwXCjok1Yh0DnhtRIFoCnc5gT_ssf4nMfw7drcR2FnC_w&oe=69BA2A85",
      author: "ቴክኖሎጂ ክፍል",
      size: "standard",
      readTime: "6 min",
      views: "3.4k"
    },
    {
      id: 5,
      category: "ትምህርት",
      title: "የመጽሐፍ ቅዱስ ጥናት ስልጠና",
      excerpt: "ለአዳዲስ አማኞች የተዘጋጀ መሰረታዊ የክርስቲያን ህይወት ስልጠና በቅርቡ ይጀምራል።",
      date: "Mar 04, 2026",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1000",
      author: "ትምህርት ዘርፍ",
      size: "standard",
      readTime: "8 min",
      views: "920"
    },
    {
      id: 6,
      category: "መንፈሳዊ ህይወት",
      title: "በልባዊ አምልኮ እና በምልጃ የተሞላ ድንቅ ቆይታ",
      excerpt: "ዕድሜና ጾታ ሳይለይ መላው ማህበረሰብ በአንድነት ተሰብስቦ የእግዚአብሔርን ፊት የፈለገበትና በመለኮታዊ ኃይል የታደሰበት ልዩ የአምልኮ ጊዜ ነበር።",
      date: "መጋቢት 04, 2018",
      image: "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/517098430_1098557355496308_2072175900409964977_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeE05K2cRlqzLm1d6K9UUATjDV9-stXLQkkNX36y1ctCSZ0tLFA0ItRnph9S6HAlToh1oMWjNB2oB-sknhSnBrAf&_nc_ohc=uszCZkAxS68Q7kNvwEfE-Tq&_nc_oc=AdnryZJ31jZIlJBcyzoc5KJ-5mB2OmPg3wdAFVffDsZR5W6UGBEb0W8ywknG60RdS6Q&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=TzhwMArLAgx3rjZoVPrzRw&_nc_ss=8&oh=00_Afw_o2vWjq9bMiA339xsk875cFNqKffoj-cnayMcds3wTg&oe=69BA1F86",
      author: "የሚዲያ ክፍል",
      size: "landscape",
      readTime: "4 min",
      views: "1,240",
      details: {
        location: "ጊዜያዊ የአምልኮ ድንኳን (ከዶንሶ ትምህርት ቤት ወረድ ብሎ)",
        event: "የሳምንታዊ የጸሎት እና የምልጃ መርሃ-ግብር",

      }
    },
    {
      id: 7,
      category: "ልዩ መርሃ-ግብር",
      title: "የምስጋና እና የክብር ምሽት በደመቀ ሁኔታ ተከበረ",
      excerpt: "በዝማሬ እና በቃል የታጀበው ልዩ ፕሮግራማችን እጅግ በረከት የሞላበት እና የወጣቶች ተሳትፎ በላቀ ሁኔታ የታየበት ነበር።",
      content: `በሆሳዕና አማሮ ከለ አካባቢ በሚገኘው ማዕከላችን የተካሄደው ይህ ልዩ የምስጋና ፕሮግራም በዝማሬ፣ በቃል እና በታላቅ አምልኮ የታጀበ ነበር። በዕለቱም በርካታ ወጣቶች በንቃት የተሳተፉበት ሲሆን፣ በመለኮታዊ ኃይል የታደሰ ድንቅ የአምልኮ ጊዜን በጋራ አሳልፈናል። ይህ መንፈሳዊ ጉዞ ወንጌልን በዘመናዊ መንገድ ለማድረስ ለምናደርገው ጥረት ትልቅ መነሳሳትን ፈጥሯል።`,
      date: "መጋቢት 05, 2026",
      image: "https://z-p3-scontent.fadd1-1.fna.fbcdn.net/v/t39.30808-6/648979882_1284646546887387_8914988923508547750_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEO3Y6v86qLXopnsxEG0Yauz-h7e_vdBWrP6Ht7-90Fav-UY31_qp7f9eiNQ25sGwIPBTAO6L0hLYj8wztcGYA6&_nc_ohc=Y4S-tvkrKIkQ7kNvwGEHcSn&_nc_oc=Adk9GLeZHW3UTjtOGSXOa4i-fcae8dXpxJVwF4w-dneIv-tC6KRc5SNjBcPiVopJ3O4&_nc_zt=23&_nc_ht=z-p3-scontent.fadd1-1.fna&_nc_gid=gLmQmAjZ-kFwfrgswnHeNQ&_nc_ss=8&oh=00_AfxqH1KMgxh5XIzLp6waU75uWb0eC7r2hDTAUxkEp_FM_g&oe=69BA1FFC", // image URL
      author: "የሚዲያ ክፍል",
      size: "landscape",
      readTime: "5 min",
      views: "1,850",
      details: {
        location: "አማሮ ከለ አካባቢ",
        speaker: "የወጣቶች አገልግሎት መሪ",
        highlights: ["ልባዊ አምልኮ", "የቃል ትምህርት", "የምስጋና ጸሎት"]
      }
    },
    {
      id: 8,
      category: "ትምህርት",
      title: "ራዕይን መከተልና በትውልድ ላይ ተፅዕኖ መፍጠር",
      excerpt: "እውነተኛ መሪነት ራዕይን ከመቀበል ባለፈ ያንን ራዕይ በትዕግስት እና በእምነት ወደ መሬት ማውረድ ነው።",
      content: `ራዕይ የነገው ማንነታችን መነጽር ነው። በዚህ ልዩ የትምህርት መርሃ-ግብር ላይ ባለራዕዩ መሪ መጋቢ (ፓስተር) ለአገልግሎታችን እና ለማህበረሰባችን ያለውን ትልቅ ራዕይ አጋርተዋል። ትውልድን በወንጌልና በቴክኖሎጂ የማነጽ ጉዟችን የዚሁ ትልቅ ራዕይ አካል ሲሆን፣ እያንዳንዱ አማኝ የራሱን ድርሻ እንዲወጣ ጥሪ ቀርቧል።`,
      date: "መጋቢት 04, 2026",
      image: "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/475639188_983558176996227_5658234393225408581_n.jpg?stp=dst-jpg_s565x565_tt6&_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHotvvnZlj8bxf9TIdjGr8PzxCysljeaefPELKyWN5p57r-QQeC_5o6AUPH6yVdHEQ16oxnBH4dLv8z-Z11-01V&_nc_ohc=QrdrFBNABuMQ7kNvwEZ4Msz&_nc_oc=Adls8cqo3GgRhQDnZXuZccqdTXNc30wYbDZ6EQVJRA6XjBvo_Qk37mVSRESYCmDg56Y&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=gfaMYuelmEO-ppq73OqdLQ&_nc_ss=8&oh=00_AfyPrJtGqF6-joiIJY-ynb6wP9me0LM_YwYCV9GAz-wQeg&oe=69BA377B",
      author: "የአመራር ዘርፍ",
      size: "portrait",
      readTime: "3 min",
      views: "2.8k",
      details: {
        location: "ዋናው የመሰብሰቢያ አዳራሽ",
        speaker: "ባለራዕዩ መሪ",
        focus: "ራዕይ፣ አመራር፣ ትውልድ"
      }
    }


  ]

  const filteredNews = newsItems.filter(item => {
    const matchesCategory = activeCategory === 'ሁሉም' || item.category === activeCategory
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#080808] selection:bg-indigo-600 selection:text-white transition-colors duration-700 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Pro Dynamic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-indigo-50/20 dark:from-indigo-900/10 via-white dark:via-[#080808] to-transparent" />
        <div className="absolute top-[20%] right-[-10%] w-[1200px] h-[1200px] bg-purple-200/20 dark:bg-purple-900/5 blur-[300px] rounded-full animate-pulse" />
        <div className="absolute bottom-[20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-200/20 dark:bg-indigo-900/5 blur-[250px] rounded-full animate-float" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 dark:opacity-40 pointer-events-none" />
      </div>

      {/* Breaking News Ticker */}
      <div className="fixed top-16 md:top-24 left-0 w-full z-40 bg-white/80 dark:bg-black/40 backdrop-blur-xl border-y border-gray-100 dark:border-white/5 py-3 md:py-4 overflow-hidden">
        <div className="max-w-[1700px] mx-auto px-4 md:px-12 flex items-center gap-4 md:gap-12">
          <div className="flex items-center gap-2 md:gap-3 bg-indigo-600 px-3 md:px-4 py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap">
            <Activity className="w-2.5 h-2.5 md:w-3 md:h-3 animate-pulse" /> News
          </div>
          <div className="flex-1 overflow-hidden whitespace-nowrap">
            <motion.div
              animate={{ x: [0, -2000] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="inline-flex gap-24 text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest"
            >
              {[1, 2, 3, 4].map(i => (
                <span key={i} className="flex items-center gap-6">
                  <Zap className="w-4 h-4 text-indigo-500" /> በእምነት፣ በተስፋ እና በፍቅር የታነጸ ማህበረሰብ ለመገንባት በጋራ እንሰራለን •
                  <Globe className="w-4 h-4 text-purple-500" /> የመጽሐፍ ቅዱስ ጥናትና የቃል ትምህርት በየሳምንቱ ሃሙስ ከምሽቱ 12:00 ጀምሮ •
                  <TrendingUp className="w-4 h-4 text-green-500" /> 100+ አዳዲስ ምስክርነቶች ዛሬ ተመዝግበዋል
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <main className="pt-28 md:pt-48 pb-16 md:pb-40 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 to-black">
        <div className="max-w-[900px] md:max-w-[1700px] mx-auto px-2 md:px-6 md:px-12">


          {/* Majesty Slim Nexus - Mobile Optimized & Premium */}
          <section className="relative mb-8 md:mb-20 px-2 md:px-4">
            <div className="max-w-[1400px] mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative group flex flex-col lg:flex-row items-stretch lg:items-center gap-2 md:gap-4 p-2 md:p-3 bg-white/80 dark:bg-black/60 backdrop-blur-2xl border border-gray-100 dark:border-white/10 rounded-[28px] md:rounded-[35px] shadow-xl md:shadow-2xl overflow-hidden"
              >
                {/* Search Prism - Left Side (Hidden on Mobile) */}
                <div className="relative flex-1 group/search hidden md:flex">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Search className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-focus-within/search:text-indigo-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search archives..."
                    className="w-full bg-gray-50/50 dark:bg-white/5 border border-transparent focus:border-indigo-500/20 pl-12 pr-12 md:pl-14 md:pr-16 py-3 md:py-4 rounded-[20px] md:rounded-[24px] text-sm md:text-base text-gray-900 dark:text-white placeholder-gray-500 outline-none transition-all italic font-semibold"
                  />
                  <div className="absolute right-4 inset-y-0 flex items-center">
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/50 dark:bg-black/20 rounded-lg border border-gray-100 dark:border-white/10 text-[8px] font-black text-gray-400 uppercase tracking-tighter">
                      <Zap className="w-3 h-3 text-indigo-500" /> AI
                    </div>
                  </div>
                </div>

                {/* Kinetic Star Filter Strip - Right Side / Bottom on Mobile */}
                <div className="flex items-center gap-2 md:gap-5 overflow-x-auto no-scrollbar lg:justify-end py-1 px-1">

                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`flex-shrink-0 px-6 md:px-10 py-3 md:py-4 text-[8px] md:text-[10px] font-black uppercase tracking-widest transition-all duration-700 relative flex items-center justify-center gap-2 group/btn ${activeCategory === cat
                        ? 'text-white'
                        : 'text-gray-500 dark:text-gray-400 hover:text-indigo-500 transition-colors'
                        }`}
                    >
                      <span className="relative z-10">{cat}</span>
                      
                      {activeCategory === cat ? (
                        <motion.div
                          layoutId="starTab"
                          className="absolute inset-0 bg-indigo-600 z-0"
                          style={{ 
                            clipPath: 'polygon(50% 0%, 63% 38%, 100% 38%, 69% 59%, 82% 100%, 50% 75%, 18% 100%, 31% 59%, 0% 38%, 37% 38%)',
                          }}
                          transition={{ type: "spring", bounce: 0.3, duration: 0.8 }}
                        />
                      ) : (
                         <div className="absolute inset-0 bg-white/50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl -z-10 group-hover/btn:border-indigo-500/50 transition-all" />
                      )}

                      {activeCategory === cat && (
                        <div className="absolute inset-0 bg-indigo-500/40 blur-xl rounded-full -z-10 animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Animated Accent Line */}
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="absolute top-0 left-0 w-1/4 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent pointer-events-none"
                />
              </motion.div>


              {/* Ultra-Slim Telemetry */}
              <div className="mt-4 flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                  <div className="h-1 w-10 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      animate={{ x: [-40, 40] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="w-1/2 h-full bg-indigo-500"
                    />
                  </div>
                  <p className="text-[9px] font-black text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em]">
                    Displaying <span className="text-indigo-500">{filteredNews.length}</span> Results
                  </p>
                </div>

                <div className="hidden md:flex items-center gap-6">
                  <p className="text-[8px] font-bold text-gray-400 dark:text-gray-700 uppercase tracking-widest">Trending:</p>
                  {['ምስክርነት', 'ቤተክርስቲያን'].map(tag => (
                    <button key={tag} onClick={() => setActiveCategory(tag)} className="text-[8px] font-black text-indigo-500/60 hover:text-indigo-500 transition-colors uppercase italic tracking-widest">#{tag}</button>
                  ))}
                </div>
              </div>
            </div>
          </section>



          {/* Professional Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-12 md:mb-32">
            {filteredNews.map((item, i) => (
              <article
                key={item.id}
                onClick={() => navigate(`/news/${item.id}`)}
                className="group bg-white dark:bg-gray-900 rounded-2xl md:rounded-3xl border border-gray-200/50 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer hover:-translate-y-1"
              >
                <div className="relative h-[140px] md:h-[200px] lg:h-[250px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                    <div className="px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-full text-[9px] font-bold text-gray-900 dark:text-white flex items-center gap-1.5 shadow-xl border border-white/20">
                      <Star className="w-2.5 h-2.5 fill-indigo-500 text-indigo-500" />
                      {item.category}
                    </div>
                    {item.size === 'featured' && (
                       <motion.div 
                         animate={{ scale: [1, 1.2, 1] }}
                         transition={{ duration: 2, repeat: Infinity }}
                         className="p-1.5 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/40"
                       >
                         <Sparkles className="w-3.5 h-3.5 text-white" />
                       </motion.div>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[9px] text-white font-black italic uppercase tracking-wider flex items-center gap-2">
                      <Clock className="w-3 h-3 text-indigo-400" /> {item.readTime}
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-5">
                  <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mb-3 md:mb-4 line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-[8px] md:text-sm font-bold shadow-md">
                        {item.author[0]}
                      </div>
                      <div>
                        <p className="text-[8px] md:text-xs font-semibold text-gray-900 dark:text-white">{item.author}</p>
                        <p className="text-[6px] md:text-[8px] text-gray-500 dark:text-gray-400">{item.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                      <Eye className="w-3 h-3 md:w-4 md:h-4" />
                      <span className="text-[8px] md:text-xs font-medium">{item.views}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Hyper-Premium Newsletter Portal */}
          <section className="relative px-2">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-[120px] rounded-full" />
            <div className="relative group max-w-5xl mx-auto overflow-hidden rounded-[40px] md:rounded-[60px] bg-[#0A0A0A] border border-white/5 shadow-2xl">
              {/* Subtle Animated Glow */}
              <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* Visual Side */}
                <div className="relative h-48 md:h-auto overflow-hidden bg-gradient-to-br from-indigo-950 to-black p-10 flex flex-col justify-center">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Bell className="w-32 h-32 md:w-48 md:h-48 text-indigo-500 rotate-12" />
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 flex items-center justify-center border border-indigo-500/30">
                      <Bell className="w-6 h-6 text-indigo-400" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none">
                      Stay <br /> <span className="text-indigo-500">Updated.</span>
                    </h2>
                    <p className="text-sm md:text-lg text-gray-400 font-medium italic">
                      Get the latest church news, testimonies, and events delivered.
                    </p>
                  </div>
                </div>

                {/* Form Side */}
                <div className="p-8 md:p-16 flex flex-col justify-center bg-white/5 backdrop-blur-3xl border-l border-white/5">
                  <div className="space-y-6">
                    <div className="relative group/input">
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-2xl text-white placeholder-white/30 text-sm md:text-base outline-none focus:border-indigo-500 transition-all"
                      />
                    </div>
                    <button className="w-full py-4 bg-indigo-600 text-white font-black italic uppercase text-sm md:text-base rounded-2xl shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-3">
                      Join Our Community <ArrowRight className="w-5 h-5" />
                    </button>

                    <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
                      {[
                        { label: 'Weekly Digest', icon: CheckCircle2 },
                        { label: 'No Spam', icon: CheckCircle2 },
                        { label: 'Cancel Anytime', icon: CheckCircle2 }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-[10px] md:text-xs font-black italic uppercase text-gray-500">
                          <item.icon className="w-3 h-3 text-indigo-500" />
                          {item.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  )
}

const CheckCircle2 = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
)

export default NewsPage

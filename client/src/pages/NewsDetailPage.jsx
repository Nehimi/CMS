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
    },
    {
      id: 6,
      category: "መንፈሳዊ ህይወት",
      title: "በልባዊ አምልኮ እና በምልጃ የተሞላ ድንቅ ቆይታ",
      content: `ዕድሜና ጾታ ሳይለይ መላው ማህበረሰብ በአንድነት ተሰብስቦ የእግዚአብሔርን ፊት የፈለገበትና በመለኮታዊ ኃይል የታደሰበት ልዩ የአምልኮ ጊዜ ነበር።

በዚህ የልባዊ አምልኮ ጊዜ፣ ሁሉሉን በመገንባት የተሳተፉትን ሰዎታት እግዚአብሔር በፍቅር አሳደግናል። በአማኛውም ጊዜ የተለመደው መንፈሳዊ ስግኅ ለብዙሃን እድሜዎች መሰደጥ ጀመረ።`,
      date: "መጋቢት 04, 2018", 
      image: "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/517098430_1098557355496308_2072175900409964977_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeE05K2cRlqzLm1d6K9UUATjDV9-stXLQkkNX36y1ctCSZ0tLFA0ItRnph9S6HAlToh1oMWjNB2oB-sknhSnBrAf&_nc_ohc=uszCZkAxS68Q7kNvwEfE-Tq&_nc_oc=AdnryZJ31jZIlJBcyzoc5KJ-5mB2OmPg3wdAFVffDsZR5W6UGBEb0W8ywknG60RdS6Q&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=TzhwMArLAgx3rjZoVPrzRw&_nc_ss=8&oh=00_Afw_o2vWjq9bMiA339xsk875cFNqKffoj-cnayMcds3wTg&oe=69BA1F86",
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
      image: "https://z-p3-scontent.fadd1-1.fna.fbcdn.net/v/t39.30808-6/648979882_1284646546887387_8914988923508547750_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEO3Y6v86qLXopnsxEG0Yauz-h7e_vdBWrP6Ht7-90Fav-UY31_qp7f9eiNQ25sGwIPBTAO6L0hLYj8wztcGYA6&_nc_ohc=Y4S-tvkrKIkQ7kNvwGEHcSn&_nc_oc=Adk9GLeZHW3UTjtOGSXOa4i-fcae8dXpxJVwF4w-dneIv-tC6KRc5SNjBcPiVopJ3O4&_nc_zt=23&_nc_ht=z-p3-scontent.fadd1-1.fna&_nc_gid=gLmQmAjZ-kFwfrgswnHeNQ&_nc_ss=8&oh=00_AfxqH1KMgxh5XIzLp6waU75uWb0eC7r2hDTAUxkEp_FM_g&oe=69BA1FFC",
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
      image: "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/475639188_983558176996227_5658234393225408581_n.jpg?stp=dst-jpg_s565x565_tt6&_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHotvvnZlj8bxf9TIdjGr8PzxCysljeaefPELKyWN5p57r-QQeC_5o6AUPH6yVdHEQ16oxnBH4dLv8z-Z11-01V&_nc_ohc=QrdrFBNABuMQ7kNvwEZ4Msz&_nc_oc=Adls8cqo3GgRhQDnZXuZccqdTXNc30wYbDZ6EQVJRA6XjBvo_Qk37mVSRESYCmDg56Y&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=gfaMYuelmEO-ppq73OqdLQ&_nc_ss=8&oh=00_AfyPrJtGqF6-joiIJY-ynb6wP9me0LM_YwYCV9GAz-wQeg&oe=69BA377B",
      author: "የአመራር ዘርፍ",
      readTime: "7 min",
      views: "2.8k"
    }
  ]

  const article = newsItems.find(n => n.id === parseInt(id)) || newsItems[0]

  const relatedNews = newsItems.filter(n => n.id !== article.id).slice(0, 3)

  const galleryImages = [
    "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/475639188_983558176996227_5658234393225408581_n.jpg?stp=dst-jpg_s565x565_tt6&_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHotvvnZlj8bxf9TIdjGr8PzxCysljeaefPELKyWN5p57r-QQeC_5o6AUPH6yVdHEQ16oxnBH4dLv8z-Z11-01V&_nc_ohc=QrdrFBNABuMQ7kNvwEZ4Msz&_nc_oc=Adls8cqo3GgRhQDnZXuZccqdTXNc30wYbDZ6EQVJRA6XjBvo_Qk37mVSRESYCmDg56Y&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=gfaMYuelmEO-ppq73OqdLQ&_nc_ss=8&oh=00_AfyPrJtGqF6-joiIJY-ynb6wP9me0LM_YwYCV9GAz-wQeg&oe=69BA377B",
    "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/475775027_983196753699036_8820102333281162010_n.jpg?stp=dst-jpg_s590x590_tt6&_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeGymnx5mwfAwdD-d5Im6EsqiqKvxDKo5QGKoq_EMqjlAUVe5huWah_XDTPUHMIm4xGyAVbdPx_WlQf9hmHLq7TL&_nc_ohc=UvPfgiPqtN0Q7kNvwHvmXBL&_nc_oc=AdnqawK-8o4lcAzNSmiDuF2leqQl5U2lc3l0cfBN4VtOeutva1Kg5DsZ4rRkf22S5pM&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=i79iq0vtja3O5YmHYKf6Yg&_nc_ss=8&oh=00_Afzr2n0EBjH4r02Ai6RImlJqdWshKf577WqP-oDbzWbkIg&oe=69BA19F5",
    "https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/474874376_979110414107670_8079655395421292199_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeERimPLrGtAyP_nvmClBTTa34JJ5ydVW4LfgknnJ1VbggMctfQYBr0cUom1LM_4ts2SZW9XrN_WyZ2Ov4lwffbV&_nc_ohc=CrNNB--MO7wQ7kNvwEB9B3G&_nc_oc=Adl1xoq1Cfe1EWqX6ZFU1Ep4RiALAqGdT9HouJqUNUEct6w0DXA8hnSjW_UBm58lBIQ&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=v6Cpno4IR9oPmVgLCTpOqw&_nc_ss=8&oh=00_AfwQKGP-beicdpQs4PF1Or4KqnYmmHi908b7AIT5Afj-FQ&oe=69BA238C"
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

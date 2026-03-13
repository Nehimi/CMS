import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  Users,
  Heart,
  ArrowRight,
  PlayCircle
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white dark:bg-[#080808] text-gray-900 dark:text-white transition-colors duration-500 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* ── Immersive English Hero Section ── */}
      <section className="relative min-h-[80vh] md:min-h-[90vh] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/475639188_983558176996227_5658234393225408581_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHotvvnZlj8bxf9TIdjGr8PzxCysljeaefPELKyWN5p57r-QQeC_5o6AUPH6yVdHEQ16oxnBH4dLv8z-Z11-01V&_nc_ohc=QrdrFBNABuMQ7kNvwEZ4Msz&_nc_oc=Adls8cqo3GgRhQDnZXuZccqdTXNc30wYbDZ6EQVJRA6XjBvo_Qk37mVSRESYCmDg56Y&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=8YhhanAkaj9iMQL3jQPh2Q&_nc_ss=8&oh=00_Afy84m5-4Z1wq2ANmfE9sv6TNUawiNuHRvnjMxjtOyaH_Q&oe=69BA377B"
            alt="Church Worship"
            className="w-full h-full object-cover brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-24 md:pb-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl space-y-6 md:space-y-8"
          >
            <div className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-xs md:text-sm font-black text-white uppercase tracking-widest">
            እንኳን ደህና መጡ!
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-white leading-[0.85] tracking-tighter uppercase italic drop-shadow-2xl">
              በመለኮት <br />
              <span className="text-indigo-400">ኃይል መለወጥ</span>
            </h1>

            <p className="text-lg md:text-xl lg:text-3xl text-gray-300 font-medium italic leading-relaxed max-w-2xl">
              በእምነት፣ በተስፋ እና በፍቅር የተገነባ ማህበረሰብ። በክርስቶስ እያደግን፣ በቅንነት ተሞልተን ለዘመናችን እናገልግል።
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pt-6 md:pt-8">
              <Link to="/services" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto group px-8 md:px-12 py-4 md:py-6 bg-white text-black font-black italic uppercase text-sm md:text-base rounded-full hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-2xl hover:shadow-3xl hover:-translate-y-1 flex items-center justify-center gap-3 md:gap-4">
               ይቀላቀሉ <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </button>
              </Link>
              <button className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-6 bg-white/10 backdrop-blur-md text-white font-black italic uppercase text-sm md:text-base rounded-full hover:bg-white/20 hover:scale-105 transition-all duration-300 border-2 border-white/20 shadow-xl flex items-center justify-center gap-3 md:gap-4">
                መጪ መርሃ-ግብሮች <PlayCircle className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Action Cards ── */}
      <section className="relative z-20 -mt-16 md:-mt-20 px-4 md:px-6 max-w-7xl mx-auto mb-20 md:mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-indigo-600 rounded-[20px] md:rounded-[40px] p-6 md:p-10 text-white shadow-2xl hover:-translate-y-2 transition-transform duration-500 cursor-pointer group">
            <Calendar className="w-8 h-8 md:w-12 md:h-12 mb-4 md:mb-6 opacity-80 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl md:text-3xl font-black italic uppercase mb-2 md:mb-4">የሚቀጥሩ ዝግጅቶች</h3>
            <p className="text-indigo-100 font-medium mb-4 md:mb-8 leading-relaxed text-sm md:text-base">
              ከአዳዲስ ስብሰባችን፣ የጸሎት ሌሊቶች እና የወጣቶች ፕሮግራሞች ጋር ይገናኙ።
            </p>
            <Link to="/events" className="inline-flex items-center gap-2 text-xs md:text-sm font-black uppercase tracking-widest hover:text-indigo-200">
              የአምልኮ ሰዓታት <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
            </Link>
          </div>

          <div className="bg-zinc-900 rounded-[20px] md:rounded-[40px] p-6 md:p-10 text-white shadow-2xl hover:-translate-y-2 transition-transform duration-500 cursor-pointer group border border-white/10">
            <BookOpen className="w-8 h-8 md:w-12 md:h-12 mb-4 md:mb-6 text-indigo-400 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl md:text-3xl font-black italic uppercase mb-2 md:mb-4">የቅርብ ዜናዎች</h3>
            <p className="text-gray-400 font-medium mb-4 md:mb-8 leading-relaxed text-sm md:text-base">
              የምስክርነት ታሪኮች፣ የቤተክርስቲያን አሳታሚዎች እና ከመሪዎቻችን የመንፈሳዊ ጽሑፎችን ያንብቡ።
            </p>
            <Link to="/news" className="inline-flex items-center gap-2 text-xs md:text-sm font-black uppercase tracking-widest text-indigo-400 hover:text-indigo-300">
              ዝማመቶችን ያንብቡ <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
            </Link>
          </div>

          <div className="bg-gray-50 dark:bg-zinc-900/50 rounded-[20px] md:rounded-[40px] p-6 md:p-10 text-gray-900 dark:text-white shadow-xl hover:-translate-y-2 transition-transform duration-500 cursor-pointer group border border-gray-200 dark:border-white/5">
            <Heart className="w-8 h-8 md:w-12 md:h-12 mb-4 md:mb-6 text-red-500 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl md:text-3xl font-black italic uppercase mb-2 md:mb-4">አገልግሎቱን ይደግፉ</h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium mb-4 md:mb-8 leading-relaxed text-sm md:text-base">
              የእግዚአብሔርን መንግሥት ለማስፋፋት እና የአገልግሎታችንን ለመደገፍ ከእኛ ጋር በገንዘብ ይተባበሩ።
            </p>
            <Link to="/offerings" className="inline-flex items-center gap-2 text-xs md:text-sm font-black uppercase tracking-widest text-red-500 hover:text-red-400">
              አሁን ይስጡ <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Church Info / Service Times ── */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-black/50 border-y border-gray-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 space-y-10">
            <div>
              <span className="text-indigo-600 font-black uppercase tracking-widest text-sm">በየሳምንቱ ይቀላቀሉን</span>
              <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter mt-4 text-gray-900 dark:text-white uppercase leading-none">
                የስራ <br /> ሰዓቶች
              </h2>
            </div>

            <div className="space-y-6">
              {[
                { day: "እሁድ", time: "09:00 ጠዋት - 12:30", desc: "ዋናው የአምልኮ ስርጭት" },
                { day: "ረቡዕ", time: "05:30 - 07:30 ምሽት", desc: "የመጽሐፍ ትምህርት እና ጸሎት" },
                { day: "ሃሙስ", time: "06:00 - 08:00 ምሽት", desc: "የወጣቶች አገልግሎት እና ጸሎት" }
              ].map((service, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-4 md:p-6 bg-white dark:bg-zinc-900 rounded-2xl md:rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-0">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-indigo-50 dark:bg-white/5 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Clock className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-black italic uppercase">{service.day}</h4>
                      <p className="text-xs md:text-sm font-bold text-gray-500 dark:text-gray-400">{service.time}</p>
                    </div>
                  </div>
                  <span className="text-xs md:text-sm font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-3 md:px-4 py-1.5 md:py-2 rounded-full self-start md:self-auto">
                    {service.desc}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 md:gap-4 p-4 md:p-6 bg-indigo-600 rounded-2xl md:rounded-3xl text-white">
              <MapPin className="w-6 h-6 md:w-8 md:h-8 opacity-80" />
              <div>
                <h4 className="text-lg md:text-xl font-black italic uppercase">አድራሻ</h4>
                <p className="font-medium opacity-90 text-sm md:text-base">
ከዶንሶ ትምህርት ቤት (Donso School) ወረድ ብሎ</p>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="relative rounded-[20px] md:rounded-[30px] overflow-hidden border-4 border-white dark:border-white/10 shadow-xl h-[300px] md:h-[400px] group">
              <img
                src="https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/608900630_1232141335471242_7087667444874608103_n.jpg?stp=dst-jpg_s720x720_tt6&_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEl-at5smEUMboiLc2jMY2FajtfyqOQ_25qO1_Ko5D_bhTvF-ZJzonDmT7T8Y_9ATi-2CjfbwJGmjuhdVn70XKM&_nc_ohc=wL2O3j74ATcQ7kNvwE9axXU&_nc_oc=AdkvePxSjBEMO6KakYazV3YZW56U26lQf6HfqGG1So2BZMkTjxYyH6KT_lSwAo5mhfw&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=SQNZBGKWBZ6DhFBrXWfoXA&_nc_ss=8&oh=00_Afzm3GaaFplgvoJrYHP_NXSC4OGULgtOMZJU3g1cKjb7NA&oe=69B7C55C"
                alt="Church Service Times"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage

import React from 'react'
import { motion } from 'framer-motion'
import {
  Zap,
  ArrowRight,
  Flame,
  BookOpen,
  Users,
  Target,
  Sparkles,
  CalendarDays
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const YouthPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const programs = [
    {
      title: 'የአርብ ማታ አምልኮ',
      desc: 'በደመቀ አምልኮ፣ ኃይል ባለው ቃል እና በልዩ ህብረት የሳምንቱን ድካም የምናራግፍበት ጊዜ።',
      icon: Flame,
      color: 'from-orange-500 to-red-600',
      light: 'text-orange-400',
      time: 'አርብ - 11:30 ማታ'
    },
    {
      title: 'ትምህርት እና ውይይት',
      desc: 'የእግዚአብሔርን ቃል በጥልቀት የምንማርበት፣ የህይወት ተግዳሮቶችን በቃል መነፅር የምንፈታበት መድረክ።',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-600',
      light: 'text-cyan-400',
      time: 'እሁድ - 8:00 ከሰዓት'
    },
    {
      title: 'ህብረት እና ዝግጅቶች',
      desc: 'በተለያዩ አዝናኝ እና መንፈሳዊ ዝግጅቶች እርስ በእርስ የምንተዋወቅበት እና የምንተናነፅበት ፕሮግራም።',
      icon: Users,
      color: 'from-purple-500 to-pink-600',
      light: 'text-pink-400',
      time: 'በየወሩ'
    }
  ]

  return (
    <div className="min-h-screen bg-orange-50 dark:bg-[#050505] text-gray-800 dark:text-gray-200 selection:bg-orange-500/30 selection:text-white relative overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none transition-colors">
        <div className="absolute top-[0%] left-[-10%] w-[1000px] h-[1000px] bg-red-400/10 dark:bg-red-900/10 blur-[150px] rounded-full opacity-50 transition-colors" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-orange-400/10 dark:bg-orange-900/10 blur-[130px] rounded-full opacity-50 transition-colors" />
      </div>

      <main className="pt-48 pb-32">
        <div className="max-w-7xl mx-auto px-6">

          {/* Hero Section */}
          <div className="relative mb-48 text-center pt-20 transition-colors">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white dark:bg-white/5 border border-orange-100 dark:border-white/10 text-orange-700 dark:text-white text-[11px] font-black uppercase tracking-[0.3em] mb-12 shadow-sm backdrop-blur-md transition-colors">
                <Zap className="w-4 h-4 text-orange-500 animate-pulse" />
                የወጣቶች ሚኒስትሪ
              </div>

              <h1 className="text-7xl md:text-9xl lg:text-[140px] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.85] mb-12 uppercase italic transition-colors">
                ተፅዕኖ <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500">
                  ፈጣሪ ትውልድ
                </span>
              </h1>

              <p className="text-2xl md:text-3xl text-gray-500 dark:text-gray-400 font-medium max-w-4xl mx-auto leading-tight italic transition-colors">
                "ማንም ታናሽነትህን አይናቀው፤ ነገር ግን በቃልና በኑሮ፣ በፍቅርም፣ በእምነትም፣ በንጽሕናም ምሳሌ ሁን።" <br />
                <span className="text-sm font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-4 block transition-colors">— 1ኛ ጢሞቴዎስ 4፡12</span>
              </p>
            </motion.div>

            {/* Pulsing Backlight */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-600 dark:bg-orange-900/20 rounded-full blur-[150px] opacity-40 dark:opacity-20 -z-10 transition-colors"
            />
          </div>

          {/* Vision Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-48 transition-colors">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div className="w-full aspect-square bg-gradient-to-br from-orange-600/20 to-red-600/20 dark:from-orange-900/10 dark:to-red-900/10 rounded-full blur-3xl absolute -z-10 transition-colors" />
              <div className="w-full aspect-[4/5] bg-white dark:bg-gray-900 rounded-[50px] border border-orange-100 dark:border-white/10 overflow-hidden relative group shadow-2xl transition-colors">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523580458140-54a86376cd57?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-1000 grayscale group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#050505] via-transparent to-transparent transition-colors" />

                <div className="absolute bottom-12 left-10 p-8 glass dark:bg-black/60 rounded-[30px] border border-orange-100 dark:border-white/20 max-w-[80%] backdrop-blur-md transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-orange-600/20 dark:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                      <Target className="w-6 h-6 text-orange-600 dark:text-white transition-colors" />
                    </div>
                    <h4 className="text-2xl font-black text-gray-900 dark:text-white italic transition-colors">ተልዕኳችን</h4>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 font-medium transition-colors">በመንፈስ የነቃ፣ በቃል የታነጸ እና በዘመኑ ላይ ተፅዕኖ ማምጣት የሚችል ትውልድ ማፍራት።</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 text-orange-600 dark:text-orange-500 font-black uppercase tracking-[0.4em] text-xs mb-8 transition-colors">
                <Sparkles className="w-4 h-4" /> ስለ እኛ
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-[0.9] tracking-tighter mb-10 italic uppercase transition-colors">
                የነገን ቤተክርስቲያን <br /> <span className="text-gray-300 dark:text-gray-600 transition-colors">ዛሬ እንገነባለን።</span>
              </h2>
              <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed mb-8 italic transition-colors">
                እኛ ወጣቶች ውስጣችን ባለው ጉልበት እና የእግዚአብሔር ፀጋ አብረን በማደግ የተለያዩ ታላላቅ ስራዎችን እንሰራለን። ጓደኝነትን የምናጠናክርበት፣ ችሎታችንን ለጌታ የምናውልበት እና በህይወት አቅጣጫ የምንማማርበት ትልቅ ቤተሰብ ነን።
              </p>

              <div className="space-y-4 mt-10 transition-colors">
                {[
                  "የጠለቀ መንፈሳዊ ህይወት ማዳበር",
                  "በእውነተኛ የክርስቲያን ፍቅር መተሳሰር",
                  "ክህሎትን እና እምቅ አቅምን ማውጣት",
                  "ለማህበረሰባችን የብርሃን ምንጭ መሆን"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-white/5 border border-orange-100 dark:border-white/5 hover:border-orange-500/30 transition-all shadow-sm dark:shadow-none">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0 shadow-lg transition-colors">
                      <span className="text-white font-black text-sm">{index + 1}</span>
                    </div>
                    <span className="text-lg font-bold text-gray-700 dark:text-gray-300 italic transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Programs */}
          <div className="mb-48 transition-colors">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-none tracking-tighter italic uppercase mb-6 transition-colors">
                የእኛ <span className="text-orange-600 dark:text-orange-500 transition-colors">ፕሮግራሞች</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {programs.map((prog, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.8 }}
                  className="group relative p-10 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-orange-100 dark:border-white/10 rounded-[40px] hover:bg-white dark:hover:bg-white/10 shadow-xl dark:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${prog.color} rounded-[28px] flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                    <prog.icon className="w-10 h-10 text-white" />
                  </div>

                  <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter italic uppercase transition-colors">{prog.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-10 h-24 transition-colors">
                    {prog.desc}
                  </p>

                  <div className="flex items-center gap-3 p-4 bg-orange-50 dark:bg-black/40 rounded-2xl border border-orange-100 dark:border-white/5 group-hover:border-orange-200 dark:group-hover:border-white/20 transition-colors">
                    <CalendarDays className={`w-5 h-5 ${prog.light}`} />
                    <div>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest transition-colors">የፕሮግራሙ ጊዜ</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300 font-medium transition-colors">{prog.time}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Join Us CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[60px] bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 p-16 md:p-24 text-center overflow-hidden shadow-[0_0_100px_rgba(79,70,229,0.2)] border border-white/10 transition-colors"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay transition-colors" />
            <div className="relative z-10">
              <h2 className="text-5xl md:text-8xl font-black text-white leading-none tracking-tighter mb-8 italic uppercase transition-colors">
                ወደ ቤተሰባችን <br /> <span className="text-indigo-400 transition-colors">ይቀላቀሉ!</span>
              </h2>
              <p className="text-xl text-indigo-100 font-medium mb-12 max-w-2xl mx-auto leading-relaxed italic transition-colors">
                እኛ ወጣቶች እግዚአብሔርን የምናገለግልበት እና አብረን የምናድግበት ልዩ ማህበረሰብ ነን። እርስዎም የዚህ መንፈሳዊ ቤተሰብ አካል ይሁኑ።
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center transition-colors">
                <Link to="/register" className="group px-12 py-6 bg-indigo-600 dark:bg-indigo-500 text-white rounded-[30px] hover:bg-indigo-500 dark:hover:bg-indigo-400 transition-all shadow-2xl active:scale-95 text-xl font-black italic uppercase flex items-center gap-4">
                  አሁን ይመዝገቡ <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link to="/contact" className="text-lg font-black text-white uppercase tracking-widest hover:text-indigo-400 transition-colors border-b-2 border-transparent hover:border-indigo-400 pb-1">
                  አግኙን
                </Link>
              </div>
            </div>
          </motion.div>


        </div>
      </main>

      <Footer />
    </div>
  )
}

export default YouthPage

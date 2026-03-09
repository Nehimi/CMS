import React from 'react'
import { motion } from 'framer-motion'
import { 
  Music, 
  ArrowRight, 
  Mic2, 
  PlayCircle, 
  Users, 
  Calendar, 
  Heart,
  Star
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ChoirPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const choirs = [
    {
      title: 'ዋናው መዘምራን (Main Choir)',
      desc: 'በየእለተ ሰንበት እና በታላላቅ ፕሮግራሞች ላይ የሚያገለግል የቤተክርስቲያኗ ዋና የመዘምራን ህብረት።',
      icon: Users,
      color: 'from-blue-500 to-indigo-600',
      light: 'text-indigo-400',
      schedule: 'ሐሙስ እና ቅዳሜ ከሰዓት'
    },
    {
      title: 'የወጣቶች መዘምራን (Youth Choir)',
      desc: 'በወጣትነት ጉልበት እና መንፈስ ለጌታ የሚዘምሩ ልጆች ስብስብ። የዘመኑን ጥበብ በመንፈስ ቅዱስ ቅባት የሚያቀርቡ።',
      icon: Star,
      color: 'from-orange-400 to-red-500',
      light: 'text-orange-400',
      schedule: 'አርብ ማታ'
    },
    {
      title: 'ልጆች መዘምራን (Children Choir)',
      desc: 'ከህፃንነታቸው ጀምሮ ጌታን እያመሰገኑ የሚያድጉ፣ በንፁህ ልብ የሚዘምሩ ህፃናት።',
      icon: Heart,
      color: 'from-pink-400 to-rose-500',
      light: 'text-rose-400',
      schedule: 'ቅዳሜ ጥዋት'
    }
  ]

  return (
    <div className="min-h-screen bg-purple-50 dark:bg-[#050510] text-gray-800 dark:text-gray-200 selection:bg-purple-500/30 selection:text-white relative overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 pointer-events-none transition-colors">
        <div className="absolute top-[0%] right-[-10%] w-[1000px] h-[1000px] bg-purple-400/20 dark:bg-purple-900/20 blur-[150px] rounded-full opacity-60 dark:opacity-40" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-blue-400/20 dark:bg-blue-900/20 blur-[130px] rounded-full opacity-60 dark:opacity-40" />
      </div>

      <main className="pt-48 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Hero Section */}
          <div className="relative mb-48 text-center pt-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white dark:bg-white/5 border border-purple-100 dark:border-white/10 text-purple-700 dark:text-white text-[11px] font-black uppercase tracking-[0.3em] mb-12 shadow-sm transition-colors">
                <Music className="w-4 h-4 text-purple-400 animate-pulse" />
                የመዘምራን ክፍል
              </div>
              
              <h1 className="text-7xl md:text-9xl lg:text-[130px] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.85] mb-12 uppercase italic transition-colors">
                ለጌታ <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
                  የተለየ ምስጋና
                </span>
              </h1>
              
              <p className="text-2xl md:text-3xl text-gray-500 dark:text-gray-400 font-medium max-w-4xl mx-auto leading-tight italic transition-colors">
                "እግዚአብሔርን አመስግኑ፤ ስሙንም ጥሩ፤ አሕዛብን ሥራውን አስታውቁ።" <br />
                <span className="text-sm font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mt-4 block transition-colors">— መዝሙረ ዳዊት 105፡1</span>
              </p>
            </motion.div>

            {/* Glowing Accent */}
            <motion.div 
               animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
               transition={{ duration: 5, repeat: Infinity }}
               className="absolute top-0 right-1/4 w-32 h-32 bg-purple-500 dark:bg-purple-900/20 rounded-full blur-[100px] opacity-50 dark:opacity-30 -z-10 transition-colors"
            />
          </div>

          {/* Intro Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-48">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 font-black uppercase tracking-[0.4em] text-xs mb-8 transition-colors">
                <Mic2 className="w-4 h-4" /> ራዕያችን
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-[0.9] tracking-tighter mb-10 italic uppercase transition-colors">
                በመንፈስ ቅዱስ <br /> <span className="text-gray-300 dark:text-gray-700 transition-colors">የተሞላ አምልኮ።</span>
              </h2>
              <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed mb-8 italic transition-colors">
                የቤተክርስቲያናችን የመዘምራን ክፍል ዋና አላማ ምዕመናኑን ወደ እግዚአብሔር ህልውና በጥልቅ አምልኮና ምስጋና መምራት ነው። በእያንዳንዱ መዝሙር ውስጥ የእግዚአብሔርን ታላቅነት፣ ፍቅር እና ማዳን እንሰብካለን።
              </p>
              <div className="flex gap-4">
                <div className="p-6 bg-white dark:bg-white/5 border border-purple-100 dark:border-white/10 rounded-3xl flex-1 backdrop-blur-md shadow-sm transition-colors">
                   <h4 className="text-4xl font-black text-gray-900 dark:text-white mb-2 italic transition-colors">50+</h4>
                   <p className="text-sm text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest transition-colors">አገልጋዮች</p>
                </div>
                <div className="p-6 bg-white dark:bg-white/5 border border-purple-100 dark:border-white/10 rounded-3xl flex-1 backdrop-blur-md shadow-sm transition-colors">
                   <h4 className="text-4xl font-black text-gray-900 dark:text-white mb-2 italic transition-colors">3+</h4>
                   <p className="text-sm text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest transition-colors">አልበሞች</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
               <div className="w-full aspect-square bg-gradient-to-br from-purple-600/20 to-pink-500/20 dark:from-purple-900/10 dark:to-pink-900/10 rounded-full blur-3xl absolute -z-10 transition-colors" />
               <div className="w-full aspect-[4/3] bg-white dark:bg-gray-900 rounded-[40px] border border-purple-100 dark:border-white/10 overflow-hidden relative group shadow-2xl transition-colors">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551508248-ec9165dd675d?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#050510] to-transparent transition-colors" />
                  <div className="absolute bottom-10 left-10 right-10 flex items-center gap-6">
                     <button className="w-16 h-16 bg-white dark:bg-purple-600 rounded-full flex items-center justify-center text-purple-600 dark:text-white hover:scale-110 transition-all shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                        <PlayCircle className="w-8 h-8" />
                     </button>
                     <div>
                        <p className="text-gray-900 dark:text-white font-black text-xl italic transition-colors">የቅርብ ጊዜ ዝማሬ</p>
                        <p className="text-purple-600 dark:text-purple-400 tracking-widest text-sm uppercase transition-colors">አሁን ያዳምጡ</p>
                     </div>
                  </div>
               </div>
            </motion.div>
          </div>

          {/* Different Choirs */}
          <div className="mb-48">
            <div className="text-center mb-24">
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-none tracking-tighter italic uppercase mb-6 transition-colors">
                የአገልግሎት <span className="text-gray-300 dark:text-gray-600 transition-colors">ክፍሎቻችን</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {choirs.map((choir, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.8 }}
                  className="group relative p-10 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-white dark:border-white/10 rounded-[40px] hover:bg-white dark:hover:bg-white/10 transition-all duration-500 shadow-xl dark:shadow-none"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${choir.color} rounded-3xl flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                    <choir.icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter italic uppercase transition-colors">{choir.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-10 h-24 transition-colors">
                    {choir.desc}
                  </p>
                  
                  <div className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-black/40 rounded-2xl border border-purple-100 dark:border-white/5 transition-colors">
                     <Calendar className={`w-5 h-5 ${choir.light}`} />
                     <div>
                       <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest transition-colors">የልምምድ ጊዜ</p>
                       <p className="text-sm text-gray-700 dark:text-gray-300 font-medium transition-colors">{choir.schedule}</p>
                     </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Join Us CTA */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[60px] bg-gradient-to-r from-purple-900 to-indigo-900 p-16 md:p-24 text-center overflow-hidden border border-purple-500/30 shadow-[0_0_100px_rgba(168,85,247,0.2)] transition-colors"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay" />
            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter mb-8 italic uppercase transition-colors">
                ድምፅዎን <br /> <span className="text-purple-300 transition-colors">ለጌታ ያውሉ።</span>
              </h2>
              <p className="text-xl text-purple-200 font-medium mb-12 max-w-2xl mx-auto leading-relaxed italic transition-colors">
                የመዘመር ስጦታ ካልዎት እና አብረውን ጌታን ማገልገል ከፈለጉ፣ የመዘምራን ክፍላችንን ይቀላቀሉ። የምዝገባ ጊዜ ክፍት ነው!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link to="/register" className="group px-12 py-6 bg-white dark:bg-purple-600 text-purple-900 dark:text-white rounded-[30px] hover:bg-purple-100 dark:hover:bg-purple-700 transition-all shadow-2xl active:scale-95 text-xl font-black italic uppercase flex items-center gap-4">
                  አሁን ይመዝገቡ <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
                <button className="text-lg font-black text-white uppercase tracking-widest hover:text-purple-300 transition-colors border-b-2 border-transparent hover:border-purple-300 pb-1">
                  ተጨማሪ መረጃ
                </button>
              </div>
            </div>
          </motion.div>


        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ChoirPage

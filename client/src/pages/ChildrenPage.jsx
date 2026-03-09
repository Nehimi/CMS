import React from 'react'
import { motion } from 'framer-motion'
import { 
  Sun, 
  ArrowRight, 
  Heart, 
  BookOpen, 
  Music, 
  Palette,
  Sparkles,
  Baby
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ChildrenPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const activities = [
    {
      title: 'የሰንበት ትምህርት',
      desc: 'ህፃናት የእግዚአብሔርን ቃል በጨዋታ፣ በታሪክ እና በቀላል ትምህርቶች የሚማሩበት ልዩ ጊዜ።',
      icon: BookOpen,
      color: 'from-blue-400 to-indigo-500',
      light: 'text-blue-500',
      time: 'እሁድ - 3:00 ጥዋት'
    },
    {
      title: 'የመዝሙር ልምምድ',
      desc: 'ለጌታ በንጹህ ልብ ምስጋናን የሚያቀርቡበት እና መዘመርን የሚለማመዱበት ፕሮግራም።',
      icon: Music,
      color: 'from-yellow-400 to-orange-500',
      light: 'text-orange-500',
      time: 'ቅዳሜ - 4:00 ጥዋት'
    },
    {
      title: 'የስነ-ጥበብ ጊዜ',
      desc: 'መጽሐፍ ቅዱሳዊ ታሪኮችን በስዕል እና በተለያዩ የፈጠራ ስራዎች የሚገልጹበት አስደሳች ክፍለ ጊዜ።',
      icon: Palette,
      color: 'from-green-400 to-teal-500',
      light: 'text-teal-500',
      time: 'በየሁለት ሳምንቱ'
    }
  ]

  return (
    <div className="min-h-screen bg-[#f8fbff] dark:bg-[#050505] text-gray-800 dark:text-gray-200 selection:bg-blue-200 dark:selection:bg-blue-900 selection:text-blue-900 dark:selection:text-blue-100 relative overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 pointer-events-none transition-colors">
        <div className="absolute top-[0%] right-[-10%] w-[800px] h-[800px] bg-blue-100/50 dark:bg-blue-900/10 blur-[130px] rounded-full opacity-60 dark:opacity-40" />
        <div className="absolute bottom-[0%] left-[-10%] w-[600px] h-[600px] bg-yellow-50/50 dark:bg-yellow-900/10 blur-[120px] rounded-full opacity-60 dark:opacity-40" />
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
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 text-blue-700 dark:text-blue-400 text-[11px] font-black uppercase tracking-[0.3em] mb-12 shadow-sm transition-colors">
                <Sun className="w-4 h-4 text-yellow-500 animate-spin-slow" />
                የልጆች አገልግሎት
              </div>
              
              <h1 className="text-7xl md:text-9xl lg:text-[140px] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.85] mb-12 uppercase italic transition-colors">
                ቀጣዩ <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500">
                  ተስፋ
                </span>
              </h1>
              
              <p className="text-2xl md:text-3xl text-gray-500 dark:text-gray-400 font-medium max-w-4xl mx-auto leading-tight italic transition-colors">
                "ሕፃናትን ተዉአቸው፥ ወደ እኔም ይመጡ ዘንድ አትከልክሏቸው፤ መንግሥተ ሰማያት እንደነዚህ ላሉት ናትና።" <br />
                <span className="text-sm font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest mt-4 block transition-colors">— ማቴዎስ 19፡14</span>
              </p>
            </motion.div>

            {/* Pulsing Backlight */}
            <motion.div 
               animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
               transition={{ duration: 6, repeat: Infinity }}
               className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyan-200 dark:bg-cyan-900/20 rounded-full blur-[100px] opacity-40 -z-10 transition-colors"
            />
          </div>

          {/* About Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-black uppercase tracking-[0.4em] text-xs mb-8 transition-colors">
                <Heart className="w-4 h-4" /> የእኛ አላማ
              </div>
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-[0.9] tracking-tighter mb-10 italic uppercase transition-colors">
                ትክክለኛውን <br /> <span className="text-blue-300 dark:text-blue-700">መሠረት እንጥላለን።</span>
              </h2>
              <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed mb-8 italic font-medium transition-colors">
                የልጆች አገልግሎት ቤተክርስቲያናችን ትልቅ ቦታ የምትሰጠው ክፍል ነው። ህፃናት ገና በለጋነታቸው የእግዚአብሔርን ፍቅር እና ቃል እንዲያውቁ፣ በመንፈሳዊ ስነ-ምግባር እንዲያድጉ እና ለነገ ታላቅ አገልጋይ እንዲሆኑ እናዘጋጃቸዋለን።
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-10">
                {[
                  { label: "መልካም ስነ-ምግባር", icon: Baby },
                  { label: "መንፈሳዊ ዕውቀት", icon: BookOpen },
                  { label: "የፈጠራ ችሎታ", icon: Palette },
                  { label: "የመሪነት ፀጋ", icon: Sparkles }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-5 rounded-[25px] bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md dark:shadow-none transition-all">
                    <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center flex-shrink-0 transition-colors">
                       <item.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="font-bold text-gray-700 dark:text-gray-300 italic text-sm transition-colors">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
               <div className="absolute inset-0 bg-blue-500/10 dark:bg-blue-900/10 blur-[100px] rounded-full -z-10 transition-colors" />
               <div className="relative group">
                  <div className="absolute inset-0 bg-blue-200 dark:bg-blue-900 rotate-3 rounded-[60px] -z-10 group-hover:rotate-0 transition-transform duration-1000" />
                  <img 
                    src="https://images.unsplash.com/photo-1472162072942-cd5147eb3902?q=80&w=2669&auto=format&fit=crop" 
                    alt="Children playing and learning" 
                    className="w-full aspect-square object-cover rounded-[60px] shadow-2xl border-[12px] border-white dark:border-white/5 transition-colors"
                  />
                  <div className="absolute -bottom-10 -right-10 p-8 bg-white dark:bg-[#111] rounded-[40px] shadow-2xl border border-gray-50 dark:border-white/10 max-w-[200px] hidden md:block transition-colors">
                     <p className="text-xs text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest mb-2 italic transition-colors">ንጹህ ልብ</p>
                     <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map(i => (
                           <div key={i} className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 border-2 border-white dark:border-gray-900 overflow-hidden transition-colors">
                              <img src={`https://i.pravatar.cc/100?u=${i}`} alt="child" />
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </motion.div>
          </div>

          {/* Activities */}
          <div className="mb-48">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-none tracking-tighter italic uppercase mb-6 transition-colors">
                የልጆች <span className="text-blue-200 dark:text-blue-900">ፕሮግራሞች</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {activities.map((act, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.8 }}
                  className="group relative p-12 bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-white dark:border-white/10 rounded-[50px] hover:bg-white dark:hover:bg-white/10 shadow-xl dark:shadow-none hover:-translate-y-4 transition-all duration-500"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${act.color} rounded-[28px] flex items-center justify-center mb-8 shadow-2xl group-hover:rotate-12 transition-transform duration-500`}>
                    <act.icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter italic uppercase transition-colors">{act.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-10 h-24 font-medium italic transition-colors">
                    {act.desc}
                  </p>
                  
                  <div className="flex items-center gap-3 p-4 bg-blue-50/50 dark:bg-blue-900/20 rounded-2xl border border-blue-50 dark:border-blue-900/30 transition-colors">
                     <Sun className={`w-5 h-5 ${act.light}`} />
                     <div>
                       <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-widest transition-colors">የሚካሄድበት ቀን</p>
                       <p className="text-sm text-gray-700 dark:text-gray-200 font-bold transition-colors">{act.time}</p>
                     </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Join CTA */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[70px] bg-gray-900 dark:bg-white p-16 md:p-24 text-center overflow-hidden transition-colors"
          >
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-600/20 blur-[130px] rounded-full" />
              <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-600/10 blur-[100px] rounded-full" />
            </div>

            <div className="relative z-10">
              <h2 className="text-5xl md:text-8xl font-black text-white dark:text-gray-900 leading-none tracking-tighter mb-8 italic uppercase transition-colors">
                ከልጅነት ጀምሮ <br /> <span className="text-blue-400 dark:text-blue-600">በቃሉ ማሳደግ።</span>
              </h2>
              <p className="text-xl text-gray-400 dark:text-gray-500 font-medium mb-12 max-w-2xl mx-auto leading-relaxed italic transition-colors">
                ልጆቻችሁን በመንፈሳዊ መሠረት ላይ ለመገንባት ዛሬውኑ ወደ ቤተክርስቲያናችን ይዘዋቸው ይምጡ። የነገውን ትውልድ አብረን እናብቃ።
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link to="/register" className="group px-12 py-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-[30px] hover:bg-blue-500 dark:hover:bg-blue-600 hover:text-white transition-all shadow-2xl active:scale-95 text-xl font-black italic uppercase flex items-center gap-4">
                  ልጄን አስመዘግባለሁ <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link to="/" className="text-lg font-black text-white dark:text-gray-900 uppercase tracking-widest hover:text-blue-400 dark:hover:text-blue-600 transition-colors">
                  ተመለስ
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

export default ChildrenPage

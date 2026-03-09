import React from 'react'
import { motion } from 'framer-motion'
import { 
  Target, 
  Eye, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Zap,
  Globe,
  Sun,
  Flame
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const VisionPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const visionItems = [
    {
      icon: Flame,
      title: "ተልዕኮ (Mission)",
      desc: "በመስቀሉ ስራ የዳነ፣ በቃሉ የታነጸ እና በመንፈስ ቅዱስ ኃይል የሚመራ ትውልድ ማፍራት። ወንጌልን በዘመናዊ መንገድ ለጥማተኞች ሁሉ ማድረስ።",
      color: "from-orange-500 to-red-600",
      light: "text-orange-600"
    },
    {
      icon: Sun,
      title: "ራዕይ (Vision)",
      desc: "በሀገራችን እና በአለም ዙሪያ የክርስቶስ ብርሃን ሲበራ ማየት። እያንዳንዱ ሰው የጌታን ፍቅር አውቆ ወደ መንግስቱ ሲገባ ማየት የዘወትር ናፍቆታችን ነው።",
      color: "from-yellow-400 to-orange-500",
      light: "text-yellow-600"
    },
    {
      icon: Heart,
      title: "እሴቶቻችን (Core Values)",
      desc: "እውነተኛ ፍቅር፣ ቅድስና፣ እና ተፅዕኖ ፈጣሪ ህይወት። እርስ በእርስ በመተሳሰብ እና በእግዚአብሔር ቃል ላይ በመመስረት ለሌሎች ምሳሌ መሆን።",
      color: "from-pink-500 to-rose-600",
      light: "text-rose-600"
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-indigo-100 dark:selection:bg-indigo-900 selection:text-indigo-900 dark:selection:text-indigo-100 relative overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none transition-colors">
        <div className="absolute top-[-10%] right-[-10%] w-[1000px] h-[1000px] bg-indigo-50/50 dark:bg-indigo-900/10 blur-[150px] rounded-full opacity-60 transition-colors" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-purple-50/50 dark:bg-purple-900/10 blur-[130px] rounded-full opacity-60 transition-colors" />
      </div>

      <main className="pt-48 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Hero Section - Ultra Modern */}
          <div className="relative mb-48 transition-colors">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/10 text-indigo-700 dark:text-indigo-400 text-[11px] font-black uppercase tracking-[0.3em] mb-12 shadow-sm transition-colors">
                <Sparkles className="w-4 h-4 animate-pulse" />
                የህይወት መታደስ እና የዘላለም ተስፋ
              </div>
              
              <h1 className="text-7xl md:text-9xl lg:text-[140px] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.85] mb-12 uppercase italic transition-colors">
                እምነትን <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400">
                  በትውልድ 
                </span> <br /> 
                መካከል።
              </h1>
              
              <p className="text-2xl md:text-3xl text-gray-500 dark:text-gray-400 font-medium max-w-4xl mx-auto leading-tight italic transition-colors">
                "በአንተ ዘንድ የሕይወት ምንጭ አለና፤ በብርሃንህ ብርሃንን እናያለን።" <br />
                <span className="text-sm font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest mt-4 block transition-colors">— መዝሙረ ዳዊት 36፡9</span>
              </p>
            </motion.div>

            {/* Floating decoration */}
            <motion.div 
               animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }}
               transition={{ duration: 6, repeat: Infinity }}
               className="absolute -top-20 -right-10 w-40 h-40 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[40px] blur-3xl opacity-20 dark:opacity-10 -z-10 transition-colors"
            />
          </div>

          {/* Inspirational Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-56 transition-colors">
            {visionItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
                className="group relative p-12 bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-[60px] border border-white/60 dark:border-white/10 shadow-2xl shadow-indigo-100/40 dark:shadow-none hover:bg-white dark:hover:bg-white/10 hover:-translate-y-6 transition-all duration-700"
              >
                <div className={`w-24 h-24 bg-gradient-to-br ${item.color} rounded-[32px] flex items-center justify-center mb-12 shadow-2xl group-hover:scale-110 group-hover:rotate-[10deg] transition-all duration-700`}>
                  <item.icon className="w-12 h-12 text-white" />
                </div>
                
                <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter italic uppercase transition-colors">{item.title}</h3>
                <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium mb-10 italic transition-colors">
                  {item.desc}
                </p>
                
                <div className="flex items-center gap-2 text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest group-hover:gap-4 transition-all">
                  ተጨማሪ <ArrowRight className={`w-5 h-5 ${item.light}`} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Transformation Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center mb-56 transition-colors">
             <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
             >
                <div className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.4em] text-xs mb-8 transition-colors">
                  <Flame className="w-4 h-4" /> የእኛ ልብ
                </div>
                <h2 className="text-6xl md:text-8xl font-black text-gray-900 dark:text-white leading-[0.9] tracking-tighter mb-12 italic uppercase transition-colors">
                  እኛ የምናምነው <br /> <span className="text-gray-300 dark:text-gray-700 transition-colors">በለውጥ ነው።</span>
                </h2>
                <p className="text-2xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed mb-12 max-w-xl italic transition-colors">
                  ጌታ ኢየሱስ ማንኛውንም የተሰበረ ህይወት የማደስ ሃይል አለው። እኛ ደግሞ በጌታ ፍቅር የተሳሰረ፣ እርስ በእርስ የሚደጋገፍ እና የሚዋደድ ቤተሰብ ነን።
                </p>
                <div className="space-y-6">
                  {[
                    "ሁሉን የሚለውጥ የእግዚአብሔር ቃል",
                    "ተፅዕኖ ፈጣሪ እና ቅዱስ የሆነ አኗኗር",
                    "ለሁሉም ክፍት የሆነ የአባትነት ፍቅር",
                    "የሚመጣውን ትውልድ ለታላቅ ክብር ማዘጋጀት"
                  ].map((text, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ x: 20 }}
                      className="flex items-center gap-6 p-6 rounded-[30px] bg-gray-50 dark:bg-white/5 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900/20 transition-all cursor-default"
                    >
                       <div className="w-10 h-10 bg-white dark:bg-black rounded-full flex items-center justify-center shadow-sm text-indigo-600 dark:text-indigo-400 border border-indigo-50 dark:border-white/5 transition-colors">
                          <CheckCircle2 className="w-6 h-6" />
                       </div>
                       <span className="text-xl font-black text-gray-800 dark:text-white italic uppercase transition-colors">{text}</span>
                    </motion.div>
                  ))}
                </div>
             </motion.div>

             <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
             >
                <div className="absolute inset-0 bg-indigo-600/10 dark:bg-indigo-900/5 blur-[100px] rounded-full -z-10 transition-colors" />
                <div className="relative group">
                  <div className="absolute inset-0 bg-indigo-600 dark:bg-indigo-900 rotate-6 rounded-[80px] -z-10 group-hover:rotate-0 transition-transform duration-1000 opacity-20 dark:opacity-10" />
                  <img 
                    src="/assets/modern_hero.png" 
                    alt="Transformation and Light" 
                    className="w-full aspect-[4/5] object-cover rounded-[80px] shadow-2xl border-[16px] border-white dark:border-white/5 ring-1 ring-black/5 transition-colors"
                  />
                  <div className="absolute -bottom-12 -left-12 p-10 glass dark:bg-black/60 backdrop-blur-xl rounded-[40px] shadow-2xl border border-white/50 dark:border-white/10 max-w-[300px] hidden md:block transition-all">
                     <p className="text-3xl font-black text-gray-900 dark:text-white leading-none transition-colors">100%</p>
                     <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest mt-3 italic transition-colors">በክርስቶስ ያለ አዲስ ህይወት</p>
                     <div className="mt-6 flex gap-2">
                        {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 transition-colors" />)}
                     </div>
                  </div>
                </div>
             </motion.div>
          </div>

          {/* Call to Soul Winning CTA */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[80px] bg-gray-900 dark:bg-black/40 p-20 md:p-32 text-center overflow-hidden border border-white/5 transition-colors"
          >
            <div className="absolute top-0 left-0 w-full h-full transition-colors">
              <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-indigo-600/30 dark:bg-indigo-900/20 blur-[120px] rounded-full transition-colors" />
              <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 dark:bg-purple-900/10 blur-[100px] rounded-full transition-colors" />
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.4em] mb-12 transition-colors">
                <Zap className="w-4 h-4 text-yellow-400" /> ህይወትዎን ለጌታ ይስጡ
              </div>
              <h2 className="text-5xl md:text-8xl font-black text-white leading-none tracking-tighter mb-12 italic uppercase transition-colors">
                ዛሬ የህይወትዎ <br /> <span className="text-indigo-400 transition-colors">ምዕራፍ ይለወጥ።</span>
              </h2>
              <p className="text-2xl text-gray-400 font-medium mb-16 max-w-3xl mx-auto leading-relaxed italic transition-colors">
                እግዚአብሔር ለህይወትዎ ታላቅ እቅድ አለው። የዚህ መንፈሳዊ ቤተሰብ አካል በመሆን የእግዚአብሔርን ስራ አብረውን ይስሩ።
              </p>
              
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center transition-colors">
                <Link to="/register" className="group px-16 py-8 bg-white dark:bg-indigo-600 text-gray-900 dark:text-white font-black rounded-[35px] hover:bg-indigo-600 dark:hover:bg-indigo-500 hover:text-white transition-all shadow-2xl active:scale-95 text-2xl font-black italic uppercase flex items-center gap-4">
                  አሁን ይጀምሩ <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link to="/" className="text-xl font-black text-white uppercase tracking-widest hover:text-indigo-400 transition-colors">
                  ወደ መነሻ ገጽ ተመለስ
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

export default VisionPage

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Heart, 
  Users, 
  History, 
  Target, 
  Flame, 
  Zap, 
  CheckCircle2,
  Calendar,
  Award,
  Globe,
  Sun
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const AboutPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const stats = [
    { label: "Established", value: "20+ Yrs", icon: Calendar },
    { label: "Community", value: "5K+", icon: Users },
    { label: "Success Stories", value: "10K+", icon: Heart },
    { label: "Excellence", value: "Top Tier", icon: Award },
  ]

  const pillars = [
    {
      title: "እውነተኛ ፍቅር",
      desc: "በክርስቶስ ኢየሱስ የታየውን መለኮታዊ ፍቅር ለሁሉም ሰው ማሳየት እና መጋራት።",
      icon: Heart,
      color: "from-rose-500 to-pink-600",
      accent: "shadow-rose-500/20"
    },
    {
      title: "መንፈሳዊ ብስለት",
      desc: "በእግዚአብሔር ቃል ላይ በመመስረት የእግዚአብሔርን ህዝብ ለታላቅ አገልግሎት ማዘጋጀት።",
      icon: Flame,
      color: "from-amber-500 to-orange-600",
      accent: "shadow-amber-500/20"
    },
    {
      title: "የማህበረሰብ አገልግሎት",
      desc: "በተዘረጋ እጅ የተቸገሩትን በመርዳት እና ለወገኖቻችን ተስፋ በመሆን ማገልገል።",
      icon: Users,
      color: "from-indigo-500 to-purple-600",
      accent: "shadow-indigo-500/20"
    }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-indigo-600 selection:text-white transition-colors duration-500 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      {/* Cinematic Background Elements */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-[1200px] bg-gradient-to-b from-indigo-50/40 dark:from-indigo-900/10 via-white dark:via-[#050505] to-transparent transition-colors duration-700" />
         <div className="absolute top-[10%] right-[-10%] w-[1000px] h-[1000px] bg-purple-100/20 dark:bg-purple-900/5 blur-[250px] rounded-full animate-float transition-colors" />
         <div className="absolute top-[40%] left-[-5%] w-[800px] h-[800px] bg-indigo-100/20 dark:bg-indigo-900/5 blur-[200px] rounded-full transition-colors" />
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 dark:opacity-20 pointer-events-none" />
      </div>

      <main className="pt-48 md:pt-64 pb-32">
        <div className="max-w-[1700px] mx-auto px-6 md:px-12">
          
          {/* Ultra Cinematic Hero Section */}
          <section className="mb-64 relative overflow-hidden p-1">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              <div className="flex items-center gap-6 mb-16">
                 <div className="w-24 h-[1px] bg-indigo-600 dark:bg-indigo-400" />
                 <span className="text-[12px] font-black uppercase tracking-[0.8em] text-indigo-600 dark:text-indigo-400">Since 2005 • Legacy of Light</span>
              </div>
              
              <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-24">
                 <h1 className="text-8xl md:text-[220px] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.7] uppercase italic select-none">
                    በመስቀሉ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-300 transition-colors drop-shadow-2xl">ስራ የዳነ</span> <br /> ትውልድ።
                 </h1>
                 
                 <div className="max-w-3xl space-y-12 pb-8">
                    <p className="text-3xl md:text-5xl text-gray-400 dark:text-gray-500 font-medium italic leading-[1.1] transition-colors">
                       ቤተክርስቲያናችን ለዘመናት የቆየ የእግዚአብሔር ታማኝነት እና የታላቅ ጸጋ መገለጫ ናት። 
                       የእኛ ጉዞ የእግዚአብሔርን ፍጹም ፍቅር ለሰው ልጆች ሁሉ የምናዳርስበት ነው።
                    </p>
                    <div className="flex flex-wrap gap-6 items-center pt-8">
                       <div className="flex items-center gap-4 bg-gray-900 dark:bg-white text-white dark:text-black px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest transition-colors">
                          <ShieldCheck className="w-5 h-5 text-indigo-400" /> Verfied Ministry
                       </div>
                       <blockquote className="text-xl font-bold text-indigo-600 dark:text-indigo-400 italic transition-colors">
                          "እኛ የምንሰብከው ክርስቶስን ነው!"
                       </blockquote>
                    </div>
                 </div>
              </div>
            </motion.div>
            
            {/* Background Text Overlay */}
            <div className="absolute top-0 right-0 text-[400px] font-black text-gray-900/5 dark:text-white/5 leading-none select-none pointer-events-none italic translate-x-1/4 translate-y-[-15%] transition-colors">
               ABOUT
            </div>
          </section>

          {/* Premium Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-64 transition-colors">
             {stats.map((stat, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1, duration: 0.8 }}
                 className="group relative p-12 bg-white dark:bg-white/5 rounded-[60px] border border-gray-100 dark:border-white/5 shadow-2xl dark:shadow-none hover:-translate-y-4 hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-700 text-center overflow-hidden"
               >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-[30px] flex items-center justify-center mx-auto mb-8 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 group-hover:rotate-[10deg] transition-all">
                       <stat.icon className="w-10 h-10" />
                    </div>
                    <p className="text-6xl font-black text-gray-900 dark:text-white tracking-tighter italic uppercase mb-2 transition-colors">{stat.value}</p>
                    <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.4em] transition-colors">{stat.label}</p>
                  </div>
               </motion.div>
             ))}
          </div>

          {/* The Narrative Section - Asymmetric Bento Feel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center mb-64 transition-colors">
             <motion.div
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="lg:col-span-12 xl:col-span-7 relative"
             >
                <div className="absolute top-0 right-[-10%] w-[800px] h-[800px] bg-indigo-600/10 blur-[200px] rounded-full -z-10 transition-colors" />
                <div className="relative group perspective-1000">
                   <div className="absolute inset-0 bg-indigo-600 dark:bg-indigo-900 rotate-2 rounded-[120px] opacity-10 blur-2xl group-hover:rotate-0 transition-all duration-1000" />
                   <div className="relative aspect-video rounded-[120px] overflow-hidden border-[20px] border-white dark:border-white/5 shadow-[0_80px_150px_-30px_rgba(0,0,0,0.3)] transition-colors">
                      <img 
                        src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=1200" 
                        alt="Our Legacy" 
                        className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[3000ms]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity" />
                   </div>
                   
                   <div className="absolute -bottom-16 -right-16 glass dark:glass-dark p-16 rounded-[60px] shadow-3xl border border-white dark:border-white/10 max-w-[450px] transition-all group-hover:scale-[1.02]">
                      <History className="w-14 h-14 text-indigo-600 dark:text-indigo-400 mb-8 transition-colors" />
                      <h4 className="text-3xl font-black text-gray-900 dark:text-white mb-6 uppercase italic transition-colors">ታሪካችን (The History)</h4>
                      <p className="text-xl text-gray-500 dark:text-gray-400 font-medium italic leading-relaxed transition-colors">
                         ከሁለት አስርት አመታት በፊት በትንሽ የጸሎት ቤት የተጀመረው አገልግሎታችን ዛሬ በሺዎች የሚቆጠሩ ሰዎችን ህይወት የሚለውጥ ታላቅ ማህበረሰብ ለመሆን በቅቷል።
                      </p>
                   </div>
                </div>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="lg:col-span-12 xl:col-span-5 space-y-16"
             >
                <div className="relative pl-12">
                   <div className="absolute left-0 top-0 w-2 h-full bg-gradient-to-b from-indigo-600 to-transparent rounded-full" />
                   <div className="inline-flex items-center gap-3 text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.5em] text-xs mb-8 transition-colors">
                      <Target className="w-6 h-6" /> Mission 2030
                   </div>
                   <h2 className="text-7xl md:text-[100px] font-black text-gray-900 dark:text-white leading-[0.85] tracking-tighter mb-12 italic uppercase transition-colors">
                      ትኩረታችን <br /> <span className="opacity-40">ምእመኑ ነው።</span>
                   </h2>
                   <p className="text-2xl text-gray-400 dark:text-gray-500 font-medium leading-relaxed italic transition-colors">
                      እኛ በቃላት ብቻ ሳይሆን በተግባር የእግዚአብሔርን መንግስት ለመገንባት የምንተጋ ሰዎች ነን። እያንዳንዱ አገልግሎታችን የአንድን ሰው ህይወት ለዘላለም የመለወጥ አቅም አለው።
                   </p>
                </div>

                <div className="grid gap-6">
                   {[
                     "በመንፈስ ቅዱስ ኃይል መመራት",
                     "እውነተኛውን የክርስቶስ ህይወት መኖር",
                     "ለትውልድ የሚተርፍ ቅርስ መገንባት",
                     "ፍቅርን ለጥማተኞች ሁሉ ማዳረስ"
                   ].map((text, i) => (
                     <div key={i} className="flex items-center gap-8 p-10 rounded-[45px] bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:border-indigo-500/30 dark:hover:border-indigo-400/20 shadow-xl hover:shadow-2xl transition-all group cursor-default">
                        <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/40 rounded-3xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all">
                           <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <span className="text-2xl font-black text-gray-800 dark:text-white italic uppercase tracking-wider transition-colors">{text}</span>
                     </div>
                   ))}
                </div>
             </motion.div>
          </div>

          {/* Core Values Section - Ultra Card Layout */}
          <section className="mb-64">
             <div className="text-center mb-40 relative">
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 text-[180px] font-black text-gray-900/5 dark:text-white/5 select-none pointer-events-none transition-colors">VALUES</div>
                <h4 className="text-[12px] font-black uppercase tracking-[1.2em] text-indigo-600 dark:text-indigo-400 mb-10 transition-colors">Our Essence</h4>
                <h2 className="text-8xl md:text-[120px] font-black text-gray-900 dark:text-white tracking-tighter italic uppercase transition-colors">መሰረቶቻችን።</h2>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-12 transition-colors">
                {pillars.map((pillar, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.8 }}
                    className="group relative p-16 rounded-[110px] overflow-hidden border border-gray-100 dark:border-white/5 bg-white/40 dark:bg-white/5 backdrop-blur-xl transition-all duration-700 hover:-translate-y-8 hover:shadow-[0_80px_150px_-30px_rgba(0,0,0,0.1)] dark:hover:shadow-none"
                  >
                     <div className={`absolute top-0 right-0 w-80 h-80 bg-gradient-to-br ${pillar.color} opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 blur-[80px] transition-all duration-1000`} />
                     <div className={`w-36 h-36 bg-gradient-to-br ${pillar.color} ${pillar.accent} rounded-[45px] flex items-center justify-center mb-20 shadow-2xl transition-all duration-1000 group-hover:scale-110 group-hover:rotate-[15deg]`}>
                        <pillar.icon className="w-16 h-16 text-white" />
                     </div>
                     <h3 className="text-5xl font-black text-gray-900 dark:text-white mb-10 tracking-tighter italic uppercase transition-colors">{pillar.title}</h3>
                     <p className="text-2xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium italic transition-colors">
                        {pillar.desc}
                     </p>
                  </motion.div>
                ))}
             </div>
          </section>

          {/* Massive Cinematic CTA */}
          <section className="relative">
             <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative rounded-[150px] bg-gray-900 dark:bg-white p-32 md:p-64 text-center overflow-hidden transition-colors duration-700 shadow-[0_100px_200px_-50px_rgba(0,0,0,0.4)] dark:shadow-none"
             >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 dark:opacity-5 transition-opacity" />
                <div className="absolute top-0 right-0 w-[1400px] h-[1400px] bg-indigo-600/30 dark:bg-indigo-600/10 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2" />
                
                <div className="relative z-10 max-w-6xl mx-auto space-y-20">
                   <div className="inline-flex items-center gap-6 px-12 py-5 bg-white/10 dark:bg-black/5 backdrop-blur-3xl rounded-full border border-white/20 dark:border-black/5 text-white dark:text-black text-[12px] font-black uppercase tracking-[0.8em] transition-colors">
                      <Zap className="w-8 h-8 text-yellow-400 fill-yellow-400" /> Start Your Journey
                   </div>
                   <h2 className="text-8xl md:text-[180px] font-black text-white dark:text-black tracking-tighter leading-none mb-12 uppercase italic transition-colors">
                      አዲስ ታሪክ <br /> <span className="opacity-40 font-black">አብረን እንጽፍ።</span>
                   </h2>
                   <p className="text-3xl md:text-5xl text-gray-400 dark:text-gray-500 font-medium italic leading-tight transition-colors">
                      የእግዚአብሔር ቤተሰብ በመሆን ታላቅ ለውጥ ለማምጣት ዝግጁ ነዎት? ዛሬውኑ ይቀላቀሉን።
                   </p>
                   
                   <div className="flex flex-col md:flex-row gap-16 justify-center items-center pt-16">
                      <Link to="/signup" className="group px-24 py-12 bg-indigo-600 text-white dark:bg-black rounded-[50px] font-black italic uppercase text-4xl shadow-3xl hover:bg-white hover:text-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white transition-all active:scale-95 flex items-center gap-8">
                         አሁን ይጀምሩ <ArrowRight className="w-12 h-12 group-hover:translate-x-4 transition-transform" />
                      </Link>
                      <Link to="/" className="text-2xl font-black text-white dark:text-black uppercase tracking-[0.8em] hover:opacity-60 transition-all transition-colors">
                         BACK TO CORE
                      </Link>
                   </div>
                </div>
             </motion.div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AboutPage

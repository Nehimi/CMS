import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import Mission from '../components/Mission'
import NewsFeed from '../components/NewsFeed'
import Offerings from '../components/Offerings'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'
import { 
  Users, 
  Calendar, 
  DollarSign, 
  Megaphone, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight,
  Layout,
  User,
  Zap,
  Star,
  UserPlus,
  ArrowRight,
  Sparkles
} from 'lucide-react'
import { Link } from 'react-router-dom'

const DashboardSneakPeek = () => (
  <section className="py-48 bg-white dark:bg-[#050505] relative overflow-hidden transition-colors duration-300">
    <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-40 items-center relative z-10">
       <div className="relative group perspective-1000">
          <div className="absolute inset-0 bg-indigo-600/10 dark:bg-indigo-600/5 blur-[150px] group-hover:bg-indigo-600/20 transition-all -z-10" />
          <div className="rounded-[100px] overflow-hidden border-[20px] border-white dark:border-white/5 shadow-[0_100px_200px_-50px_rgba(0,0,0,0.3)] hover:rotate-2 transition-transform duration-1000">
            <img 
              src="/assets/dashboard.png" 
              alt="Dashboard Ultra" 
              className="w-full h-auto grayscale-[80%] group-hover:grayscale-0 transition-all duration-[2000ms]"
            />
          </div>
       </div>
       <div className="space-y-16">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-indigo-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600">Analytics & Control</span>
          </div>
          <h2 className="text-7xl md:text-[100px] font-black text-gray-900 dark:text-white leading-[0.85] tracking-tighter uppercase italic">
            የአስተዳዳሪ <br/> <span className="text-gray-300 dark:text-gray-700">ዳሽቦርድ።</span>
          </h2>
          <div className="space-y-10">
             {[
               "በወርሃዊ አዝማሚያዎች ላይ የእውነተኛ ጊዜ ትንታኔ",
               "ለቡድን መሪዎች እንከን የለሽ ባለብዙ-ሚና ፈቃዶች",
               "አውቶሜትድ የፋይናንስ ሪፖርቶች እና ስታቲስቲክስ"
             ].map((text, i) => (
               <div key={i} className="flex items-start gap-8 group">
                 <div className="mt-1 w-12 h-12 bg-gray-50 dark:bg-white/5 text-indigo-600 rounded-[20px] flex items-center justify-center flex-shrink-0 border border-indigo-50 dark:border-white/5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                   <ShieldCheck className="w-6 h-6" />
                 </div>
                 <p className="text-2xl text-gray-400 dark:text-gray-500 font-medium italic leading-relaxed group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{text}</p>
               </div>
             ))}
          </div>
          <button className="flex items-center gap-6 text-indigo-600 dark:text-indigo-400 font-black italic uppercase text-xs tracking-[0.4em] hover:gap-10 transition-all">
            ስለ ትንታኔዎቻችን የበለጠ ይወቁ <ArrowRight className="w-6 h-6" />
          </button>
       </div>
    </div>
  </section>
)

const Ministries = () => (
  <section className="py-48 bg-[#fafafa] dark:bg-black/20 relative overflow-hidden transition-colors duration-300">
    <div className="max-w-[1440px] mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-40 items-center">
         <div className="order-2 lg:order-1 relative">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="rounded-[100px] overflow-hidden shadow-[0_80px_150px_-30px_rgba(0,0,0,0.2)] border-[20px] border-white dark:border-white/5 group"
            >
              <img src="/assets/groups.png" alt="Ministries Ultra" className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-1000" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="absolute -bottom-16 -right-16 p-10 bg-white/90 dark:bg-black/90 backdrop-blur-2xl rounded-[50px] shadow-3xl border border-white dark:border-white/5 gap-6 items-center max-w-[350px] hidden md:flex"
            >
               <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center overflow-hidden border-4 border-white dark:border-white/5 shadow-xl">
                  <User className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
               </div>
               <div>
                  <h4 className="text-xl font-black text-gray-900 dark:text-white italic uppercase">የአባላት መገለጫ</h4>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest mt-2">Connecting Souls</p>
               </div>
            </motion.div>
         </div>

         <div className="order-1 lg:order-2 space-y-16">
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-indigo-600" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600">Community & Growth</span>
            </div>
            <h3 className="text-7xl md:text-[100px] font-black text-gray-900 dark:text-white leading-[0.8] tracking-tighter uppercase italic">አገልገሎቶች እና <br/> <span className="text-gray-300 dark:text-gray-700">ግሩፖች።</span></h3>
            <p className="text-2xl text-gray-400 dark:text-gray-500 font-medium leading-relaxed italic">
              እንደ መዘምራን፣ ወጣቶችና የጸሎት ቡድን ያሉ የራሳቸው የጋራ መወያያ ቦታ ኖሯቸው አብረው እንዲያገለግሉ በሚያስችል መልኩ የተዘጋጀ።
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {['የመዘምራን አገልግሎት', 'የወጣቶች ሚኒስትሪ', 'የጸሎት ተዋጊዎች', 'የልጆች አገልግሎት', 'የሚዲያ ሚኒስትሪ', 'የሴቶች ሚኒስትሪ', 'የማህበራዊ አገልግሎት', 'የወንጌል ስርጭት'].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-8 bg-white dark:bg-white/5 rounded-[35px] shadow-xl border border-gray-50 dark:border-white/5 hover:shadow-2xl transition-all cursor-pointer group">
                  <div className="w-4 h-4 bg-indigo-600 rounded-full group-hover:scale-150 transition-transform" />
                  <span className="text-lg font-black text-gray-800 dark:text-white italic uppercase">{item}</span>
                </div>
              ))}
            </div>
         </div>
      </div>
    </div>
  </section>
)

const CTA = () => (
  <section className="py-48 px-6 md:px-12 relative overflow-hidden bg-white dark:bg-black transition-colors duration-300">
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-[1440px] mx-auto rounded-[120px] bg-gray-900 dark:bg-black/40 p-20 md:p-40 relative overflow-hidden shadow-[0_120px_200px_-50px_rgba(0,0,0,0.4)] border border-white/5"
    >
       <div className="absolute top-0 right-0 w-[1200px] h-[1200px] bg-indigo-600/10 blur-[200px] rounded-full translate-x-1/2 -translate-y-1/2" />
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
       
       <div className="relative text-center max-w-5xl mx-auto space-y-20">
          <div className="inline-block px-10 py-4 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.5em]">
             የእምነት ጥሪ
          </div>
          <h2 className="text-6xl md:text-[140px] font-black text-white tracking-tighter leading-[0.75] uppercase italic">ለአገልግሎት እና <br/> ለልህቀት <span className="opacity-30">የተሰጠ።</span></h2>
          <p className="text-2xl md:text-4xl text-gray-400 font-medium leading-relaxed italic max-w-4xl mx-auto">በመጋቢነት ስራችንን ለማቀላጠፍ እና በእምነት ተልዕኮአችን ላይ የበለጠ ትኩረት ለማድረግ ዘመናዊ መንገዶችን እንጠቀማለን።</p>
          
          <div className="flex flex-col sm:flex-row gap-10 justify-center pt-10">
            <Link to="/signup" className="w-full sm:w-auto">
              <button className="w-full px-20 py-10 bg-white dark:bg-white text-gray-900 font-black rounded-[40px] hover:bg-indigo-600 hover:text-white transition-all shadow-3xl active:scale-95 text-2xl italic uppercase flex items-center justify-center gap-4">
                <UserPlus className="w-8 h-8" /> አሁን ይመዝገቡ
              </button>
            </Link>
            <button className="w-full sm:w-auto px-20 py-10 bg-white/5 text-white font-black rounded-[40px] border-4 border-white/10 backdrop-blur-3xl hover:bg-white/10 hover:border-white transition-all active:scale-95 text-2xl italic uppercase flex items-center justify-center gap-4">
              <Layout className="w-8 h-8" /> ፖርታሉን ይግቡ
            </button>
          </div>
       </div>
    </motion.div>
  </section>
)

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const features = [
    { icon: Users, title: "የአባላት አስተዳደር", description: "ምእመናንን፣ የለጋሾችን መዝገቦች እና የአባላትን ተሳትፎ መረጃዎችን ያለ ምንም ጥረት ያቀናብሩ።", delay: 0.1 },
    { icon: Calendar, title: "የፕሮግራም ዝግጅት", description: "የአገልገሎት መርሃ ግብሮችን፣ ልዩ ዝግጅቶችን እና የበጎ ፈቃደኞች አስተዳደርን ያቀላጥፉ።", delay: 0.2 },
    { icon: DollarSign, title: "የገንዘብ ቁጥጥር", description: "ለአስራት፣ ለስጦታዎች እና ለተለዩ ፈንዶች ደህንነቱ የተጠበቀ እና ግልጽ ቁጥጥር።", delay: 0.3 },
    { icon: Megaphone, title: "የተቀናጀ ግንኙነት", description: "መላውን ማህበረሰብ በአንድ ጊዜ መረጃ ለማድረስ የሚያስችል ማዕከላዊ የማስታወቂያ ማዕከል።", delay: 0.4 },
    { icon: ShieldCheck, title: "በሚና ላይ የተመሰረተ ደህንነት", description: "ለመረጃ ግላዊነት ለአስተዳዳሪዎች፣ ለፓስተሮች እና ለአባላት ጥንቃቄ የተሞላበት የፈቃድ ቁጥጥሮች።", delay: 0.5 },
    { icon: CheckCircle2, title: "የአውቶሜትድ ሪፖርቶች", description: "ለተገኝነት፣ ለእድገት እና ለሳምንታዊ መዋጮዎች አጠቃላይ ሪፖርቶችን ያመነጩ።", delay: 0.6 }
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-indigo-600 selection:text-white overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Hero />
      
      <section id="አገልግሎቶች" className="py-48 relative bg-white dark:bg-[#050505] transition-colors duration-300">
        <div className="max-w-[1440px] mx-auto px-6 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-40 gap-16 border-b border-gray-100 dark:border-white/5 pb-20">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-10 justify-center lg:justify-start">
                <div className="w-12 h-[1px] bg-indigo-600" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600">Smart Automation</span>
              </div>
              <h3 className="text-7xl md:text-[140px] font-black text-gray-900 dark:text-white tracking-tighter leading-[0.75] uppercase italic">የውስጥ <br/> <span className="text-gray-300 dark:text-gray-700">አስተዳደር።</span></h3>
            </div>
            <p className="text-2xl text-gray-400 dark:text-gray-500 font-medium max-w-md italic leading-relaxed text-right">
              ቤተክርስቲያናችንን በተሻለ ሁኔታ ለማገልገል የሚያግዙ የተቀናጁ የዲጂታል መሣሪያዎች።
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {features.map((feature, i) => <FeatureCard key={i} {...feature} />)}
          </div>
        </div>
      </section>

      <Mission />
      <DashboardSneakPeek />
      <NewsFeed />
      <Ministries />
      
      {/* Testimonials - Ultra Composition */}
      <section className="py-48 bg-white dark:bg-black relative overflow-hidden transition-colors duration-300">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-40 space-y-12">
            <div className="inline-flex items-center gap-4 px-8 py-3 bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/20 rounded-full text-indigo-700 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.4em]">
               <Star className="w-4 h-4 fill-indigo-600 dark:fill-indigo-400" /> Community Voices
            </div>
            <h3 className="text-7xl md:text-[140px] font-black text-gray-900 dark:text-white tracking-tighter leading-none uppercase italic">የምእመናን <br/> <span className="text-gray-300 dark:text-gray-700">ድምጽ።</span></h3>
          </div>
          
          <div className="relative max-w-[1200px] mx-auto group">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }} 
               whileInView={{ opacity: 1, scale: 1 }} 
               viewport={{ once: true }}
               className="relative rounded-[120px] overflow-hidden shadow-[0_120px_200px_-50px_rgba(0,0,0,0.3)] border-[25px] border-white dark:border-white/5 ring-1 ring-black/5"
             >
                <img src="/assets/testimonies.png" alt="Testimonies Pro" className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-[2000ms]" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
                <div className="absolute bottom-16 left-16 right-16 text-white text-center">
                   <p className="text-3xl md:text-5xl font-black italic mb-8 leading-tight tracking-tight uppercase">"ይህ ስርዓት በቤተክርስቲያናችን ያለውን አገልግሎት በከፍተኛ ሁኔታ ቀይሮታል!"</p>
                   <div className="flex items-center justify-center gap-4">
                      <div className="w-[40px] h-[1px] bg-white/40" />
                      <p className="text-sm font-black uppercase tracking-[0.5em] text-indigo-400">Our Community</p>
                      <div className="w-[40px] h-[1px] bg-white/40" />
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      <Offerings />
      
      {/* Verse of the Day - Premium Section */}
      <section className="py-48 bg-[#fafafa] dark:bg-black relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-600/30 to-transparent" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="w-20 h-20 bg-indigo-600 rounded-[30px] flex items-center justify-center mx-auto shadow-2xl shadow-indigo-500/40">
              <Sparkles className="w-10 h-10 text-white fill-white" />
            </div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.6em] text-indigo-600 dark:text-indigo-400">የእለቱ ጥቅስ</h4>
            <p className="text-4xl md:text-6xl font-black italic text-gray-900 dark:text-white leading-tight tracking-tighter uppercase">
              "እግዚአብሔር ብርሃኔና መድኃኒቴ ነው፤ የሚያስፈራኝ ማን ነው? እግዚአብሔር የሕይወቴ መታመኛ ነው፤ የሚያስደነግጠኝ ማን ነው?"
            </p>
            <div className="flex items-center justify-center gap-6 pt-8">
              <div className="w-12 h-[1px] bg-gray-300 dark:bg-gray-700" />
              <span className="text-xl font-black text-gray-500 italic uppercase">መዝሙር 27:1</span>
              <div className="w-12 h-[1px] bg-gray-300 dark:bg-gray-700" />
            </div>
          </motion.div>
        </div>
      </section>

      <CTA />
      <Footer />
    </div>
  )
}

export default LandingPage

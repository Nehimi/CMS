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
  Globe,
  User,
  Video,
  Star,
  UserPlus
} from 'lucide-react'
import { Link } from 'react-router-dom'

const DashboardSneakPeek = () => (
  <section className="py-24 bg-gray-50 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
       <div className="relative group">
          <div className="absolute inset-0 bg-indigo-600/5 blur-3xl group-hover:bg-indigo-600/10 transition-colors -z-10" />
          <div className="rounded-[32px] overflow-hidden border-8 border-white shadow-2xl ring-1 ring-black/5">
            <img 
              src="/assets/dashboard.png" 
              alt="Dashboard Management" 
              className="w-full h-auto grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
       </div>
       <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight text-gray-900">ለተሻለ ውሳኔ አሰልጣኝ የአስተዳዳሪ ዳሽቦርድ</h2>
          <div className="space-y-6">
             {[
               "በወርሃዊ አዝማሚያዎች ላይ የእውነተኛ ጊዜ ትንታኔ",
               "ለቡድን መሪዎች እንከን የለሽ ባለብዙ-ሚና ፈቃዶች",
               "ሪፖርቶችን ወደ ውጭ የመላክ ችሎታ ያላቸው አውቶሜትድ የፋይናንስ ሪፖርቶች"
             ].map((text, i) => (
               <div key={i} className="flex items-start gap-4">
                 <div className="mt-1 w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                   <ShieldCheck className="w-4 h-4" />
                 </div>
                 <p className="text-lg text-gray-600 font-medium">{text}</p>
               </div>
             ))}
          </div>
          <button className="mt-12 flex items-center gap-2 text-indigo-600 font-bold hover:gap-4 transition-all">
            ስለ ትንታኔዎቻችን የበለጠ ይወቁ <ChevronRight className="w-5 h-5" />
          </button>
       </div>
    </div>
  </section>
)

const Ministries = () => (
  <section className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
         <div className="order-2 lg:order-1 relative">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white ring-1 ring-black/5"
            >
              <img src="/assets/groups.png" alt="Ministry Groups" className="w-full h-auto" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="absolute -bottom-10 -right-10 p-6 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white flex gap-4 items-center max-w-[280px] hidden md:flex"
            >
               <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-indigo-200">
                  <User className="w-8 h-8 text-indigo-600" />
               </div>
               <div>
                  <h4 className="font-bold text-gray-900">የአባላት መገለጫ</h4>
                  <p className="text-xs text-gray-500 italic">"እንደ አንድ አካል የተሳሰርን"</p>
               </div>
            </motion.div>
         </div>

         <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-indigo-600 text-sm font-bold uppercase tracking-widest mb-4">የቡድን ግንኙነት</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">አገልገሎቶች እና ግሩፖች</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              እንደ መዘምራን፣ ወጣቶችና የጸሎት ቡድን ያሉ የራሳቸው የጋራ መወያያ ቦታ ኖሯቸው አብረው እንዲያገለግሉ በሚያስችል መልኩ የተዘጋጀ።
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['የመዘምራን አገልግሎት', 'የወጣቶች ሚኒስትሪ', 'የጸሎት ተዋጊዎች', 'የልጆች አገልግሎት'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  <span className="font-medium text-gray-800">{item}</span>
                </div>
              ))}
            </div>
         </div>
      </div>
    </div>
  </section>
)

const CTA = () => (
  <section className="py-24 px-4 md:px-6 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full bg-indigo-600 -z-20" />
    <div className="absolute bottom-0 left-0 w-full h-[50%] bg-white -z-20" />
    
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-7xl mx-auto rounded-[60px] bg-gradient-to-br from-indigo-500 to-indigo-700 p-12 md:p-32 relative overflow-hidden shadow-[0_40px_100px_-20px_rgba(79,70,229,0.3)] border-b-8 border-indigo-800"
    >
       <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white opacity-5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
       
       <div className="relative text-center max-w-3xl mx-auto space-y-12">
          <div className="inline-block px-6 py-2 bg-indigo-400/30 backdrop-blur-md rounded-full border border-white/20 text-white text-xs font-black uppercase tracking-[0.3em] mb-4">
             የእምነት ጥሪ
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-6">ለአገልግሎት እና ለልህቀት የተሰጠ</h2>
          <p className="text-xl md:text-2xl text-indigo-100 font-medium leading-relaxed max-w-2xl mx-auto">በመጋቢነት ስራችንን ለማቀላጠፍ እና በእምነት ተልዕኮአችን ላይ የበለጠ ትኩረት ለማድረግ ቴክኖሎጂን መጠቀም።</p>
          <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center pt-8">
            <Link to="/register" className="w-full sm:w-auto">
              <button className="w-full px-12 py-7 bg-white text-indigo-700 font-black rounded-[32px] hover:scale-105 transition-all shadow-2xl active:scale-95 text-xl flex items-center justify-center gap-3">
                <UserPlus className="w-6 h-6" /> አሁን ይመዝገቡ
              </button>
            </Link>
            <button className="w-full sm:w-auto px-12 py-7 bg-indigo-800/20 text-white font-black rounded-[32px] border-2 border-white/20 backdrop-blur-md hover:bg-white/10 transition-all active:scale-95 text-xl flex items-center justify-center gap-3">
              <Layout className="w-6 h-6" /> ፖርታሉን ይግቡ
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
    <div className="min-h-screen bg-white bg-noise selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1000px] bg-gradient-to-b from-indigo-50/50 to-transparent" />
        <div className="absolute top-[10%] -right-[10%] w-[600px] h-[600px] bg-indigo-200/20 blur-[120px] rounded-full animate-pulse" />
      </div>

      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <Hero />
      
      <section id="አገልግሎቶች" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.4em] mb-6 text-gray-900">አውቶሜሽን</h2>
              <h3 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-none">የውስጥ አስተዳደር <br/> <span className="text-gray-300">በዘመናዊ መልኩ</span></h3>
            </div>
            <p className="text-gray-500 font-bold max-w-sm mb-2 uppercase tracking-widest text-xs leading-relaxed">
              ቤተክርስቲያናችንን በተሻለ ሁኔታ ለማገልገል የሚያግዙ የተቀናጁ የዲጂታል መሣሪያዎች።
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => <FeatureCard key={i} {...feature} />)}
          </div>
        </div>
      </section>

      <Mission />
      <DashboardSneakPeek />
      <NewsFeed />
      <Ministries />
      
      {/* Testimonials - Simplified Composition */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-center uppercase">ምስክርነቶች</h2>
            <h3 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-none italic uppercase">የምእመናን ድምጽ</h3>
          </div>
          <div className="relative max-w-5xl mx-auto">
             <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className="relative rounded-[60px] overflow-hidden shadow-2xl border-[16px] border-white ring-1 ring-black/5">
                <img src="/assets/testimonies.png" alt="Testimonies" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-12 left-12 right-12 text-white">
                   <p className="text-2xl font-black italic mb-4">"ይህ ስርዓት በቤተክርስቲያናችን ያለውን አገልግሎት በከፍተኛ ሁኔታ ቀይሮታል!"</p>
                   <p className="text-sm font-bold uppercase tracking-widest text-indigo-200">ማህበረሰባችን</p>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      <Offerings />
      <CTA />
      <Footer />
    </div>
  )
}

export default LandingPage

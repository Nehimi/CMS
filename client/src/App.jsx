import React from 'react'
import { 
  Users, 
  Calendar, 
  DollarSign, 
  Megaphone, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  Menu,
  X,
  Heart,
  MessageCircle,
  Share2,
  Video,
  User,
  Zap,
  Star,
  Globe,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Layout,
  BookOpen,
  Music,
  Smile,
  HeartHandshake
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="p-8 bg-white border border-gray-100 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(79,70,229,0.08)] transition-all duration-500 group relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-indigo-100/50 transition-colors" />
    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-100 group-hover:rotate-6 transition-transform duration-300">
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug">{title}</h3>
    <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-4">{description}</p>
    <div className="flex items-center text-indigo-600 font-bold text-sm gap-1 group-hover:gap-2 transition-all">
      ተጨማሪ ይመልከቱ <ArrowRight className="w-4 h-4" />
    </div>
  </motion.div>
)

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const features = [
    {
      icon: Users,
      title: "የአባላት አስተዳደር",
      description: "ምእመናንን፣ የለጋሾችን መዝገቦች እና የአባላትን ተሳትፎ መረጃዎችን ያለ ምንም ጥረት ያቀናብሩ።",
      delay: 0.1
    },
    {
      icon: Calendar,
      title: "የፕሮግራም ዝግጅት",
      description: "የአገልገሎት መርሃ ግብሮችን፣ ልዩ ዝግጅቶችን እና የበጎ ፈቃደኞች አስተዳደርን ያቀላጥፉ።",
      delay: 0.2
    },
    {
      icon: DollarSign,
      title: "የገንዘብ ቁጥጥር",
      description: "ለአስራት፣ ለስጦታዎች እና ለተለዩ ፈንዶች ደህንነቱ የተጠበቀ እና ግልጽ ቁጥጥር።",
      delay: 0.3
    },
    {
      icon: Megaphone,
      title: "የተቀናጀ ግንኙነት",
      description: "መላውን ማህበረሰብ በአንድ ጊዜ መረጃ ለማድረስ የሚያስችል ማዕከላዊ የማስታወቂያ ማዕከል።",
      delay: 0.4
    },
    {
      icon: ShieldCheck,
      title: "በሚና ላይ የተመሰረተ ደህንነት",
      description: "ለመረጃ ግላዊነት ለአስተዳዳሪዎች፣ ለፓስተሮች እና ለአባላት ጥንቃቄ የተሞላበት የፈቃድ ቁጥጥሮች።",
      delay: 0.5
    },
    {
      icon: CheckCircle2,
      title: "የአውቶሜትድ ሪፖርቶች",
      description: "ለተገኝነት፣ ለእድገት እና ለሳምንታዊ መዋጮዎች አጠቃላይ ሪፖርቶችን ያመነጩ።",
      delay: 0.6
    }
  ]

  return (
    <div className="min-h-screen bg-white bg-noise selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1000px] bg-gradient-to-b from-indigo-50/50 to-transparent" />
        <div className="absolute top-[10%] -right-[10%] w-[600px] h-[600px] bg-indigo-200/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[20%] -left-[10%] w-[500px] h-[500px] bg-purple-100/30 blur-[100px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] border-b border-gray-100 bg-white/70 backdrop-blur-3xl">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400" />
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-200 group-hover:rotate-[360deg] transition-transform duration-1000">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-gray-900 leading-none">በመስቀሉ ስራ የተዋጀን</span>
              <span className="text-xs font-black text-indigo-600 uppercase tracking-[0.3em] mt-2">ቤተክርስቲያን</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-12">
            {['ራዕያችን', 'አገልግሎቶች', 'ዜና', 'ኩነቶች'].map((link, i) => (
              <a key={i} href={`#${link}`} className="text-xs font-black text-gray-400 hover:text-indigo-600 transition-all uppercase tracking-[0.2em] relative group">
                {link}
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-indigo-600 group-hover:w-full transition-all duration-300 rounded-full" />
              </a>
            ))}
            <div className="h-4 w-px bg-gray-200" />
            <button className="px-10 py-4 bg-gray-900 text-white text-[10px] font-black rounded-2xl hover:bg-indigo-600 hover:shadow-2xl hover:shadow-indigo-200 transition-all active:scale-95 uppercase tracking-widest">
              መግቢያ
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-4 bg-gray-50 rounded-2xl text-gray-900">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Hero Section - Overhauled */}
      <section className="relative pt-32 pb-32 md:pt-56 md:pb-56 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="z-10"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-[0.2em] mb-10 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
              የዲጂታል አገልግሎት ማዕከል
            </div>
            <h1 className="text-5xl md:text-8xl lg:text-[100px] font-black text-gray-900 leading-[0.9] mb-10 tracking-tighter">
              እምነትን <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-400">ከዲጂታል</span> <br/> ጋር ማገናኘት
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 mb-14 leading-relaxed max-w-xl font-medium">
              በመስቀሉ ስራ የተዋጀን ቤተክርስቲያን ዘመናዊ የአስተዳደር ስርዓት። ምእመናንን ለማገልገል እና ወንጌልን ለማስፋፋት የተዘጋጀ።
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="px-12 py-7 bg-indigo-600 text-white font-black rounded-[32px] hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 flex items-center justify-center gap-4 group active:scale-95 text-xl">
                አሁን ይጀምሩ <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="px-12 py-7 bg-white text-gray-900 font-black rounded-[32px] border-2 border-gray-100 hover:border-indigo-600 transition-all flex items-center justify-center gap-4 active:scale-95 shadow-sm text-xl group">
                <Video className="w-6 h-6 text-indigo-600 group-hover:scale-110 transition-transform" /> ማሳያ
              </button>
            </div>
            
            <div className="mt-20 flex items-center gap-16 border-t border-gray-100 pt-12">
              <div className="flex flex-col">
                 <p className="text-5xl font-black tracking-tighter text-indigo-600 leading-none">5K+</p>
                 <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-3 italic">አባላት</p>
              </div>
              <div className="w-px h-16 bg-gray-100" />
              <div className="flex flex-col">
                 <p className="text-5xl font-black tracking-tighter text-indigo-600 leading-none">24/7</p>
                 <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-3 italic">መንፈሳዊ ድጋፍ</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
             animate={{ opacity: 1, scale: 1, rotate: 0 }}
             transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
             className="relative lg:h-[800px] flex items-center"
          >
            <div className="relative w-full aspect-[4/5] rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] border-[16px] border-white group">
              <img 
                src="/assets/modern_hero.png" 
                alt="Church Architecture" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating Glass element */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 p-8 glass rounded-[40px] shadow-2xl space-y-6 max-w-[280px] z-20 border border-white/50"
            >
               <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-gray-900 leading-none">የተሳለጠ አሰራር</h4>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-2">100% ውጤታማ</p>
                  </div>
               </div>
               <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                 <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '92%' }}
                    className="h-full bg-indigo-600" 
                  />
               </div>
            </motion.div>

            {/* Background decorative blob */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-100 blur-[100px] rounded-full opacity-50" />
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section id="አገልግሎቶች" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.4em] mb-6">አውቶሜሽን</h2>
              <h3 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-none">የውስጥ አስተዳደር <br/> <span className="text-gray-300">በዘመናዊ መልኩ</span></h3>
            </div>
            <p className="text-gray-500 font-bold max-w-sm mb-2 uppercase tracking-widest text-xs leading-relaxed">
              ቤተክርስቲያናችንን በተሻለ ሁኔታ ለማገልገል የሚያግዙ የተቀናጁ የዲጂታል መሣሪያዎች።
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={i} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Section - Dashboard Sneak Peek */}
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

      {/* Mission Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
             <div className="relative">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="relative z-10"
                >
                  <h2 className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.4em] mb-8">ተልዕኮአችን</h2>
                  <h3 className="text-5xl md:text-7xl font-black text-gray-900 leading-none tracking-tighter mb-10">ወንጌልን ለሁሉም <br/> ዲጂታላይዝድ <br/> <span className="text-gray-300">በሆነ መንገድ</span></h3>
                  <div className="space-y-8 max-w-lg">
                    <p className="text-xl text-gray-500 font-medium leading-relaxed">እግዚአብሔር በሰጠን ፀጋ እና በቴክኖሎጂ አቅም በመጠቀም፣ ምእመናንን ማስተማር፣ ማብቃት እና ማቀራረብ ዋና ተልዕኮአችን ነው።</p>
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 rounded-full border-2 border-indigo-600 p-1">
                          <img src="/assets/hero.png" className="w-full h-full object-cover rounded-full" alt="Leader" />
                       </div>
                       <div>
                          <p className="text-lg font-black text-gray-900 leading-none">ፓስተር ዳዊት ሰለሞን</p>
                          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-2">የቤተክርስቲያን መሪ</p>
                       </div>
                    </div>
                  </div>
                </motion.div>
             </div>
             <div className="relative group">
                <div className="absolute inset-0 bg-indigo-600/5 blur-[100px] rounded-full group-hover:bg-indigo-600/10 transition-all" />
                <div className="grid grid-cols-2 gap-6 items-start">
                   <motion.div 
                     initial={{ opacity: 0, y: 50 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     className="space-y-6"
                   >
                      <div className="aspect-[3/4] rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
                         <img src="/assets/hero.png" className="w-full h-full object-cover" alt="Community 1" />
                      </div>
                      <div className="aspect-square rounded-[40px] overflow-hidden border-8 border-white shadow-2xl bg-indigo-600 flex items-center justify-center p-10 text-white">
                         <Star className="w-12 h-12" />
                      </div>
                   </motion.div>
                   <motion.div 
                     initial={{ opacity: 0, y: -50 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.2 }}
                     className="pt-12 space-y-6"
                   >
                      <div className="aspect-square rounded-[40px] overflow-hidden border-8 border-white shadow-2xl bg-yellow-400 p-8 flex flex-col justify-end">
                         <h4 className="text-2xl font-black text-gray-900 italic">"ብርሃን ሁኑ"</h4>
                      </div>
                      <div className="aspect-[3/4] rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
                         <img src="/assets/groups.png" className="w-full h-full object-cover" alt="Community 2" />
                      </div>
                   </motion.div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Interactive Section - Dashboard Sneak Peek */}
        </div>
      </section>

      {/* News Feed - Ultra Pro */}
      <section id="ዜና" className="py-32 bg-gray-900 text-white overflow-hidden relative rounded-[60px] mx-4 md:mx-6">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
             <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="space-y-12"
             >
                <div>
                  <h2 className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.4em] mb-8">ማህበራዊ ግንኙነት</h2>
                  <h3 className="text-5xl md:text-[80px] font-black text-white leading-[0.9] tracking-tighter">የዜና ግድግዳ <br/> እና ሚዲያ</h3>
                  <p className="mt-10 text-xl text-gray-400 leading-relaxed font-medium">
                    ቤተክርስቲያኗ የምታወጣቸውን አዳዲስ ዜናዎች፣ ቪዲዮዎች እና መንፈሳዊ መልዕክቶች አባላት በየቀኑ እንዲከታተሉ የሚያስችል ዘመናዊ የዜና ግድግዳ።
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: Video, title: 'ቀጥታ ስርጭት', desc: 'የአምልኮ ፕሮግራሞችን መከታተል', color: 'bg-blue-500' },
                    { icon: Star, title: 'ልዩ መልዕክት', desc: 'የፓስተሮች ሳምንታዊ ትምህርት', color: 'bg-purple-500' }
                  ].map((item, i) => (
                    <div key={i} className="p-8 glass-dark rounded-[32px] border border-white/5 hover:border-white/20 transition-all group cursor-pointer">
                      <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-transform`}>
                        <item.icon className="w-7 h-7 text-white" />
                      </div>
                      <h4 className="text-xl font-black mb-3">{item.title}</h4>
                      <p className="text-gray-400 text-sm font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
             </motion.div>

             <div className="relative">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 50 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative rounded-[60px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] border-[12px] border-white/5"
                >
                  <img src="/assets/news_feed.png" alt="News Feed Pro" className="w-full h-auto" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
                </motion.div>
                
                {/* Floating UI Widget */}
                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-12 -right-12 p-6 glass rounded-3xl shadow-2xl hidden md:block border border-white/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                       <Smile className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">አዲስ መልዕክት</p>
                      <p className="text-sm font-black text-gray-900 mt-1 italic">"ተባርካችኋል!"</p>
                    </div>
                  </div>
                </motion.div>
             </div>
          </div>
        </div>
      </section>

      {/* Ministries and Profiles */}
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
                {/* Floating profile mini-card */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="absolute -bottom-10 -right-10 p-6 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white flex gap-4 items-center max-w-[280px] hidden md:flex"
                >
                   <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-indigo-200">
                      <User className="w-8 h-8 text-indigo-600" />
                   </div>
                   <div>
                      <h4 className="font-bold">የአባላት መገለጫ</h4>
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

      {/* Testimonials - Pro Carousel Look */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.4em] mb-8 text-center uppercase">ምስክርነቶች</h2>
            <h3 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter leading-none italic uppercase">የምእመናን ድምጽ</h3>
          </div>
          <div className="relative max-w-5xl mx-auto">
             <div className="absolute -top-20 -left-20 w-40 h-40 bg-indigo-100/50 blur-3xl rounded-full -z-10" />
             <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-100/50 blur-3xl rounded-full -z-10" />
             
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative rounded-[60px] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] border-[16px] border-white ring-1 ring-black/5"
             >
                <img src="/assets/testimonies.png" alt="Testimonies Pro" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                   <div className="text-white max-w-lg">
                      <p className="text-2xl font-black italic mb-4">"ይህ ስርዓት በቤተክርስቲያናችን ያለውን አገልግሎት በከፍተኛ ሁኔታ ቀይሮታል!"</p>
                      <p className="text-sm font-bold uppercase tracking-widest text-indigo-200">ማህበረሰባችን</p>
                   </div>
                   <div className="flex gap-4">
                      {[1, 2, 3].map((_, i) => (
                        <div key={i} className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/30'}`} />
                      ))}
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Tithes and Offerings Section */}
      <section className="py-24 bg-gray-50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-100/30 blur-[150px] rounded-full translate-x-1/2 -z-10" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-[48px] p-8 md:p-20 shadow-2xl shadow-indigo-100 border border-gray-100 flex flex-col lg:flex-row gap-16 items-center">
             <div className="lg:w-1/2 space-y-8">
                <div className="w-16 h-16 bg-yellow-400 rounded-3xl flex items-center justify-center shadow-xl shadow-yellow-100">
                  <HeartHandshake className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight tracking-tight">አስራት እና ስጦታ</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  "በደስታ የሚሰጠውን እግዚአብሔር ይወዳል" (2ኛ ቆሮ 9፡7)። አገልግሎታችንን ለመደገፍ እና የእግዚአብሔርን ስራ ለማስፋፋት በዲጂታል አማራጮች በቀላሉ መስጠት ይችላሉ።
                </p>
                <div className="space-y-4">
                  {['አስራት እና መባ', 'ለህንፃ ስራ', 'ለድሆች መርጃ', 'ለሚሲዮን ስራ'].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 text-lg font-bold text-gray-800">
                       <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                       {item}
                    </div>
                  ))}
                </div>
             </div>
             <div className="lg:w-1/2 w-full">
                <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[40px] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden group">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                   <div className="relative z-10 space-y-10">
                      <div className="flex justify-between items-start">
                         <div>
                            <p className="text-indigo-200 text-sm font-bold uppercase tracking-widest mb-1">ጠቅላላ ስጦታ</p>
                            <h4 className="text-3xl font-black italic">በመስቀሉ ስራ የተዋጀን</h4>
                         </div>
                         <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                            <Zap className="w-6 h-6 text-white" />
                         </div>
                      </div>
                      <div className="space-y-6">
                         <div className="bg-white/10 backdrop-blur-md rounded-[24px] p-6 border border-white/20">
                            <p className="text-indigo-100 text-sm mb-2 font-bold">ለምን ያህል መስጠት ይፈልጋሉ?</p>
                            <div className="text-4xl font-black flex items-center gap-3">
                               <span>ብር</span>
                               <input type="text" className="bg-transparent border-none outline-none w-full text-white placeholder-white/50" placeholder="0.00" />
                            </div>
                         </div>
                         
                         <button className="w-full py-6 bg-white text-indigo-600 font-black rounded-[24px] text-xl hover:scale-105 transition-all shadow-xl active:scale-95 group">
                            አሁን ይስጡ
                            <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
                         </button>

                         <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                               <div className="w-full border-t border-white/20"></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase font-black">
                               <span className="bg-indigo-700 px-4 text-indigo-200">ወይም በባንክ</span>
                            </div>
                         </div>

                         <div className="flex flex-col gap-2 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group/item hover:bg-white/10 transition-all">
                            <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest leading-none">የባንክ ሂሳብ ቁጥር (CBE)</p>
                            <div className="flex items-center justify-between">
                               <span className="text-lg font-black tracking-widest text-white">1000249255125</span>
                               <button 
                                 onClick={() => navigator.clipboard.writeText('1000249255125')} 
                                 className="px-4 py-2 bg-white/10 hover:bg-white rounded-lg text-[10px] font-black uppercase transition-all hover:text-indigo-600"
                               >
                                 ገልብጥ
                               </button>
                            </div>
                         </div>
                      </div>
                      <p className="text-center text-indigo-200 text-[10px] font-black uppercase tracking-widest mt-6 opacity-60">የእርስዎ ስጦታ ለወንጌል ስርጭት ከፍተኛ አስተዋጽኦ ያደርጋል።</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-400 opacity-10 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
           
           <div className="relative text-center max-w-3xl mx-auto space-y-12">
              <div className="inline-block px-6 py-2 bg-indigo-400/30 backdrop-blur-md rounded-full border border-white/20 text-white text-xs font-black uppercase tracking-[0.3em] mb-4">
                 የእምነት ጥሪ
              </div>
              <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-6">ለአገልግሎት እና ለልህቀት የተሰጠ</h2>
              <p className="text-xl md:text-2xl text-indigo-100 font-medium leading-relaxed max-w-2xl mx-auto">በመጋቢነት ስራችንን ለማቀላጠፍ እና በእምነት ተልዕኮአችን ላይ የበለጠ ትኩረት ለማድረግ ቴክኖሎጂን መጠቀም።</p>
              <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center pt-8">
                <button className="w-full sm:w-auto px-12 py-7 bg-white text-indigo-700 font-black rounded-[32px] hover:scale-105 transition-all shadow-2xl active:scale-95 text-xl flex items-center justify-center gap-3">
                  <Layout className="w-6 h-6" /> ፖርታሉን ይግቡ
                </button>
                <button className="w-full sm:w-auto px-12 py-7 bg-indigo-800/20 text-white font-black rounded-[32px] border-2 border-white/20 backdrop-blur-md hover:bg-white/10 transition-all active:scale-95 text-xl flex items-center justify-center gap-3">
                  <Globe className="w-6 h-6" /> የቤተክርስቲያን ድረ-ገጽ
                </button>
              </div>
           </div>
        </motion.div>
      </section>

      {/* Final Professional Footer */}
      <footer className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 pb-20 border-b border-white/10">
            <div className="space-y-8">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center">
                    <ShieldCheck className="w-7 h-7 text-indigo-600" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-black tracking-tighter text-white leading-none uppercase">በመስቀሉ ስራ</span>
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mt-1">ቤተክርስቲያን</span>
                  </div>
               </div>
               <p className="text-gray-400 leading-relaxed font-medium">በመስቀሉ ስራ የተዋጀን ቤተክርስቲያን መንፈሳዊ እድገትን እና የዲጂታል ዘመንን በማጣመር ምእመናንን ለማገልገል የቆመች ናት።</p>
               <div className="flex gap-4">
                  {[Facebook, Instagram, Twitter, Mail].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center transition-all hover:-translate-y-1">
                      <Icon className="w-5 h-5 text-gray-400 hover:text-white" />
                    </a>
                  ))}
               </div>
            </div>

            <div>
               <h4 className="text-lg font-black uppercase tracking-widest mb-8">ፈጣን ሊንኮች</h4>
               <ul className="space-y-4 text-gray-400 font-bold">
                  {['ስለ እኛ', 'አገልግሎቶች', 'የዜና ግድግዳ', 'የምስክርነት ክፍል', 'ኩነቶች'].map((link, i) => (
                    <li key={i}>
                      <a href="#" className="hover:text-indigo-400 transition-colors flex items-center gap-2 group">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full group-hover:w-3 transition-all" /> {link}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>

            <div>
               <h4 className="text-lg font-black uppercase tracking-widest mb-8">ሚኒስትሪዎች</h4>
               <ul className="space-y-4 text-gray-400 font-bold">
                  {['የመዘምራን ክፍል', 'የወጣቶች ሚኒስትሪ', 'የልጆች አገልግሎት', 'የጸሎት ተዋጊዎች'].map((link, i) => (
                    <li key={i}>
                      <a href="#" className="hover:text-indigo-400 transition-colors flex items-center gap-2 group">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full group-hover:w-3 transition-all" /> {link}
                      </a>
                    </li>
                  ))}
               </ul>
            </div>

            <div>
               <h4 className="text-lg font-black uppercase tracking-widest mb-8">ያግኙን</h4>
               <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-indigo-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Globe className="w-5 h-5 text-indigo-400" />
                    </div>
                    <p className="text-gray-400 font-medium">አዲስ አበባ፣ ኢትዮጵያ <br/> ፒያሳ፣ መስቀል አደባባይ</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-indigo-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-indigo-400" />
                    </div>
                    <p className="text-gray-400 font-medium">contact@crosschurch.org <br/> +251 911 00 00 00</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-gray-500 font-bold text-sm">© 2026 በመስቀሉ ስራ የተዋጀን ቤተክርስቲያን። መብቱ በህግ የተጠበቀ ነው።</p>
            <div className="flex gap-8 text-xs font-black uppercase tracking-widest text-gray-500">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
               <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

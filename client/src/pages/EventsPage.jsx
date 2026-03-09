import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
   Calendar as CalendarIcon,
   MapPin,
   Clock,
   Users,
   ArrowRight,
   Bell,
   Star,
   Plus,
   Filter,
   ChevronRight,
   Globe,
   Music,
   Heart,
   Sparkles,
   Zap,
   ArrowUpRight
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const EventsPage = () => {
   const [isMenuOpen, setIsMenuOpen] = React.useState(false)
   const [hoveredEvent, setHoveredEvent] = useState(null)

   const events = [
      {
         id: 1,
         title: "የታላቁ ፍቅር ኮንፈረንስ 2016",
         category: "CONFERENCE",
         date: "15",
         month: "መጋቢት",
         time: "2:00 PM - 5:00 PM",
         location: "ዋናው አዳራሽ",
         price: "FREE",
         image: "/assets/modern_hero.png",
         color: "from-indigo-600 to-purple-600",
         description: "በዚህ ታላቅ ጉባኤ ላይ ድንቅ የአምልኮ እና የቃል ጊዜ ይኖረናል።"
      },
      {
         id: 2,
         title: "የወጣቶች አምልኮ እና ምስጋና",
         category: "WORSHIP",
         date: "22",
         month: "መጋቢት",
         time: "4:00 PM - 7:00 PM",
         location: "Youth Center",
         price: "FREE",
         image: "/assets/groups.png",
         color: "from-purple-600 to-pink-600",
         description: "ወጣቶች በዝማሬ እና በጸሎት ጌታን የሚያመልኩበት ልዩ ምሽት።"
      },
      {
         id: 3,
         title: "የመሪዎች ስልጠና - Phase 2",
         category: "TRAINING",
         date: "29",
         month: "መጋቢት",
         time: "9:00 AM - 12:00 PM",
         location: "Seminar Room",
         price: "REGISTRATION",
         image: "/assets/dashboard.png",
         color: "from-blue-600 to-indigo-600",
         description: "ለአገልጋዮች እና ለመሪዎች የተዘጋጀ ልዩ የአቅም ግንባታ ስልጠና።"
      }
   ]

   return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#050505] selection:bg-indigo-600 selection:text-white overflow-x-hidden transition-colors duration-300">
         <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

         {/* Ultra Cinematic Background */}
         <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden transition-colors">
            <div className="absolute top-0 right-0 w-[1400px] h-[1400px] bg-indigo-600/10 dark:bg-indigo-900/10 blur-[250px] rounded-full transition-colors" />
            <div className="absolute bottom-0 left-0 w-[1200px] h-[1200px] bg-purple-600/10 dark:bg-purple-900/10 blur-[250px] rounded-full transition-colors" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 dark:opacity-20 pointer-events-none transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 dark:via-black/40 to-black/10 dark:to-black pointer-events-none transition-colors" />
         </div>

         <main className="pt-48 md:pt-64 pb-32">
            <div className="max-w-[1600px] mx-auto px-6">

               {/* Ultra Header Section */}
               <div className="mb-48 relative">
                  <motion.div
                     initial={{ opacity: 0, y: 50 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                     className="max-w-6xl"
                  >
                     <div className="flex items-center gap-6 mb-12">
                        <div className="w-20 h-[2px] bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] dark:bg-indigo-400" />
                        <span className="text-[12px] font-black uppercase tracking-[0.6em] text-indigo-600 dark:text-indigo-400 transition-colors">Divine Experience</span>
                     </div>

                     <h1 className="text-8xl md:text-[220px] font-black text-gray-900 dark:text-white tracking-[12px] leading-[0.7] mb-20 uppercase italic pointer-events-none select-none transition-colors">
                        የመንፈስ <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-gray-400 dark:via-gray-600 to-purple-500 drop-shadow-2xl">ጉዞ</span>
                     </h1>

                     <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-24">
                        <p className="text-2xl md:text-3xl text-gray-400 dark:text-gray-500 font-medium max-w-3xl leading-relaxed italic transition-colors">
                           በእያንዳንዱ መርሃ-ግብር ውስጥ የእግዚአብሔርን ክብር እና ፍቅር የምንለማመድበት ልዩ አጋጣሚዎች።
                        </p>

                        <motion.div
                           animate={{ rotate: 360 }}
                           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                           className="hidden xl:flex w-40 h-40 border-2 border-dashed border-indigo-500/30 dark:border-indigo-400/20 rounded-full items-center justify-center p-4 transition-colors"
                        >
                           <div className="w-full h-full bg-white/50 dark:bg-white/5 backdrop-blur-3xl rounded-full flex items-center justify-center transition-colors">
                              <Zap className="w-10 h-10 text-indigo-500 dark:text-indigo-400 fill-indigo-500 dark:fill-indigo-400 animate-pulse transition-colors" />
                           </div>
                        </motion.div>
                     </div>
                  </motion.div>

                  {/* Live Ticker Mockup */}
                  <div className="absolute top-0 right-0 hidden lg:block text-right">
                     <div className="text-8xl font-black text-gray-900 dark:text-white italic opacity-5 dark:opacity-10 leading-none transition-all">2026</div>
                     <div className="mt-4 border-r-4 border-indigo-500 dark:border-indigo-400 pr-6 transition-colors font-black">
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 dark:text-gray-500 block transition-colors">Current Phase</span>
                        <span className="text-xl font-black text-gray-800 dark:text-white uppercase italic transition-colors tracking-widest">Impact & Growth</span>
                     </div>
                  </div>
               </div>

               {/* Ultra Event Grid - Bento Style High-End */}
               <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 mb-64">
                  {events.map((event, i) => (
                     <motion.div
                        key={event.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.8 }}
                        onMouseEnter={() => setHoveredEvent(event.id)}
                        onMouseLeave={() => setHoveredEvent(null)}
                        className="group relative h-[700px] rounded-[100px] overflow-hidden border border-gray-200 dark:border-white/5 hover:border-indigo-200 dark:hover:border-indigo-400 transition-all duration-700 shadow-xl dark:shadow-none"
                     >
                        {/* Image Overlay */}
                        <img
                           src={event.image}
                           alt={event.title}
                           className="w-full h-full object-cover grayscale-[80%] group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-[4000ms]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent dark:from-black dark:via-black/70 dark:to-transparent transition-colors duration-500" />

                        {/* Date Circle */}
                        <div className="absolute top-16 left-16 w-32 h-32 bg-white/20 dark:bg-black/40 backdrop-blur-3xl rounded-full border border-white/30 dark:border-white/10 flex flex-col items-center justify-center text-white group-hover:bg-white group-hover:text-black dark:group-hover:bg-indigo-400 dark:group-hover:text-black transition-all duration-500">
                           <span className="text-4xl font-black leading-none">{event.date}</span>
                           <span className="text-[10px] font-black uppercase tracking-widest mt-1">{event.month}</span>
                        </div>

                        {/* Content Area */}
                        <div className="absolute inset-0 p-16 md:p-24 flex flex-col justify-end pointer-events-none">
                           <div className="flex gap-4 mb-10">
                              <span className="px-6 py-2 bg-indigo-600 dark:bg-indigo-500 text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full">
                                 {event.category}
                              </span>
                              <span className="px-6 py-2 bg-white/10 dark:bg-black/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full border border-white/10 dark:border-white/5">
                                 {event.price}
                              </span>
                           </div>

                           <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none italic uppercase mb-12 drop-shadow-2xl">
                              {event.title}
                           </h3>

                           <div className="flex flex-wrap gap-12 items-center text-gray-300 dark:text-gray-400 group-hover:text-white dark:group-hover:text-white transition-colors duration-500">
                              <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest">
                                 <Clock className="w-6 h-6 text-indigo-400 dark:text-indigo-500" /> {event.time}
                              </div>
                              <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest">
                                 <MapPin className="w-6 h-6 text-indigo-400 dark:text-indigo-500" /> {event.location}
                              </div>
                           </div>

                           {/* Hover reveal description */}
                           <div className="mt-12 h-0 group-hover:h-20 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-auto">
                              <p className="text-xl text-gray-200 dark:text-gray-300 font-medium italic mb-10 line-clamp-2">{event.description}</p>
                              <Link to="/register" className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.5em] text-indigo-300 dark:text-indigo-400 hover:text-white transition-all">
                                 BOOK ACCESS <ArrowUpRight className="w-6 h-6" />
                              </Link>
                           </div>
                        </div>
                     </motion.div>
                  ))}
               </div>

               {/* Ultra Soul Winning Interstitial */}
               <motion.section
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative h-screen flex items-center justify-center overflow-hidden rounded-[120px] border border-gray-200 dark:border-white/5 transition-colors"
               >
                  <div className="absolute inset-0">
                     <img src="/assets/modern_hero.png" className="w-full h-full object-cover opacity-20 dark:opacity-30 grayscale transition-opacity" alt="Background Section" />
                     <div className="absolute inset-0 bg-white/70 dark:bg-black/80 transition-colors" />
                  </div>

                  <div className="relative z-10 text-center px-6 max-w-6xl space-y-20">
                     <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                     >
                        <Heart className="w-32 h-32 text-red-600 fill-red-600 mx-auto drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]" />
                     </motion.div>

                     <h2 className="text-7xl md:text-[160px] font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-12 uppercase italic transition-colors">
                        ነፍሳትን <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-gray-400 dark:to-gray-700 drop-shadow-2xl">ማዳን።</span>
                     </h2>

                     <p className="text-2xl md:text-4xl text-gray-500 dark:text-gray-400 font-medium italic leading-relaxed max-w-4xl mx-auto transition-colors">
                        እያንዳንዱ መርሃ-ግብራችን የተዘጋጀው አንዲት ነፍስ እንኳን ቢሆን ወደ ጌታ እንድትመጣ ነው - ይህ የልባችን ትርታ ነው።
                     </p>

                     <div className="pt-12">
                        <Link to="/register">
                           <button className="px-24 py-12 bg-gray-900 dark:bg-white text-white dark:text-black font-black italic uppercase text-3xl rounded-[50px] shadow-2xl dark:shadow-none hover:bg-red-600 dark:hover:bg-red-500 hover:text-white transition-all duration-500 scale-100 active:scale-95">
                              ተሳታፊ ይሁኑ
                           </button>
                        </Link>
                     </div>
                  </div>
               </motion.section>


            </div>
         </main>

         <Footer />
      </div>
   )
}

export default EventsPage

import React from 'react'
import { motion } from 'framer-motion'
import { Flame, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PrayerPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-gray-900 selection:bg-indigo-500/30 selection:text-white relative overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[0%] left-[-10%] w-[1000px] h-[1000px] bg-blue-900/30 blur-[150px] rounded-full opacity-60" />
      </div>

      <main className="pt-48 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="relative mb-32 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white text-[11px] font-black uppercase tracking-[0.3em] mb-12 shadow-sm">
                <Flame className="w-4 h-4 text-indigo-400" />
                የጸሎት ተቋማት
              </div>
              
              <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-[0.85] mb-12 uppercase italic">
                በጸሎት <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
                  የተተከለ
                </span>
              </h1>
              
              <p className="text-2xl text-gray-400 font-medium max-w-4xl mx-auto leading-tight italic">
                ይህ ገጽ በቅርቡ ሙሉ ለሙሉ ይጠናቀቃል።
              </p>
            </motion.div>
          </div>

          <div className="flex justify-center mt-20">
            <Link to="/" className="group px-12 py-6 bg-white/10 text-white border border-white/20 rounded-full hover:bg-indigo-600 transition-all shadow-xl active:scale-95 text-lg font-black uppercase flex items-center gap-4">
               መነሻ ገጽ <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default PrayerPage

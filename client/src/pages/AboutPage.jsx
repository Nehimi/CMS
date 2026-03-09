import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, ShieldCheck, Heart, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const AboutPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-indigo-100 dark:selection:bg-indigo-900 selection:text-indigo-900 dark:selection:text-indigo-100 relative overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      <div className="fixed inset-0 -z-10 pointer-events-none transition-colors">
        <div className="absolute top-[0%] right-[-10%] w-[1000px] h-[1000px] bg-indigo-50/50 dark:bg-indigo-900/10 blur-[150px] rounded-full opacity-60 dark:opacity-40" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-purple-50/50 dark:bg-purple-900/10 blur-[130px] rounded-full opacity-60 dark:opacity-40" />
      </div>

      <main className="pt-48 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="relative mb-32 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/10 text-indigo-700 dark:text-white text-[11px] font-black uppercase tracking-[0.3em] mb-12 shadow-sm transition-colors">
                <ShieldCheck className="w-4 h-4 animate-pulse" />
                ስለ እኛ
              </div>
              
              <h1 className="text-7xl md:text-9xl font-black text-gray-900 dark:text-white tracking-tighter leading-[0.85] mb-12 uppercase italic transition-colors">
                በመስቀሉ <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400">
                  ስራ የዳነ
                </span> <br /> 
                ትውልድ።
              </h1>
              
              <p className="text-2xl md:text-3xl text-gray-500 dark:text-gray-400 font-medium max-w-4xl mx-auto leading-tight italic transition-colors">
                ይህ ገጽ በቅርቡ ሙሉ ለሙሉ ይጠናቀቃል። የቤተክርስቲያናችን ታሪክ እና ራእይ የሚገለጽበት ቦታ ነው።
              </p>
            </motion.div>
          </div>

          <div className="flex justify-center mt-20">
            <Link to="/" className="group px-12 py-6 bg-gray-900 dark:bg-white text-white dark:text-black rounded-full hover:bg-indigo-600 dark:hover:bg-indigo-400 hover:text-white transition-all shadow-xl active:scale-95 text-lg font-black uppercase flex items-center gap-4">
              ወደ መነሻ ገጽ ተመለስ <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

        </div>
      </main>


      <Footer />
    </div>
  )
}

export default AboutPage

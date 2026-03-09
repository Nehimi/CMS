import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const TestimoniesPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#050505] selection:bg-yellow-100 dark:selection:bg-yellow-900 selection:text-yellow-900 dark:selection:text-yellow-100 relative overflow-x-hidden transition-colors duration-300">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      <div className="fixed inset-0 -z-10 pointer-events-none transition-colors">
        <div className="absolute top-[0%] left-[-10%] w-[1000px] h-[1000px] bg-yellow-100/30 dark:bg-yellow-900/10 blur-[150px] rounded-full opacity-60 dark:opacity-40" />
      </div>

      <main className="pt-48 pb-32">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="relative mb-32 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 text-[11px] font-black uppercase tracking-[0.3em] mb-12 shadow-sm transition-colors">
                <Star className="w-4 h-4 text-yellow-500" />
                የምስክርነት አገልግሎት
              </div>
              
              <h1 className="text-6xl md:text-8xl font-black text-gray-900 dark:text-white tracking-tighter leading-[0.85] mb-12 uppercase italic transition-colors">
                አስደናቂ <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600">
                  ተዓምራት።
                </span>
              </h1>
              
              <p className="text-2xl text-gray-500 dark:text-gray-400 font-medium max-w-4xl mx-auto leading-tight italic transition-colors">
                ይህ ገጽ በቅርቡ ሙሉ ለሙሉ ይጠናቀቃል። የጌታን ስራዎች የምንካፈልበት የተቀደሰ ቦታ ነው።
              </p>
            </motion.div>
          </div>

          <div className="flex justify-center mt-20">
            <Link to="/" className="group px-12 py-6 bg-gray-900 dark:bg-white text-white dark:text-black border border-transparent rounded-full hover:bg-yellow-500 dark:hover:bg-yellow-400 hover:text-white transition-all shadow-xl active:scale-95 text-lg font-black uppercase flex items-center gap-4">
               መነሻ ገጽ <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

        </div>
      </main>


      <Footer />
    </div>
  )
}

export default TestimoniesPage

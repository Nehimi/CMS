import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)
  const { pathname } = useLocation()

  // Automatically scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }

  // Set the top cordinate to 0
  // make scrolling smooth
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: 50 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 z-[200] cursor-pointer group"
        >
          {/* Stunning Glow Effect */}
          <div className="absolute inset-0 bg-indigo-600 blur-2xl opacity-40 group-hover:opacity-60 transition-opacity rounded-full" />
          
          <div className="relative w-16 h-16 bg-white dark:bg-gray-900 border border-gray-100 dark:border-white/10 rounded-2xl flex items-center justify-center shadow-2xl backdrop-blur-3xl transition-colors duration-300">
             {/* Dynamic Gradient Border inside */}
             <div className="absolute inset-[2px] rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
             
             {/* Moving Arrow with hover */}
             <motion.div
               animate={{ y: [0, -4, 0] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
             >
               <ArrowUp className="w-8 h-8 text-indigo-600 dark:text-indigo-400 group-hover:text-white relative z-10 transition-colors" />
             </motion.div>
          </div>
          
          {/* Label that appears on hover */}
          <div className="absolute right-0 -top-12 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10 dark:border-black/10">
             ወደ ላይ ይመለሱ
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Cookie, Settings, EyeOff, ShieldCheck } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CookiesPolicyPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const sections = [
    {
      icon: <Cookie className="w-6 h-6" />,
      title: "1. What Are Cookies?",
      content: "Cookies are small text files stored on your device when you visit a website. They help the website remember your actions and preferences (such as login details, theme, and language) over a period, ensuring you don't have to keep re-entering them."
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "2. How We Use Cookies",
      content: "We use cookies to enhance your experience. Essential cookies keep you logged in to your member portal. Performance cookies help us understand how people use our website so we can improve the design. Functionality cookies remember your theme (dark/light mode)."
    },
    {
      icon: <EyeOff className="w-6 h-6" />,
      title: "3. Third-Party Cookies",
      content: "We may use third-party services (like Google Analytics) to track anonymous usage patterns and improve our website's performance. These third parties may store their own cookies on your browser, governed by their respective privacy policies."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "4. Managing Your Cookies",
      content: "You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website, though some features (like logging in) may not function properly."
    }
  ]

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#080808] text-gray-900 dark:text-white transition-colors duration-500 overflow-x-hidden pt-24">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* ── Header ── */}
      <section className="relative py-24 bg-white dark:bg-black border-b border-gray-100 dark:border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl border border-indigo-100 dark:border-white/5"
          >
            <Cookie className="w-10 h-10" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-6"
          >
            Cookies Policy
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto"
          >
            A transparent guide to how we use cookies to provide you with the best possible digital experience.
          </motion.p>
          
          <p className="text-sm font-bold tracking-widest uppercase text-indigo-400 mt-8">Last Updated: March 2026</p>
        </div>
      </section>

      {/* ── Policy Content ── */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="space-y-12">
          {sections.map((section, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-zinc-900/40 border border-gray-100 dark:border-white/5 rounded-[40px] p-8 md:p-12 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform dark:border border-white/10">
                  {section.icon}
                </div>
                <div className="space-y-4 pt-2">
                  <h3 className="text-2xl font-black italic uppercase tracking-wide">
                    {section.title}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                    {section.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CookiesPolicyPage

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Lock, Eye, FileText, Server, AlertCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PrivacyPolicyPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const sections = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us when organizing events, processing donations, or creating member profiles. This may include your name, email address, phone number, address, and payment information. We also collect anonymous usage data to improve our digital services."
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: "2. How We Use Your Information",
      content: "The information we collect is used strictly for church-related operations. This includes internal communications, managing your volunteer schedules, sending ministry updates, processing your tithes and offerings securely, and improving your experience on our website."
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "3. Data Security",
      content: "We take the security of your personal information very seriously. We use industry-standard encryption, secure protocols (HTTPS), and robust authentication methods (JWT) to ensure that your data is protected against unauthorized access, alteration, or destruction."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "4. Information Sharing",
      content: "We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information with trusted affiliates solely for analytical purposes. Member directories are kept strictly confidential."
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "5. Your Consent & Rights",
      content: "By using our website, you consent to our privacy policy. You have the right to request access to your personal data, ask for corrections, or request deletion of your data from our systems at any time by contacting our administration office."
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
            <Shield className="w-10 h-10" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-6"
          >
            Privacy Policy
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto"
          >
            We respect your privacy and are committed to protecting your personal data within our community.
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

        {/* ── Contact Card ── */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-10 bg-indigo-600 rounded-[40px] text-white text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <AlertCircle className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h4 className="text-3xl font-black italic uppercase mb-4 relative z-10">Have Questions?</h4>
          <p className="text-indigo-100 font-medium text-lg max-w-xl mx-auto relative z-10 mb-8">
            If you have any questions about this Privacy Policy or how we handle your data, please don't hesitate to reach out to our administration team.
          </p>
          <button className="px-8 py-4 bg-white text-indigo-600 font-black uppercase text-sm tracking-widest rounded-full hover:scale-105 transition-transform flex items-center gap-2 mx-auto relative z-10">
            Contact Administration
          </button>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}

export default PrivacyPolicyPage

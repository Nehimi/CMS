import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FileCheck, UserCheck, HeartHandshake, Copyright, AlertTriangle, MessageSquare } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const TermsOfServicePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const sections = [
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: "1. Acceptance of Terms",
      content: "By accessing and using the Church Management System (CMS) website, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use our services."
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "2. User Accounts & Responsibilities",
      content: "To access certain features, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to provide accurate and up-to-date information."
    },
    {
      icon: <HeartHandshake className="w-6 h-6" />,
      title: "3. Donations and Financial Contributions",
      content: "All donations, tithes, and offerings processed through our digital platforms are considered voluntary contributions. These transactions are strictly non-refundable unless a verified technical error has occurred during processing. We use secure, standard payment gateways for processing."
    },
    {
      icon: <Copyright className="w-6 h-6" />,
      title: "4. Intellectual Property",
      content: "All content published on this platform, including sermons, articles, logos, audio/video recordings, and graphics, is the property of the Church and is protected by copyright laws. You may not reproduce, distribute, or create derivative works without explicit written permission."
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "5. Code of Conduct",
      content: "Users are expected to engage respectfully on all interactive sections of the platform (e.g., testimony comments). Hate speech, harassment, spam, and promoting illegal activities are strictly prohibited. We reserve the right to suspend or terminate accounts violating these rules."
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
            <FileCheck className="w-10 h-10" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-6"
          >
            Terms of Service
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto"
          >
            Please read these terms carefully before using our platform. These rules ensure a safe and respectful environment for our community.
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

        {/* ── Agreement Status ── */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-10 bg-indigo-600 rounded-[40px] text-white text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <MessageSquare className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h4 className="text-3xl font-black italic uppercase mb-4 relative z-10">We're Here to Help</h4>
          <p className="text-indigo-100 font-medium text-lg max-w-xl mx-auto relative z-10 mb-8">
            These terms are legally binding, but our primary goal is to foster a loving community. If you have any concerns regarding these terms, please contact us.
          </p>
          <button className="px-8 py-4 bg-white text-indigo-600 font-black uppercase text-sm tracking-widest rounded-full hover:scale-105 transition-transform flex items-center gap-2 mx-auto relative z-10">
            Contact Us
          </button>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}

export default TermsOfServicePage

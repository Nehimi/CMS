import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, Globe } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const ContactPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://alpha-cms-server.vercel.app'
      const response = await fetch(`${API_BASE}/api/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result = await response.json()
      if (result.success) {
        alert("መልእክትዎ በተሳካ ሁኔታ ተልኳል! እናመሰግናለን። (Message sent successfully!)")
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      } else {
        alert("ስህተት አጋጥሟል: " + result.message)
      }
    } catch (err) {
      console.error("Contact Error:", err)
      alert("ግንኙነት ማግኘት አልተቻለም። እባክዎ እንደገና ይሞክሩ።")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#080808] text-gray-900 dark:text-white transition-colors duration-500 overflow-x-hidden pt-24">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* ── Header ── */}
      <section className="relative py-24 bg-white dark:bg-black border-b border-gray-100 dark:border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl border border-indigo-100 dark:border-white/5"
          >
            <Globe className="w-10 h-10" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-6"
          >
            ያግኙን <br /><span className="text-gray-400 dark:text-gray-600">Get In Touch</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            ለጥያቄዎችዎ፣ ለጸሎት ጥያቄዎች እና ስለ አገልግሎታችን ተጨማሪ መረጃ ከፈለጉ እኛን ለማግኘት አያመንቱ። በደስታ እንቀበልዎታለን!
          </motion.p>
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left: Contact Info */}
          <div className="space-y-12">
            <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter">
              በአካል ወይም በመስመር ላይ ያግኙን
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
              በመስቀሉ ስራ የተዋጀን ቤተክርስቲያን ዋና ጽ/ቤት ሰኞ እስከ አርብ በስራ ሰዓት ክፍት ነው። ለእሁድ ዝግጅቶች ቀድመው ቢገኙ እንመርጣለን።
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-indigo-50 dark:bg-zinc-900 rounded-2xl flex items-center justify-center flex-shrink-0 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-white/5 shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-black uppercase tracking-widest mb-2">Location</h4>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">አዲስ አበባ፣ ኢትዮጵያ <br /> ፒያሳ፣ መስቀል አደባባይ ፊት ለፊት</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-indigo-50 dark:bg-zinc-900 rounded-2xl flex items-center justify-center flex-shrink-0 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-white/5 shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-black uppercase tracking-widest mb-2">Call Us</h4>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">+251 911 00 00 00 <br />+251 922 11 11 11</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-indigo-50 dark:bg-zinc-900 rounded-2xl flex items-center justify-center flex-shrink-0 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-white/5 shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-black uppercase tracking-widest mb-2">Email</h4>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">contact@crosschurch.org <br />prayer@crosschurch.org</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-indigo-50 dark:bg-zinc-900 rounded-2xl flex items-center justify-center flex-shrink-0 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-white/5 shadow-sm">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-black uppercase tracking-widest mb-2">Office Hours</h4>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">ሰኞ - አርብ: 2:00 ጠዋት - 11:00 ሰዓት <br />እሁድ: ጠዋት 3:00 ሰዓት ጀምሮ</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-zinc-900/40 p-10 md:p-12 rounded-[40px] shadow-2xl border border-gray-100 dark:border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 dark:bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />
            <h3 className="text-2xl font-black uppercase tracking-widest mb-8">መልዕክት ይላኩልን</h3>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-bold tracking-widest uppercase mb-2 text-gray-500">ስም / Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-2xl p-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                  placeholder="ሙሉ ስምዎን ያስገቡ"
                />
              </div>

              <div>
                <label className="block text-sm font-bold tracking-widest uppercase mb-2 text-gray-500">ስልክ / Phone (Optional)</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-2xl p-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                  placeholder="+251 9XX XXX XXX"
                />
              </div>

              <div>
                <label className="block text-sm font-bold tracking-widest uppercase mb-2 text-gray-500">ኢሜል / Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-2xl p-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                  placeholder="example@mail.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold tracking-widest uppercase mb-2 text-gray-500">ጉዳዩ / Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-2xl p-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                  placeholder="የመልዕክቱ ርዕስ (ለምሳሌ: የጸሎት ጥያቄ)"
                />
              </div>

              <div>
                <label className="block text-sm font-bold tracking-widest uppercase mb-2 text-gray-500">መልዕክት / Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-white/10 rounded-2xl p-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all resize-none"
                  placeholder="ዝርዝር ሀሳብዎን እዚህ ይጻፉ..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black italic uppercase text-sm tracking-[0.2em] rounded-2xl transition-all shadow-[0_20px_40px_-10px_rgba(79,70,229,0.4)] flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
              >
                <Send className="w-5 h-5" /> {isSubmitting ? 'በመላክ ላይ...' : 'መልዕክት ላክ'}
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* ── Map / Empty Space equivalent ── */}
      <section className="h-[400px] bg-gray-200 dark:bg-zinc-900 w-full relative group overflow-hidden">
        {/* Placeholder for real Google Map iframe */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <MapPin className="w-16 h-16 text-gray-400 dark:text-gray-600 mb-4" />
          <h4 className="text-xl font-black uppercase tracking-widest text-gray-500 dark:text-gray-500">ካርታው እዚህ ጋር ይገባል (Map integration)</h4>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ContactPage

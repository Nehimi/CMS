import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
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
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-14 pb-10 border-b border-[var(--border-subtle)]">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)] mb-3">
            ያግኙን
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
            Get In Touch
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
            ለጥያቄዎችዎ፣ ለጸሎት ጥያቄዎች እና ስለ አገልግሎታችን ተጨማሪ መረጃ ከፈለጉ እኛን ለማግኘት አያመንቱ።
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-[1fr_1.4fr] gap-10 items-start">
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--accent-primary)] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold">አድራሻ</div>
                  <div className="text-[var(--text-secondary)]">አማሮ ኬሌ (ከ አስተዳደር ህንጻ ወረድ ብሎ)</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[var(--accent-primary)] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold">ስልክ</div>
                  <div className="text-[var(--text-secondary)]">+251 964 174 098 / +251 985 109 283</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[var(--accent-primary)] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold">ኢሜይል</div>
                  <div className="text-[var(--text-secondary)]">contact@crosschurch.org</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[var(--accent-primary)] mt-1 shrink-0" />
                <div>
                  <div className="font-semibold">የስራ ሰዓት</div>
                  <div className="text-[var(--text-secondary)]">
                    ሰኞ - አርብ: 2:00 ጠዋት - 11:00 ሰዓት<br />
                    እሁድ: ጠዋት 3:00 ሰዓት ጀምሮ
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-4">
              <h2 className="text-base font-bold">መልዕክት ይላኩልን</h2>

              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1">ስም / Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)]"
                  placeholder="ሙሉ ስምዎን ያስገቡ"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1">ስልክ (Optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)]"
                    placeholder="+251 9XX XXX XXX"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-secondary)] mb-1">ኢሜይል / Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)]"
                    placeholder="example@mail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1">ጉዳዩ / Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)]"
                  placeholder="የመልዕክቱ ርዕስ"
                />
              </div>

              <div>
                <label className="block text-xs text-[var(--text-secondary)] mb-1">መልዕክት / Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)] resize-none"
                  placeholder="ዝርዝር ሀሳብዎን እዚህ ይጻፉ..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-lg text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                {isSubmitting ? 'በመላክ ላይ...' : 'መልዕክት ላክ'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default ContactPage

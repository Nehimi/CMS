import React from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const VisionPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const visionItems = [
    {
      title: "ተልዕኮ (Mission)",
      desc: "በመስቀሉ ስራ የዳነ፣ በቃሉ የታነጸ እና በመንፈስ ቅዱስ ኃይል የሚመራ ትውልድ ማፍራት። ወንጌልን በዘመናዊ መንገድ ለጥማተኞች ሁሉ ማድረስ።"
    },
    {
      title: "ራዕይ (Vision)",
      desc: "በሀገራችን እና በአለም ዙሪያ የክርስቶስ ብርሃን ሲበራ ማየት። እያንዳንዱ ሰው የጌታን ፍቅር አውቆ ወደ መንግስቱ ሲገባ ማየት የዘወትር ናፍቆታችን ነው።"
    },
    {
      title: "እሴቶቻችን (Core Values)",
      desc: "እውነተኛ ፍቅር፣ ቅድስና፣ እና ተፅዕኖ ፈጣሪ ህይወት። እርስ በእርስ በመተሳሰብ እና በእግዚአብሔር ቃል ላይ በመመስረት ለሌሎች ምሳሌ መሆን።"
    }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-14 pb-10 border-b border-[var(--border-subtle)]">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)] mb-3">
            ራዕይ እና ተልዕኮ
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
            እምነትን በትውልድ መካከል
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
            "በአንተ ዘንድ የሕይወት ምንጭ አለና፤ በብርሃንህ ብርሃንን እናያለን።" — መዝሙረ ዳዊት 36፡9
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-12 border-b border-[var(--border-subtle)]">
          <div className="divide-y divide-[var(--border-subtle)]">
            {visionItems.map((item, i) => (
              <div key={i} className="py-6 first:pt-0 last:pb-0">
                <h2 className="text-lg font-bold mb-2">{item.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-12 space-y-6">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)] mb-2">
              የእኛ ልብ
            </p>
            <h2 className="text-2xl font-bold mb-3">እኛ የምናምነው በለውጥ ነው</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              ጌታ ኢየሱስ ማንኛውንም የተሰበረ ህይወት የማደስ ሃይል አለው። እኛ ደግሞ በጌታ ፍቅር የተሳሰረ፣ እርስ በእርስ የሚደጋገፍ እና የሚዋደድ ቤተሰብ ነን።
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "ሁሉን የሚለውጥ የእግዚአብሔር ቃል",
              "ተፅዕኖ ፈጣሪ እና ቅዱስ የሆነ አኗኗር",
              "ለሁሉም ክፍት የሆነ የአባትነት ፍቅር",
              "የሚመጣውን ትውልድ ለታላቅ ክብር ማዘጋጀት"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-2.5 p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity"
            >
              አሁን ይጀምሩ <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default VisionPage

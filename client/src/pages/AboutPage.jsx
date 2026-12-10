import React, { useState } from 'react'
import { ArrowRight, History, Target, Zap, Globe, Compass, Heart, ShieldCheck, Gem, Music } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const AboutPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const pillars = [
    {
      title: "ታሪካችን",
      text: "አገልግሎታችን በመለኮታዊ ጸጋ ተመስርቶ፣ ዛሬ በብዙ ሺዎች የሚቆጠሩ ነፍሳትን ህይወት የሚለውጥ ታላቅ መንፈሳዊ አሻራ እያሳረፈ ይገኛል።",
      icon: History
    },
    {
      title: "ራዕያችን",
      text: "በወንጌል እውነት የታነጸ፣ በመንፈስ ቅዱስ ኃይል የሚመራ እና የመለኮታዊውን መንግስት ክብር የሚገልጥ ትውልድ ማፍራት።",
      icon: Target
    }
  ]

  const values = [
    { title: "ፍቅር", icon: Heart, desc: "ሁሉንም ሰው በክርስቶስ ፍቅር መቀበልና ማገልገል።" },
    { title: "ቅድስና", icon: ShieldCheck, desc: "በእግዚአብሔር ቃል ላይ የተመሠረተ የተቀደሰ ሕይወት።" },
    { title: "ታማኝነት", icon: Target, desc: "በተሰጠን አገልግሎት ሁሉ የታመነ አገልጋይ መሆን።" },
    { title: "ልቀት", icon: Gem, desc: "በምንሠራቸው ሥራዎች ሁሉ ምርጡንና ጥራት ያለውን ማቅረብ።" }
  ]

  const ministries = [
    { title: "ወጣቶች", icon: Zap, desc: "ቀጣዩን ትውልድ በክርስቶስ እውነት እና በታላቅ ራዕይ መገንባት።" },
    { title: "ሚዲያ", icon: Globe, desc: "ወንጌልን በዘመናዊ ቴክኖሎጂ እና በፈጠራ ዘዴዎች ለዓለም ማዳረስ።" },
    { title: "ስርጭት", icon: Compass, desc: "የእግዚአብሔርን መንግሥት በሁሉም ስፍራዎች ማስፋፋት እና ነፍሳትን ማዳን።" },
    { title: "አምልኮ", icon: Music, desc: "በመንፈስ እና በእውነት ላይ የተመሠረተ የእግዚአብሔርን ክብር የመግለጥ አገልግሎት።" }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto pt-4">
            <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              ስለ ቤተክርስቲያናችን
            </h1>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400">
              እኛ የወንጌልን እውነት እና የእግዚአብሔርን ፍቅር በተግባር የምንኖርና የምናበስር ማህበረሰብ ነን።
            </p>
          </div>

          {/* History & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((p, i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 shadow-sm">
                <div className="w-11 h-11 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
                  <p.icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{p.title}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>

          {/* Core Values */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">እሴቶቻችን</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((val, i) => (
                <div key={i} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 shadow-sm">
                  <div className="w-10 h-10 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-lg flex items-center justify-center mb-4">
                    <val.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{val.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Story Banner */}
          <section className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 sm:p-10 flex flex-col justify-center space-y-4">
              <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">ተልዕኮ</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">ወሰን የሌለው ተጽዕኖ</h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                በክርስቶስ ፍቅር የታነጸው አገልግሎታችን ድንበር ሳይገድበው በዓለም ዙሪያ ተስፋን እና ብርሃንን እያበራ ይቀጥላል። እኛ የምንተጋው ለእግዚአብሔር መንግሥት ክብር ነው።
              </p>
            </div>
            <div className="h-64 lg:h-auto bg-gray-100 dark:bg-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=1500"
                alt="Church gathering"
                className="w-full h-full object-cover"
              />
            </div>
          </section>

          {/* Ministry Focus */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">የአገልግሎት ዘርፎች</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ministries.map((item, i) => (
                <div key={i} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 shadow-sm">
                  <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="bg-indigo-600 rounded-xl p-8 sm:p-10 text-center text-white space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold">አዲስ ታሪክ አብረን እንጀምር</h2>
            <p className="text-sm sm:text-base text-indigo-100 max-w-xl mx-auto">
              የመንግስቱ ተካፋይ በመሆን የታላቁ ለውጥ አካል ለመሆን ተጠርተዋል፤ ዛሬውኑ ይቀላቀሉን።
            </p>
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-indigo-700 font-medium text-sm rounded-lg hover:bg-indigo-50 transition-colors"
            >
              አሁን ይጀምሩ <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AboutPage

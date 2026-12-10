import React from 'react'
import { Zap, ArrowRight, Flame, BookOpen, Users, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const YouthPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const programs = [
    {
      title: 'የአርብ ማታ አምልኮ',
      desc: 'በደመቀ አምልኮ፣ ኃይል ባለው ቃል እና በልዩ ህብረት የሳምንቱን ድካም የምናራግፍበት ጊዜ።',
      icon: Flame,
      time: 'አርብ - 11:30 ማታ'
    },
    {
      title: 'ትምህርት እና ውይይት',
      desc: 'የእግዚአብሔርን ቃል በጥልቀት የምንማርበት፣ የህይወት ተግዳሮቶችን በቃል መነፅር የምንፈታበት መድረክ።',
      icon: BookOpen,
      time: 'እሁድ - 8:00 ከሰዓት'
    },
    {
      title: 'ህብረት እና ዝግጅቶች',
      desc: 'በተለያዩ አዝናኝ እና መንፈሳዊ ዝግጅቶች እርስ በእርስ የምንተዋወቅበት እና የምንተናነፅበት ፕሮግራም።',
      icon: Users,
      time: 'በየወሩ'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto pt-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-medium mb-4">
              <Zap className="w-3.5 h-3.5" /> የወጣቶች ሚኒስትሪ
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              ተፅዕኖ ፈጣሪ ትውልድ
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              "ማንም ታናሽነትህን አይናቀው፤ ነገር ግን በቃልና በኑሮ፣ በፍቅርም፣ በእምነትም፣ በንጽሕናም ምሳሌ ሁን።" — 1ኛ ጢሞቴዎስ 4፡12
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {programs.map((prog, i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
                    <prog.icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{prog.title}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{prog.desc}</p>
                </div>
                <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <CalendarDays className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>{prog.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-indigo-600 rounded-xl p-8 text-center text-white space-y-4">
            <h2 className="text-2xl font-bold">የወጣቶች ህብረትን ይቀላቀሉ</h2>
            <p className="text-sm text-indigo-100 max-w-xl mx-auto">
              ከሌሎች ወጣቶች ጋር በመተዋወቅ በእምነት እና በአላማ ለማደግ አሁኑኑ ይመዝገቡ።
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-indigo-700 text-sm font-medium rounded-lg hover:bg-indigo-50 transition-colors"
            >
              ይመዝገቡ <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default YouthPage

import React from 'react'
import { Video, Star, Bell, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const NewsFeed = () => (
  <section id="ዜና" className="py-16 md:py-24 bg-gray-900 dark:bg-zinc-950 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold text-indigo-400 mb-3">ማህበራዊ ግንኙነት</p>
          <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">የዜና ግድግዳ</h3>
          <p className="text-base text-gray-400 leading-relaxed max-w-xl">
            ቤተክርስቲያኗ የምታወጣቸውን አዳዲስ ዜናዎች፣ ቪዲዮዎች እና መንፈሳዊ መልዕክቶች አባላት በየቀኑ እንዲከታተሉ የሚያስችል መድረክ።
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: Video, title: 'ቀጥታ ስርጭት', desc: 'የአምልኮ ፕሮግራሞችን እዚሁ ይከታተሉ' },
            { icon: Star, title: 'ልዩ መልዕክት', desc: 'የፓስተሮች ሳምንታዊ መንፈሳዊ ትምህርቶች' }
          ].map((item, i) => (
            <div key={i} className="p-5 bg-gray-800/70 rounded-xl border border-gray-800">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-base font-semibold mb-1.5">{item.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <Link to="/news" className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
          ሁሉንም ዜናዎች ይዩ <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="relative">
        <div className="rounded-2xl overflow-hidden border border-gray-800">
          <img src="/assets/news_feed.png" alt="News Feed" className="w-full h-auto" />
        </div>
        <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-4 sm:right-4 p-4 bg-white text-gray-900 rounded-xl shadow-lg flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center shrink-0">
            <Bell className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-500">አዲስ መልዕክት</p>
            <p className="text-sm font-semibold text-gray-900">"ተባርካችኋል!"</p>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default NewsFeed

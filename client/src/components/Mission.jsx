import React from 'react'
import { Zap, Heart } from 'lucide-react'

const Mission = () => (
  <section className="py-16 md:py-24 bg-gray-50 dark:bg-zinc-900/50 border-y border-gray-200 dark:border-zinc-800 transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      <div>
        <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3">ተልዕኮአችን</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
          ተልዕኮአችን ትውልድን መድረስ ነው
        </h2>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-xl">
          እግዚአብሔር በሰጠን ፀጋ እና በዘመናዊ የቴክኖሎጂ አቅም በመጠቀም፣ እያንዳንዱ ድንበር ላይ ወንጌልን ለማድረስ ቆርጠን ተነስተናል።
        </p>

        <div className="inline-flex items-center gap-4 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
          <img
            src="/assets/hero.png"
            className="w-12 h-12 object-cover rounded-full border border-gray-200 dark:border-zinc-700"
            alt="Leader"
          />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">ፓስተር ዳዊት ሰለሞን</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">የቤተክርስቲያን መሪ</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="aspect-[3/4] rounded-xl overflow-hidden border border-gray-200 dark:border-zinc-800">
            <img src="/assets/modern_hero.png" className="w-full h-full object-cover" alt="Community 1" />
          </div>
          <div className="aspect-square rounded-xl bg-gray-900 dark:bg-zinc-900 border border-gray-800 p-6 flex flex-col items-center justify-center text-white">
            <Heart className="w-8 h-8 text-indigo-400 fill-indigo-400 mb-2" />
            <p className="text-xs font-medium text-gray-300">እውነተኛ ፍቅር</p>
          </div>
        </div>

        <div className="pt-8 space-y-4">
          <div className="aspect-square rounded-xl bg-indigo-600 p-6 flex flex-col justify-end text-white">
            <Zap className="w-7 h-7 text-white mb-3" />
            <h4 className="text-xl font-bold leading-snug">ኢየሱስ ጌታ ነው።</h4>
          </div>
          <div className="aspect-[3/4] rounded-xl overflow-hidden border border-gray-200 dark:border-zinc-800">
            <img src="/assets/groups.png" className="w-full h-full object-cover" alt="Community 2" />
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Mission

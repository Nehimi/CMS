import React from 'react'
import { ArrowRight, Video, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'

const Hero = () => (
  <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-white dark:bg-zinc-950 transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      <div>
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-100 dark:border-indigo-900">
            ዲጂታል አገልግሎት
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs font-medium border border-red-100 dark:border-red-900/50">
            <span className="w-2 h-2 bg-red-500 rounded-full" />
            ቀጥታ ስርጭት
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight mb-6">
          እምነትን በዘመናዊ መልክ
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-xl">
          የኢትዮጵያ ሙሉ ወንጌል ቤተክርስቲያን ዘመናዊ የአስተዳደር ስርዓት። ሰዎችን ለማገልገል እና ወንጌልን ለማዳረስ የተዘጋጀ።
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/auth" className="w-full sm:w-auto">
            <button className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
              አሁን ይጀምሩ <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
          <button className="w-full sm:w-auto px-6 py-3 bg-white dark:bg-zinc-900 text-gray-800 dark:text-gray-200 font-medium rounded-lg border border-gray-300 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">
            <Video className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> ማሳያ
          </button>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-200 dark:border-zinc-800 flex items-center gap-10">
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">5K+</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">አባላት</p>
          </div>
          <div className="w-px h-10 bg-gray-200 dark:bg-zinc-800" />
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">24/7</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">ድጋፍ</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-800 shadow-sm">
          <img
            src="/assets/modern_hero.png"
            alt="Church"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 p-4 bg-white/95 dark:bg-zinc-900/95 rounded-xl border border-gray-200 dark:border-zinc-800 flex items-center gap-4">
            <div className="p-2.5 bg-red-500 rounded-lg shrink-0">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <p className="text-gray-900 dark:text-white text-sm font-semibold">ነፍሳትን ማዳን</p>
              <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">ቅድሚያ የምንሰጠው አላማ</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Hero

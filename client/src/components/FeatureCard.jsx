import React from 'react'
import { ArrowRight } from 'lucide-react'

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm hover:shadow-md transition-shadow">
    <div className="w-11 h-11 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mb-4">
      <Icon className="w-5 h-5" />
    </div>
    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 leading-snug">{title}</h3>
    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm mb-4">{description}</p>
    <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-medium text-sm gap-1">
      ተጨማሪ ይመልከቱ <ArrowRight className="w-4 h-4" />
    </div>
  </div>
)

export default FeatureCard

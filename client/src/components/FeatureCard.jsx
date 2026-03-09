import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="p-8 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] dark:shadow-none hover:shadow-[0_20px_50px_rgba(79,70,229,0.08)] transition-all duration-500 group relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-indigo-100/50 transition-colors" />
    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-100 dark:shadow-none group-hover:rotate-6 transition-transform duration-300">
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-snug transition-colors">{title}</h3>
    <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base mb-4 transition-colors">{description}</p>
    <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-bold text-sm gap-1 group-hover:gap-2 transition-all">
      ተጨማሪ ይመልከቱ <ArrowRight className="w-4 h-4" />
    </div>
  </motion.div>
)


export default FeatureCard

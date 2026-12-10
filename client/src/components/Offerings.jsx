import React, { useState } from 'react'
import { HeartHandshake, ArrowRight, CheckCircle2, Copy, Check } from 'lucide-react'

const Offerings = () => {
  const [copied, setCopied] = useState(false)
  const [amount, setAmount] = useState('')

  const handleCopy = () => {
    navigator.clipboard.writeText('1000249255125')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-zinc-950 transition-colors" id="መባ-እና-ስጦታ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gray-50 dark:bg-zinc-900 rounded-2xl p-6 sm:p-10 lg:p-12 border border-gray-200 dark:border-zinc-800 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">በጎ ስጦታ</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
              አስራት እና ስጦታ
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              "በደስታ የሚሰጠውን እግዚአብሔር ይወዳል" (2ኛ ቆሮ 9፡7)። አገልግሎታችንን ለመደገፍ እና የእግዚአብሔርን ስራ ለማስፋፋት አሁኑኑ ተሳታፊ ይሁኑ።
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {['አስራት እና መባ', 'ለህንፃ ስራ', 'ለድሆች መርጃ', 'ለሚሲዮን ስራ'].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-gray-800 dark:text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-950 p-6 sm:p-8 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/60 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">ድጋፍ</p>
                <p className="text-base font-semibold text-gray-900 dark:text-white">የበረከት ተሳትፎ</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">የስጦታ መጠን ያስገቡ (ብር)</label>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-2xl font-bold text-gray-900 dark:text-white focus:border-indigo-500 outline-none"
                placeholder="0.00"
              />
            </div>

            <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
              አሁን ይስጡ <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-4 border-t border-gray-200 dark:border-zinc-800">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">ቀጥታ የባንክ ዝውውር (CBE Account)</p>
              <div
                onClick={handleCopy}
                className="flex items-center justify-between gap-3 p-3 bg-gray-50 dark:bg-zinc-900 rounded-lg border border-gray-200 dark:border-zinc-800 cursor-pointer hover:border-indigo-400 transition-colors"
              >
                <span className="font-mono text-base font-semibold text-gray-900 dark:text-white">1000249255125</span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium ${copied ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' : 'bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-zinc-700'}`}>
                  {copied ? <><Check className="w-3.5 h-3.5" /> ተቀድቷል</> : <><Copy className="w-3.5 h-3.5" /> ቅዳ</>}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Offerings

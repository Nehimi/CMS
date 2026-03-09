import React from 'react'
import { HeartHandshake, ShieldCheck, Star, ArrowRight } from 'lucide-react'

const Offerings = () => (
  <section className="py-24 bg-gray-50 overflow-hidden relative text-gray-900 border-t border-gray-100">
    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-100/30 blur-[150px] rounded-full translate-x-1/2 -z-10" />
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-white rounded-[48px] p-8 md:p-20 shadow-2xl shadow-indigo-100 border border-gray-100 flex flex-col lg:flex-row gap-16 items-center">
         <div className="lg:w-1/2 space-y-8">
            <div className="w-16 h-16 bg-yellow-400 rounded-3xl flex items-center justify-center shadow-xl shadow-yellow-100">
               <HeartHandshake className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight tracking-tight">አስራት እና ስጦታ</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              "በደስታ የሚሰጠውን እግዚአብሔር ይወዳል" (2ኛ ቆሮ 9፡7)። አገልግሎታችንን ለመደገፍ እና የእግዚአብሔርን ስራ ለማስፋፋት በዲጂታል አማራጮች በቀላሉ መስጠት ይችላሉ።
            </p>
            <div className="space-y-4">
              {['አስራት እና መባ', 'ለህንፃ ስራ', 'ለድሆች መርጃ', 'ለሚሲዮን ስራ'].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-lg font-bold text-gray-800">
                   <ShieldCheck className="w-6 h-6 text-indigo-600" />
                   {item}
                </div>
              ))}
            </div>
         </div>
         <div className="lg:w-1/2 w-full">
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[40px] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
               <div className="relative z-10 space-y-10">
                  <div className="flex justify-between items-start">
                     <div>
                        <p className="text-indigo-200 text-sm font-bold uppercase tracking-widest mb-1">ጠቅላላ ስጦታ</p>
                        <h4 className="text-3xl font-black italic">በመስቀሉ ስራ የተዋጀን</h4>
                     </div>
                     <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                        <Star className="w-6 h-6 text-white" />
                     </div>
                  </div>
                  <div className="space-y-6">
                     <div className="bg-white/10 backdrop-blur-md rounded-[24px] p-6 border border-white/20">
                        <p className="text-indigo-100 text-sm mb-2 font-bold">ለምን ያህል መስጠት ይፈልጋሉ?</p>
                        <div className="text-4xl font-black flex items-center gap-3">
                           <span>ብር</span>
                           <input type="text" className="bg-transparent border-none outline-none w-full text-white placeholder-white/50" placeholder="0.00" />
                        </div>
                     </div>
                     
                     <button className="w-full py-6 bg-white text-indigo-600 font-black rounded-[24px] text-xl hover:scale-105 transition-all shadow-xl active:scale-95 group text-center flex items-center justify-center gap-2">
                        አሁን ይስጡ <ArrowRight className="w-6 h-6" />
                     </button>

                     <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                           <div className="w-full border-t border-white/20"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase font-black">
                           <span className="bg-indigo-700 px-4 text-indigo-200">ወይም በባንክ</span>
                        </div>
                     </div>

                     <div className="flex flex-col gap-2 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 group/item hover:bg-white/10 transition-all">
                        <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest leading-none">የባንክ ሂሳብ ቁጥር (CBE)</p>
                        <div className="flex items-center justify-between">
                           <span className="text-lg font-black tracking-widest text-white">1000249255125</span>
                           <button 
                             onClick={() => navigator.clipboard.writeText('1000249255125')} 
                             className="px-4 py-2 bg-white/10 hover:bg-white rounded-lg text-[10px] font-black uppercase transition-all hover:text-indigo-600"
                           >
                             ገልብጥ
                           </button>
                        </div>
                     </div>
                  </div>
                  <p className="text-center text-indigo-200 text-[10px] font-black uppercase tracking-widest mt-6 opacity-60">የእርስዎ ስጦታ ለወንጌል ስርጭት ከፍተኛ አስተዋጽኦ ያደርጋል።</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  </section>
)

export default Offerings

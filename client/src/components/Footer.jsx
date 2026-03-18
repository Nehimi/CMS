import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Facebook, Instagram, Twitter, Mail, Globe } from 'lucide-react'
import CrossLogo from './CrossLogo'

const Footer = () => (
  <footer className="py-12 md:py-24 bg-gray-900 text-white relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 md:gap-16 pb-12 md:pb-20">
        {/* Branding & Socials */}
        <div className="space-y-6 md:space-y-8 lg:col-span-1">
           <div className="flex items-center gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white dark:bg-white/5 rounded-2xl md:rounded-3xl flex items-center justify-center p-2.5 md:p-3.5 overflow-hidden shadow-xl border border-white/20">
                  <CrossLogo className="w-full h-full text-indigo-600 drop-shadow-lg" />
                </div>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-black tracking-tighter text-white leading-none uppercase">በመስቀሉ ስራ <br className="md:hidden"/> የተዋጀች</span>
                <span className="text-[10px] md:text-xs font-bold text-indigo-400 uppercase tracking-widest mt-1">ቤተክርስቲያን</span>
              </div>
           </div>
           <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">በመስቀሉ ስራ የተዋጀች ቤተክርስቲያን መንፈሳዊ እድገትን እና የዲጂታል ዘመንን በማጣመር ምእመናንን ለማገልገል የቆመች ናት።</p>
           <div className="flex gap-3 md:gap-4">
              {[Facebook, Instagram, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 md:w-10 md:h-10 bg-white/5 hover:bg-white/10 rounded-lg md:rounded-xl flex items-center justify-center transition-all hover:-translate-y-1">
                  <Icon className="w-4 h-4 md:w-5 md:h-5 text-gray-400 hover:text-white" />
                </a>
              ))}
           </div>
        </div>

        {/* Links Grid - 2 columns on mobile */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-8">
          <div>
             <h4 className="text-sm md:text-lg font-black uppercase tracking-widest mb-4 md:mb-8 text-white underline md:no-underline decoration-indigo-600 underline-offset-4">ፈጣን ሊንኮች</h4>
             <ul className="space-y-3 md:space-y-4 text-gray-400 text-xs md:text-base font-bold">
                {[
                  { name: 'ስለ እኛ', path: '/about' },
                  { name: 'ስብከቶች', path: '/sermons' },
                  { name: 'የዜና ግድግዳ', path: '/news' },
                  { name: 'የበጎ አድራጎት ማዕከል', path: '/charity' },
                  { name: 'የምስክርነት ክፍል', path: '/testimonies' },
                  { name: 'ኩነቶች', path: '/events' }
                ].map((link, i) => (
                  <li key={i}>
                    <Link to={link.path} className="hover:text-indigo-400 transition-colors flex items-center gap-2 group">
                      <div className="w-1 h-1 bg-indigo-600 rounded-full group-hover:w-3 transition-all" /> {link.name}
                    </Link>
                  </li>
                ))}
             </ul>
          </div>

          <div>
             <h4 className="text-sm md:text-lg font-black uppercase tracking-widest mb-4 md:mb-8 text-white underline md:no-underline decoration-indigo-600 underline-offset-4">ሚኒስትሪዎች</h4>
             <ul className="space-y-3 md:space-y-4 text-gray-400 text-xs md:text-base font-bold">
                {[
                  { name: 'የመዘምራን ክፍል', path: '/choir' },
                  { name: 'የወጣቶች ሚኒስትሪ', path: '/youth' },
                  { name: 'የልጆች አገልግሎት', path: '/children' },
                  { name: 'የጸሎት ተቋማት', path: '/prayer' },
                  { name: 'የሚዲያ ሚኒስትሪ', path: '/sermons' }
                ].map((link, i) => (
                  <li key={i}>
                    <Link to={link.path} className="hover:text-indigo-400 transition-colors flex items-center gap-2 group">
                      <div className="w-1 h-1 bg-indigo-600 rounded-full group-hover:w-3 transition-all" /> {link.name}
                    </Link>
                  </li>
                ))}
             </ul>
          </div>
        </div>

        {/* Contact info */}
        <div className="lg:col-span-1">
           <h4 className="text-sm md:text-lg font-black uppercase tracking-widest mb-4 md:mb-8 text-white underline md:no-underline decoration-indigo-600 underline-offset-4">ያግኙን</h4>
           <div className="space-y-4 md:space-y-6">
              <div className="flex gap-4">
                <div className="w-9 h-9 md:w-10 md:h-10 bg-indigo-600/20 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe className="w-4 h-4 md:w-5 md:h-5 text-indigo-400" />
                </div>
                <p className="text-gray-400 text-xs md:text-sm font-medium">አማሮ ከለ (ከዶንሶ ትምህርት ቤት)<br/>  ወረድ ብሎ</p>
              </div>
              <div className="flex gap-4">
                <div className="w-9 h-9 md:w-10 md:h-10 bg-indigo-600/20 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-indigo-400" />
                </div>
                <p className="text-gray-400 text-xs md:text-sm font-medium">nehimigulufa748@gmail.com<br/> +251 964174098</p>
              </div>
           </div>
        </div>
      </div>

      <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5">
        <p className="text-gray-500 font-bold text-sm">© 2026 በመስቀሉ ስራ
የተዋጀች ዓለም አቀፍ  ቤተክርስቲያን። መብቱ በህግ የተጠበቀ ነው።</p>
        <div className="flex gap-8 text-xs font-black uppercase tracking-widest text-gray-500">
           <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
           <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
           <Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer

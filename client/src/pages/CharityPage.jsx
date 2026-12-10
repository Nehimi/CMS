import React, { useState } from 'react'
import { Soup, GraduationCap, Activity, Globe, ArrowRight, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CharityPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('ሁሉም')
  const navigate = useNavigate()

  const projects = [
    {
      id: 1,
      title: "የተራቡትን መመገብ",
      category: "ምግብ ድጋፍ",
      desc: "በየሳምንቱ ከ200 በላይ ለሚሆኑ አቅመ ደካማ ወገኖች እና ጎዳና ተዳዳሪዎች የምሳ መርሃ-ግብር እናዘጋጃለን።",
      stats: "2,400+ ምግቦች በወር",
      icon: Soup,
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200",
      progress: 85
    },
    {
      id: 2,
      title: "የትምህርት ድጋፍ",
      category: "ትምህርት",
      desc: "ለአቅመ ደካማ ተማሪዎች የትምህርት ቁሳቁስ፣ የደንብ ልብስ እና ወርሃዊ ክፍያ በመሸፈን የወደፊት ተስፋቸውን እናለመልማለን።",
      stats: "150+ ተማሪዎች",
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200",
      progress: 60
    },
    {
      id: 3,
      title: "የህክምና እርዳታ",
      category: "ጤና",
      desc: "የህክምና ወጪያቸውን መሸፈን ለማይችሉ ወገኖች የመድሃኒት እና የህክምና ድጋፍ በማድረግ የፈውስ ተካፋይ እናደርጋለን።",
      stats: "300+ ተረጂዎች",
      icon: Activity,
      image: "https://images.unsplash.com/photo-1576091160550-217359f48f4c?auto=format&fit=crop&q=80&w=1200",
      progress: 45
    },
    {
      id: 4,
      title: "የመጠለያ ፕሮጀክት",
      category: "መጠለያ",
      desc: "ቤት የሌላቸውን እና በተለያዩ አደጋዎች የተጎዱ ቤተሰቦችን መልሶ ለማቋቋም የምናደርገው የቤት ግንባታ ፕሮጀክት።",
      stats: "5 ቤቶች ተገንብተዋል",
      icon: Globe,
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=1200",
      progress: 30
    }
  ]

  const categories = ['ሁሉም', 'ምግብ ድጋፍ', 'ትምህርት', 'ጤና', 'መጠለያ']

  const filteredProjects = projects.filter(project => {
    return activeCategory === 'ሁሉም' || project.category === activeCategory
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                የበጎ አድራጎት ማዕከል
              </h1>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
                በክርስቶስ ፍቅር የተቸገሩ ወገኖቻችንን ለመርዳት እና ተስፋ ለመስጠት የምንሰራቸው ማህበራዊ አገልግሎቶች።
              </p>
            </div>
            <button
              onClick={() => navigate('/charity/register')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shrink-0"
            >
              <Heart className="w-4 h-4" /> በበጎ ፈቃደኝነት ይሳተፉ
            </button>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 border-b border-gray-200 dark:border-zinc-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-zinc-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative h-56 bg-gray-100 dark:bg-zinc-800">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 dark:bg-zinc-900/95 rounded-md text-xs font-medium text-gray-800 dark:text-gray-200">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{project.title}</h2>
                      <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">{project.stats}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{project.desc}</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                        <span>የፕሮጀክቱ ሂደት</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${project.progress}%` }} />
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <button
                        onClick={() => navigate('/offerings')}
                        className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                      >
                        ድጋፍ ያድርጉ <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => navigate('/charity/register')}
                        className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      >
                        አብሮ መስራት
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default CharityPage

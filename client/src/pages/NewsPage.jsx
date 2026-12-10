import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SectionDots from '../components/SectionDots'

const NewsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('ሁሉም')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const navigate = useNavigate()

  const categories = ['ሁሉም', 'ምስክርነት', 'ቤተክርስቲያን', 'መርሃ-ግብር', 'ትምህርት', 'ስልጠና']

  const newsItems = [
    {
      id: 1,
      category: "ምስክርነት",
      title: "በእምነት የተገኘው ታላቅ የህይወት መታደስ",
      excerpt: "ከዓመታት ስቃይ በኋላ በጌታ ጸጋ ያገኘሁት ነፃነት እና ሰላም ለሌሎችም ተስፋ እንዲሆን እመሰክራለሁ።",
      date: "Mar 09, 2026",
      author: "ይሳቅ ደሳለኝ",
      readTime: "5 min",
      popular: true
    },
    {
      id: 2,
      category: "ስልጠና",
      title: "ለወጣቶች የሚሰጠው የክህሎት ማበልጸጊያ ስልጠና ተጀመረ",
      excerpt: "ማዕከሉ በህንፃው ውስጥ ባዘጋጀው ዘመናዊ ክፍል ለወጣቶች የቴክኖሎጂ እና የመንፈሳዊ ህይወት ስልጠና መስጠት ጀምሯል።",
      date: "Mar 08, 2026",
      author: "የወጣቶች አገልግሎት",
      readTime: "2 min",
      popular: false
    },
    {
      id: 3,
      category: "መርሃ-ግብር",
      title: "የወጣቶች የጸሎት ምሽት ልዩ መርሃ-ግብር",
      excerpt: "በሚመጣው የወጣቶች አገልግሎት እና ጸሎት ልዩ የሆነ የምስጋና እና የጸሎት ምሽት ተዘጋጅቷል።",
      date: "Mar 07, 2026",
      author: "የወጣቶች ዘርፍ",
      readTime: "4 min",
      popular: true
    },
    {
      id: 4,
      category: "ቤተክርስቲያን",
      title: "በታላቅ አምልኮ እና ምስጋና የተከናወነ ልዩ የአምልኮ እና የጸሎት ምሽት",
      excerpt: "ከሁለት ቀናት በፊት በማዕከላችን የተከናወነው ልዩ የአምልኮ ጊዜ በብዙ በረከት እና የምስጋና ስግደት የተሞላ ድንቅ ቆይታ ነበር።",
      date: "Mar 06, 2026",
      author: "ቴክኖሎጂ ክፍል",
      readTime: "6 min",
      popular: true
    },
    {
      id: 5,
      category: "ትምህርት",
      title: "የመጽሐፍ ቅዱስ ጥናት ስልጠና",
      excerpt: "ለአዳዲስ አማኞች የተዘጋጀ መሰረታዊ የክርስቲያን ህይወት ስልጠና በቅርቡ ይጀምራል።",
      date: "Mar 04, 2026",
      author: "ትምህርት ዘርፍ",
      readTime: "8 min",
      popular: false
    },
    {
      id: 6,
      category: "መንፈሳዊ ህይወት",
      title: "በልባዊ አምልኮ እና በምልጃ የተሞላ ድንቅ ቆይታ",
      excerpt: "ዕድሜና ጾታ ሳይለይ መላው ማህበረሰብ በአንድነት ተሰብስቦ የእግዚአብሔርን ፊት የፈለገበትና በመለኮታዊ ኃይል የታደሰበት ልዩ የአምልኮ ጊዜ ነበር።",
      date: "መጋቢት 04, 2018",
      author: "የሚዲያ ክፍል",
      readTime: "4 min",
      popular: false
    },
    {
      id: 7,
      category: "ልዩ መርሃ-ግብር",
      title: "የምስጋና እና የክብር ምሽት በደመቀ ሁኔታ ተከበረ",
      excerpt: "በዝማሬ እና በቃል የታጀበው ልዩ ፕሮግራማችን እጅግ በረከት የሞላበት እና የወጣቶች ተሳትፎ በላቀ ሁኔታ የታየበት ነበር።",
      date: "መጋቢት 05, 2026",
      author: "የሚዲያ ክፍል",
      readTime: "5 min",
      popular: false
    },
    {
      id: 8,
      category: "ትምህርት",
      title: "ራዕይን መከተልና በትውልድ ላይ ተፅዕኖ መፍጠር",
      excerpt: "እውነተኛ መሪነት ራዕይን ከመቀበል ባለፈ ያንን ራዕይ በትዕግስት እና በእምነት ወደ መሬት ማውረድ ነው።",
      date: "መጋቢት 04, 2026",
      author: "የአመራር ዘርፍ",
      readTime: "3 min",
      popular: true
    }
  ]

  const filteredNews = activeCategory === 'ሁሉም'
    ? newsItems
    : newsItems.filter(item => item.category === activeCategory)

  const highlights = newsItems.filter(item => item.popular)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <SectionDots />

      <main className="flex-1">
        {/* Editorial Header */}
        <section id="top" className="max-w-4xl mx-auto px-6 pt-14 pb-10 border-b border-[var(--border-subtle)]">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)] mb-3">
            የቤተክርስቲያን ዜና እና ማስታወቂያዎች
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4 text-[var(--text-primary)]">
            የቤተክርስቲያን ዜናዎች
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
            የአገልግሎታችንን ወቅታዊ መረጃዎች፣ መርሃ-ግብሮች፣ ትምህርቶች እና ምስክርነቶች በአንድ ስፍራ ይከታተሉ።
          </p>
        </section>

        {/* Two-Column Editorial Section */}
        <section id="news" className="max-w-4xl mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-12 items-start">
            {/* Left Column: News List */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                  ወቅታዊ ዜናዎች
                </h2>
                {activeCategory !== 'ሁሉም' && (
                  <button
                    onClick={() => setActiveCategory('ሁሉም')}
                    className="text-xs font-medium text-[var(--accent-primary)] hover:underline cursor-pointer"
                  >
                    ሁሉንም አሳይ
                  </button>
                )}
              </div>

              <div className="divide-y divide-[var(--border-subtle)]">
                {filteredNews.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => navigate(`/news/${item.id}`)}
                    className="group py-6 first:pt-0 last:pb-0 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-secondary)] mb-1.5">
                      <span className="text-[var(--accent-primary)]">{item.category}</span>
                      <span>·</span>
                      <span>{item.date}</span>
                      <span>·</span>
                      <span>{item.readTime}</span>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold mb-1.5 group-hover:text-[var(--accent-primary)] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-3">
                      {item.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        ተጨማሪ አንብብ
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>

                      <span className="px-2 py-0.5 rounded text-[11px] font-mono-code bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                        {item.author}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Right Sidebar: Topics + Highlights + Newsletter */}
            <aside className="space-y-10 lg:sticky lg:top-24">
              <div>
                <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-4">
                  ርዕሶች
                </h2>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat
                    return (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer border ${
                          isActive
                            ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                            : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div id="highlights">
                <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-4">
                  ተወዳጅ መልዕክቶች
                </h2>
                <ul className="space-y-3.5">
                  {highlights.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => navigate(`/news/${item.id}`)}
                        className="group w-full text-left flex items-start gap-2.5 cursor-pointer"
                      >
                        <ArrowRight className="w-3.5 h-3.5 mt-1 shrink-0 text-[var(--accent-primary)] transition-transform group-hover:translate-x-1" />
                        <div>
                          <div className="text-sm font-medium group-hover:text-[var(--accent-primary)] transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                            {item.category} · {item.date}
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div id="subscribe" className="p-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-3">
                <h3 className="text-xs font-mono-code uppercase tracking-widest text-[var(--text-primary)]">
                  በኢሜይል ይከታተሉ
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  አዳዲስ ዜናዎች እና የመርሃ-ግብር ማስታወቂያዎች ሲወጡ በቀጥታ ይቀበሉ።
                </p>
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full px-3 py-2 rounded-md bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-md text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {subscribed ? 'ተመዝግበዋል ✓' : 'ይመዝገቡ'}
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default NewsPage

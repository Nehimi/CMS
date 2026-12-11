import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Play, Clock } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { API_BASE_URL } from '../config'

function formatDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

const SermonsPage = () => {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('ሁሉም')
  const [sermons, setSermons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadSermons = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/sermons`)
        const data = await res.json()
        if (isMounted && data.success) {
          setSermons(
            data.data.map((sermon) => ({
              id: sermon._id,
              title: sermon.title,
              preacher: sermon.preacher,
              date: formatDate(sermon.date),
              category: sermon.category,
              duration: sermon.duration,
              desc: sermon.description,
            }))
          )
        }
      } catch {
        // Leave the list empty; the empty state below covers it
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadSermons()
    return () => { isMounted = false }
  }, [])

  const categories = ['ሁሉም', ...Array.from(new Set(sermons.map((sermon) => sermon.category).filter(Boolean)))]

  const filteredSermons = activeCategory === 'ሁሉም'
    ? sermons
    : sermons.filter(sermon => sermon.category === activeCategory)

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-14 pb-10 border-b border-[var(--border-subtle)]">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)] mb-3">
            ስብከቶች እና ትምህርቶች
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
            የቃል ትምህርቶች
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
            የእግዚአብሔርን ቃል በቪዲዮ እና በድምጽ ይከታተሉ።
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-12 items-start">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)]">
                  ስብከቶች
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

              {loading ? (
                <p className="py-6 text-sm text-[var(--text-secondary)]">በመጫን ላይ...</p>
              ) : filteredSermons.length === 0 ? (
                <p className="py-6 text-sm text-[var(--text-secondary)]">
                  እስካሁን የተለቀቀ ስብከት የለም።
                </p>
              ) : (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {filteredSermons.map((sermon) => (
                    <article
                      key={sermon.id}
                      onClick={() => navigate(`/sermons/play/${sermon.id}`)}
                      className="group py-6 first:pt-0 last:pb-0 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-secondary)] mb-1.5">
                        <span className="text-[var(--accent-primary)]">{sermon.category}</span>
                        <span>·</span>
                        <span>{sermon.date}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {sermon.duration}</span>
                      </div>

                      <h3 className="text-lg md:text-xl font-bold mb-1.5 group-hover:text-[var(--accent-primary)] transition-colors">
                        {sermon.title}
                      </h3>

                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-3">
                        {sermon.desc}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                          <Play className="w-3.5 h-3.5" /> ተመልከት
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono-code bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                          {sermon.preacher}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <aside className="space-y-8 lg:sticky lg:top-24">
              <div>
                <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-4">
                  ምድቦች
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
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default SermonsPage

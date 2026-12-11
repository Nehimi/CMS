import React, { useState, useEffect } from 'react'
import { ArrowRight, PlusCircle, X, Send, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { API_BASE_URL } from '../config'

const TestimoniesPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('ሁሉም')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSubmissionOpen, setIsSubmissionOpen] = useState(false)
  const [testimonies, setTestimonies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { user, getToken } = useAuth()

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'የህይወት ለውጥ',
    isAnonymous: false
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const fetchTestimonies = async () => {
      try {
        setLoading(true)
        const API_BASE = API_BASE_URL
        const response = await fetch(`${API_BASE}/api/testimonies`)
        const result = await response.json()
        if (result.success) {
          setTestimonies(result.data)
        } else {
          setError(result.message)
        }
      } catch (err) {
        setError("መረጃውን ማግኘት አልተቻለም። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ።")
      } finally {
        setLoading(false)
      }
    }
    fetchTestimonies()
  }, [])

  const categories = ['ሁሉም', 'ፈውስ', 'የህይወት ለውጥ', 'ቤተሰብ', 'አገልግሎት', 'በረከት']

  const filtered = testimonies.filter(item => {
    const type = item.tags && item.tags.length > 0 ? item.tags[0] : 'ምስክርነት'
    const name = item.isAnonymous ? 'የተከበረ ምስክር' : `${item.author?.firstName || ''} ${item.author?.lastName || ''}`
    const matchesCategory = activeCategory === 'ሁሉም' || type === activeCategory
    const matchesSearch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      let token = null
      try {
        token = await getToken()
      } catch (err) {
        // Proceed as guest if no token
      }

      const API_BASE = API_BASE_URL
      const response = await fetch(`${API_BASE}/api/testimonies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` })
        },
        body: JSON.stringify({
          ...formData,
          tags: [formData.category],
          firstName: user?.firstName,
          lastName: user?.lastName,
          email: user?.email,
          profileImageUrl: user?.profileImageUrl
        })
      })

      const result = await response.json()
      if (result.success) {
        alert("ምስክርነትዎ በተሳካ ሁኔታ ተልኳል። በሚገባ ታይቶ ይለቀቃል።")
        setIsSubmissionOpen(false)
        setFormData({ title: '', content: '', category: 'የህይወት ለውጥ', isAnonymous: false })
      } else {
        alert(`ምስክርነቱን መላክ አልተቻለም: ${result.message || 'ያልታወቀ ስህተት'}`)
      }
    } catch (err) {
      alert("ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-14 pb-10 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)] mb-3">
              ምስክርነቶች
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-3">
              የእምነት ምስክርነቶች
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
              እግዚአብሔር በሰዎች ህይወት ውስጥ እያደረገ ያለውን ድንቅ ስራ የሚያሳዩ እውነተኛ ታሪኮች።
            </p>
          </div>
          <button
            onClick={() => setIsSubmissionOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" /> ምስክርነትዎን ያጋሩ
          </button>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-12 items-start">
            <div className="min-w-0">
              {loading ? (
                <div className="py-12 text-[var(--text-secondary)]">
                  <span className="inline-block w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin opacity-50" />
                </div>
              ) : error ? (
                <div className="py-8 text-sm text-rose-500">{error}</div>
              ) : filtered.length === 0 ? (
                <div className="py-12 text-sm text-[var(--text-secondary)]">ምንም ምስክርነት አልተገኘም።</div>
              ) : (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {filtered.map((story) => (
                    <article key={story._id || story.id} className="py-6 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-secondary)] mb-1.5">
                        <span className="text-[var(--accent-primary)]">{story.tags?.[0] || 'ምስክርነት'}</span>
                        <span>·</span>
                        <span>{new Date(story.createdAt).toLocaleDateString('am-ET')}</span>
                      </div>

                      <Link to={`/testimonies/${story._id || story.id}`}>
                        <h2 className="text-lg md:text-xl font-bold mb-1.5 break-words hover:text-[var(--accent-primary)] transition-colors">
                          {story.title}
                        </h2>
                      </Link>

                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed line-clamp-3 break-words mb-3">
                        "{story.content}"
                      </p>

                      <div className="flex items-center justify-between">
                        <Link
                          to={`/testimonies/${story._id || story.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                        >
                          ሙሉውን አንብብ <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono-code bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                          {story.isAnonymous ? 'የተከበረ ምስክር' : `${story.author?.firstName || ''} ${story.author?.lastName || ''}`}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <aside className="space-y-8 lg:sticky lg:top-24">
              <div>
                <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-3">
                  ፈልግ
                </h2>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ምስክርነት ፈልግ..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>
              </div>

              <div>
                <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-3">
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

      {isSubmissionOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={() => setIsSubmissionOpen(false)}>
          <div
            className="w-full max-w-lg bg-[var(--bg-card)] rounded-xl border border-[var(--border-subtle)] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border-subtle)]">
              <h3 className="text-base font-bold">ምስክርነትዎን ይላኩ</h3>
              <button onClick={() => setIsSubmissionOpen(false)} className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">የምስክርነቱ ርዕስ</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="አጭር ርዕስ ይጻፉ"
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">የምስክርነቱ ዓይነት</label>
                <div className="flex flex-wrap gap-2">
                  {categories.filter(c => c !== 'ሁሉም').map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setFormData({ ...formData, category: c })}
                      className={`px-3 py-1 rounded-md border text-xs font-medium transition-colors ${
                        formData.category === c
                          ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                          : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">ሙሉ ታሪክ</label>
                <textarea
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="እግዚአብሔር ያደረገለዎትን ድንቅ ነገር በዝርዝር ይጻፉ..."
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm outline-none focus:border-[var(--accent-primary)] resize-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isAnonymous"
                  checked={formData.isAnonymous}
                  onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                  className="w-4 h-4 accent-[var(--accent-primary)]"
                />
                <label htmlFor="isAnonymous" className="text-xs text-[var(--text-secondary)]">
                  በምስጢር ይላክ (ስሜ አይታይ)
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? 'በመላክ ላይ...' : 'ምስክርነቱን ላክ'} <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default TestimoniesPage

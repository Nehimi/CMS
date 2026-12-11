import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, Share2, Quote, Clock, Send, User } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import { API_BASE_URL } from '../config'

const readingTime = (text) => {
  const words = (text || '').trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.ceil(words / 200))} ደቂቃ`
}

const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'አሁን'
  if (mins < 60) return `ከ ${mins} ደቂቃ በፊት`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `ከ ${hours} ሰዓት በፊት`
  const days = Math.floor(hours / 24)
  if (days === 1) return 'ትናንት'
  if (days < 7) return `ከ ${days} ቀን በፊት`
  return new Date(dateStr).toLocaleDateString('am-ET')
}

const TestimonyDetailPage = () => {
  const { id } = useParams()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, getToken } = useAuth()

  const [story, setStory] = useState(null)
  const [comments, setComments] = useState([])
  const [others, setOthers] = useState([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  const [commentText, setCommentText] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setNotFound(false)
      try {
        const res = await fetch(`${API_BASE_URL}/api/testimonies/${id}`)
        const result = await res.json()
        if (result.success) {
          setStory(result.data)
        } else {
          setNotFound(true)
        }

        const cRes = await fetch(`${API_BASE_URL}/api/testimonies/${id}/comments`)
        const cResult = await cRes.json()
        if (cResult.success) setComments(cResult.data)

        const listRes = await fetch(`${API_BASE_URL}/api/testimonies`)
        const listResult = await listRes.json()
        if (listResult.success) {
          setOthers(listResult.data.filter((t) => t._id !== result.data?._id).slice(0, 4))
        }
      } catch (err) {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    const text = commentText.trim()
    if (!text) return
    setIsSubmitting(true)
    try {
      let token = null
      try {
        token = await getToken()
      } catch (err) {
        // Proceed as guest if no token
      }
      const res = await fetch(`${API_BASE_URL}/api/testimonies/${id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify({ text, name: user?.firstName })
      })
      const result = await res.json()
      if (result.success) {
        setComments([result.data, ...comments])
        setCommentText('')
      } else {
        alert(result.message || 'አስተያየቱን መላክ አልተቻለም')
      }
    } catch (err) {
      alert('ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="pt-24 pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-gray-500 dark:text-gray-400">
            <span className="inline-block w-6 h-6 rounded-full border-2 border-current border-t-transparent animate-spin opacity-50" />
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (notFound || !story) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="pt-24 pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="mb-6">
              <Link to="/testimonies" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                <ArrowLeft className="w-4 h-4" /> ወደ ምስክርነቶች ተመለስ
              </Link>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">ይህ ምስክርነት አልተገኘም።</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <Link to="/testimonies" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
              <ArrowLeft className="w-4 h-4" /> ወደ ምስክርነቶች ተመለስ
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <article className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden shadow-sm">
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 font-medium">
                      {story.tags?.[0] || 'ምስክርነት'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-gray-500 dark:text-gray-400">
                      <Clock className="w-3.5 h-3.5" /> {readingTime(story.content)}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {new Date(story.createdAt).toLocaleDateString('am-ET', { year: 'numeric', month: 'long' })}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-snug">
                    {story.title}
                  </h1>

                  <div className="text-base leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line">
                    {story.content}
                  </div>

                  <div className="pt-6 border-t border-gray-100 dark:border-zinc-800 flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg">
                      <Eye className="w-4 h-4" /> {story.views || 0}
                    </span>
                    <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-zinc-700 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                      <Share2 className="w-4 h-4" /> ያጋሩ
                    </button>
                  </div>
                </div>
              </article>

              {/* Comments */}
              <section className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                  አስተያየቶች ({comments.length})
                </h2>

                <form onSubmit={handleCommentSubmit} className="flex gap-3 mb-6">
                  <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="አስተያየትዎን ይጻፉ..."
                      rows={3}
                      className="w-full p-3 rounded-lg bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 text-sm outline-none focus:border-indigo-500 resize-none"
                    />
                    <div className="mt-2 flex justify-end">
                      <button
                        type="submit"
                        disabled={isSubmitting || !commentText.trim()}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg inline-flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" /> {isSubmitting ? 'በመላክ ላይ...' : 'ላክ'}
                      </button>
                    </div>
                  </div>
                </form>

                {comments.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">እስካሁን አስተያየት የለም። የመጀመሪያው ይሁኑ!</p>
                ) : (
                  <div className="space-y-4">
                    {comments.map((c) => (
                      <div key={c._id} className="flex gap-3">
                        <div className="w-9 h-9 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                          <User className="w-4 h-4 text-gray-500" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-sm font-semibold text-gray-900 dark:text-white">{c.name}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{timeAgo(c.createdAt)}</span>
                          </div>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{c.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-indigo-600 rounded-xl p-6 text-white space-y-3">
                <h3 className="text-lg font-bold">የእርስዎ ምስክርነት ሌሎችን ይለውጣል</h3>
                <p className="text-sm text-indigo-100">
                  ድምጽዎን ያሰሙ — ታሪክዎ ለሌሎች የተስፋ ምንጭ ሊሆን ይችላል።
                </p>
                <Link
                  to="/testimonies"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors"
                >
                  ታሪኬን ላክ <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {others.length > 0 && (
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 space-y-4">
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white">ሌሎች ምስክርነቶች</h4>
                  <div className="space-y-4">
                    {others.map((t) => (
                      <Link key={t._id} to={`/testimonies/${t._id}`} className="flex gap-3 items-start group">
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center shrink-0 overflow-hidden">
                          {t.author?.profileImageUrl ? (
                            <img src={t.author.profileImageUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <Quote className="w-6 h-6 text-white/70" />
                          )}
                        </div>
                        <div>
                          <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                            {t.tags?.[0] || 'ምስክርነት'}
                          </span>
                          <h5 className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 line-clamp-2">
                            {t.title}
                          </h5>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {new Date(t.createdAt).toLocaleDateString('am-ET', { year: 'numeric', month: 'long' })}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default TestimonyDetailPage

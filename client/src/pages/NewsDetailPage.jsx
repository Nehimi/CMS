import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock, Send, ThumbsUp, User } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { API_BASE_URL } from '../config'

const CATEGORY_LABELS = {
  news: 'ዜና',
  event: 'መርሃ-ግብር',
  announcement: 'ማስታወቂያ',
  editorial: 'አርታኢያ',
}

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1200'

function formatDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

function readTime(content = '') {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / 200))} min`
}

function mapPost(post) {
  const image = post.coverImage && post.coverImage !== 'no-image.jpg' ? post.coverImage : ''
  return {
    slug: post.slug,
    title: post.title,
    content: post.content,
    category: CATEGORY_LABELS[post.category] || post.category,
    date: formatDate(post.publishedAt || post.createdAt),
    author: [post.author?.firstName, post.author?.lastName].filter(Boolean).join(' ') || 'ቤተክርስቲያን',
    readTime: readTime(post.content),
    image,
  }
}

const NewsDetailPage = () => {
  const { id } = useParams()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [article, setArticle] = useState(null)
  const [relatedNews, setRelatedNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadArticle = async () => {
      setLoading(true)
      setNotFound(false)
      try {
        const res = await fetch(`${API_BASE_URL}/api/posts/${id}`)
        const data = await res.json()
        if (!isMounted) return
        if (!data.success) {
          setNotFound(true)
          return
        }
        setArticle(mapPost(data.data))

        const listRes = await fetch(`${API_BASE_URL}/api/posts`)
        const listData = await listRes.json()
        if (isMounted && listData.success) {
          setRelatedNews(
            listData.data.filter(post => post.slug !== id).slice(0, 3).map(mapPost)
          )
        }
      } catch {
        if (isMounted) setNotFound(true)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadArticle()
    return () => { isMounted = false }
  }, [id])

  const comments = [
    { name: "ዮናስ ካሳሁን", date: "ከ 2 ሰዓት በፊት", text: "በጣም ድንቅ ዜና ነው! እግዚአብሔር ይመስገን።" },
    { name: "ሳባ ግርማ", date: "ትናንት", text: "ለዚህ አዲስ ስራ እግዚአብሔር የተመሰገነ ይሁን አሜን።" }
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-24 text-center text-sm text-[var(--text-secondary)]">
          በመጫን ላይ...
        </main>
        <Footer />
      </div>
    )
  }

  if (notFound || !article) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-24 text-center space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">ይህ ዜና አልተገኘም።</p>
          <Link to="/news" className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> ወደ ዜናዎች ተመለስ
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 space-y-12">
        <div>
          <Link to="/news" className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-6">
            <ArrowLeft className="w-3.5 h-3.5" /> ወደ ዜናዎች ተመለስ
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-secondary)] mb-3">
            <span className="text-[var(--accent-primary)]">{article.category}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
            <span>·</span>
            <span>{article.author}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-6">
            {article.title}
          </h1>

          <div className="aspect-video rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] mb-8">
            <img
              src={article.image || FALLBACK_IMAGE}
              alt={article.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = FALLBACK_IMAGE
              }}
            />
          </div>

          <div className="text-base leading-relaxed text-[var(--text-secondary)] whitespace-pre-line">
            {article.content}
          </div>
        </div>

        {/* Comments */}
        <section className="pt-8 border-t border-[var(--border-subtle)] space-y-6">
          <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)]">
            አስተያየቶች ({comments.length})
          </h2>

          <div className="space-y-2">
            <textarea
              placeholder="አስተያየትዎን ይጻፉ..."
              rows={3}
              className="w-full p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)] resize-none"
            />
            <div className="flex justify-end">
              <button className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity inline-flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5" /> ላክ
              </button>
            </div>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {comments.map((comment, idx) => (
              <div key={idx} className="py-4 flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-[var(--text-secondary)]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs mb-1">
                    <span className="font-semibold text-[var(--text-primary)]">{comment.name}</span>
                    <span className="text-[var(--text-secondary)]">{comment.date}</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mb-1.5">{comment.text}</p>
                  <button className="text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3" /> ወደድኩ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        {relatedNews.length > 0 && (
          <section className="pt-8 border-t border-[var(--border-subtle)]">
            <h2 className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-4">
              ተዛማጅ ዜናዎች
            </h2>
            <div className="divide-y divide-[var(--border-subtle)]">
              {relatedNews.map((news) => (
                <Link key={news.slug} to={`/news/${news.slug}`} className="py-3 flex items-center justify-between gap-4 group">
                  <div>
                    <div className="text-sm font-semibold group-hover:text-[var(--accent-primary)] transition-colors">{news.title}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{news.category} · {news.date}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default NewsDetailPage

import React, { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock, Send, ThumbsUp, User, Pencil, Trash2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { API_BASE_URL } from '../config'
import { useAuth } from '../context/AuthContext'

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

function timeAgo(value) {
  if (!value) return ''
  const minutes = Math.floor((Date.now() - new Date(value).getTime()) / 60000)
  if (minutes < 1) return 'አሁን'
  if (minutes < 60) return `${minutes} ደቂቃ በፊት`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} ሰዓት በፊት`
  const days = Math.floor(hours / 24)
  if (days === 1) return 'ትናንት'
  if (days < 7) return `${days} ቀን በፊት`
  return formatDate(value)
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
  const { user, getToken } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [article, setArticle] = useState(null)
  const [relatedNews, setRelatedNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [comments, setComments] = useState([])
  const [commentText, setCommentText] = useState('')
  const [commentName, setCommentName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [commentError, setCommentError] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  const [busyId, setBusyId] = useState(null)

  const loadComments = useCallback(async () => {
    try {
      const token = getToken()
      const res = await fetch(`${API_BASE_URL}/api/posts/${id}/comments`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      const data = await res.json()
      if (data.success) setComments(data.data)
    } catch {
      // Keep whatever comments are already on screen
    }
  }, [id, getToken])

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

    setComments([])
    loadArticle()
    loadComments()
    return () => { isMounted = false }
  }, [id, loadComments])

  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    if (!commentText.trim()) return

    setSubmitting(true)
    setCommentError('')

    try {
      const token = getToken()
      const res = await fetch(`${API_BASE_URL}/api/posts/${id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ text: commentText, name: commentName }),
      })
      const data = await res.json()

      if (res.ok && data.success) {
        setCommentText('')
        setCommentName('')
        await loadComments()
      } else {
        setCommentError(data.message || 'አስተያየቱን መላክ አልተቻለም።')
      }
    } catch {
      setCommentError('ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።')
    } finally {
      setSubmitting(false)
    }
  }

  const handleToggleLike = async (comment) => {
    const token = getToken()
    if (!token) return

    try {
      const res = await fetch(`${API_BASE_URL}/api/posts/${id}/comments/${comment._id}/like`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setComments((prev) => prev.map((c) => (c._id === comment._id ? { ...c, ...data.data } : c)))
      }
    } catch {
      // Ignore transient errors, keep previous state
    }
  }

  const handleStartEdit = (comment) => {
    setEditingId(comment._id)
    setEditText(comment.text)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditText('')
  }

  const handleSaveEdit = async (commentId) => {
    if (!editText.trim()) return
    const token = getToken()
    if (!token) return

    setBusyId(commentId)
    try {
      const res = await fetch(`${API_BASE_URL}/api/posts/${id}/comments/${commentId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: editText }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setComments((prev) => prev.map((c) => (c._id === commentId ? { ...c, ...data.data } : c)))
        setEditingId(null)
        setEditText('')
      }
    } catch {
      // Ignore transient errors
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (commentId) => {
    const token = getToken()
    if (!token) return
    if (!window.confirm('ይህን አስተያየት ማጥፋት ይፈልጋሉ?')) return

    setBusyId(commentId)
    try {
      const res = await fetch(`${API_BASE_URL}/api/posts/${id}/comments/${commentId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setComments((prev) => prev.filter((c) => c._id !== commentId))
      }
    } catch {
      // Ignore transient errors
    } finally {
      setBusyId(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-24 text-center text-[var(--text-secondary)]">
          <span className="inline-block w-6 h-6 rounded-full border-2 border-current border-t-transparent animate-spin opacity-50" />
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

          <form onSubmit={handleCommentSubmit} className="space-y-2">
            {!user && (
              <input
                type="text"
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                placeholder="ስምዎ"
                className="w-full px-3 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            )}
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="አስተያየትዎን ይጻፉ..."
              rows={3}
              className="w-full p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)] resize-none"
            />
            {commentError && <p className="text-xs font-medium text-rose-500">{commentError}</p>}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting || !commentText.trim()}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity inline-flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-3.5 h-3.5" /> {submitting ? 'በመላክ ላይ...' : 'ላክ'}
              </button>
            </div>
          </form>

          {comments.length === 0 ? (
            <p className="py-6 text-sm text-[var(--text-secondary)]">
              እስካሁን አስተያየት የለም። የመጀመሪያው ይሁኑ።
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {comments.map((comment) => {
                const isEditing = editingId === comment._id
                const isBusy = busyId === comment._id
                return (
                  <div key={comment._id} className="py-4 flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-[var(--text-secondary)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs mb-1">
                        <span className="font-semibold text-[var(--text-primary)]">{comment.name}</span>
                        <span className="text-[var(--text-secondary)]">{timeAgo(comment.createdAt)}</span>
                        {comment.canEdit && !isEditing && (
                          <span className="ml-auto flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(comment)}
                              className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1"
                            >
                              <Pencil className="w-3 h-3" /> አስተካክል
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(comment._id)}
                              disabled={isBusy}
                              className="text-[var(--text-secondary)] hover:text-rose-500 inline-flex items-center gap-1 disabled:opacity-50"
                            >
                              <Trash2 className="w-3 h-3" /> ሰርዝ
                            </button>
                          </span>
                        )}
                      </div>

                      {isEditing ? (
                        <div className="space-y-2">
                          <textarea
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            rows={3}
                            className="w-full p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)] resize-none"
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={handleCancelEdit}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            >
                              ተወው
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(comment._id)}
                              disabled={isBusy || !editText.trim()}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {isBusy ? 'በማስቀመጥ ላይ...' : 'አስቀምጥ'}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="text-sm text-[var(--text-secondary)] mb-1.5 whitespace-pre-line">{comment.text}</p>
                          <button
                            type="button"
                            onClick={() => handleToggleLike(comment)}
                            disabled={!user}
                            title={!user ? 'ለመውደድ መግባት ያስፈልጋል' : ''}
                            className={`text-xs inline-flex items-center gap-1 disabled:cursor-not-allowed ${comment.likedByMe ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'}`}
                          >
                            <ThumbsUp className={`w-3 h-3 ${comment.likedByMe ? 'fill-current' : ''}`} />
                            ወደድኩ{comment.likeCount > 0 ? ` (${comment.likeCount})` : ''}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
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

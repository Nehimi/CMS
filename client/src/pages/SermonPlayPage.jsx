import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Play, Share2, Download, Heart, ChevronLeft, Calendar, Clock, FileText, ArrowRight, Eye, Check } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import { useSubscriptions } from '../context/SubscriptionContext'
import { API_BASE_URL } from '../config'

function formatDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

function formatViews(value) {
  const n = Number(value) || 0
  if (n < 1000) return String(n)
  return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`
}

function timeAgo(dateStr) {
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

// Extract the YouTube video id from any common link shape.
function youtubeId(url) {
  if (!url) return ''
  try {
    const parsed = new URL(String(url).trim())
    const host = parsed.hostname.replace(/^www\./, '')
    if (host === 'youtu.be') return parsed.pathname.split('/').filter(Boolean)[0] || ''
    if (host.endsWith('youtube.com')) {
      if (parsed.pathname === '/watch') return parsed.searchParams.get('v') || ''
      if (parsed.pathname.startsWith('/embed/')) return parsed.pathname.split('/')[2] || ''
      if (parsed.pathname.startsWith('/shorts/')) return parsed.pathname.split('/')[2] || ''
    }
  } catch {
    return ''
  }
  return ''
}

// Turn normal share links (watch/shorts/youtu.be) into an embeddable URL.
function toEmbedUrl(url) {
  if (!url) return ''
  const value = String(url).trim()
  const id = youtubeId(value)
  if (id) return `https://www.youtube.com/embed/${id}`
  try {
    const parsed = new URL(value)
    const host = parsed.hostname.replace(/^www\./, '')
    if (host.endsWith('vimeo.com')) {
      const vid = parsed.pathname.split('/').filter(Boolean)[0]
      if (/^\d+$/.test(vid)) return `https://player.vimeo.com/video/${vid}`
    }
  } catch {
    return value
  }
  return value
}

// YouTube thumbnail as a fallback when an item has no image of its own.
function youtubeThumb(url) {
  const id = youtubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : ''
}

function mapSermon(sermon) {
  return {
    id: sermon._id,
    title: sermon.title,
    preacher: sermon.preacher,
    date: formatDate(sermon.date),
    category: sermon.category,
    image: sermon.image || youtubeThumb(sermon.videoUrl),
    duration: sermon.duration,
    videoUrl: sermon.videoUrl,
    views: formatViews(sermon.views),
    desc: sermon.description,
    notes: sermon.notes || [],
  }
}

const SermonPlayPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, getToken, isSignedIn } = useAuth()
  const { isSubscribed, toggle } = useSubscriptions()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [liked, setLiked] = useState(false)
  const [sermon, setSermon] = useState(null)
  const [relatedSermons, setRelatedSermons] = useState([])
  const [comments, setComments] = useState([])
  const [commentText, setCommentText] = useState('')
  const [commentSubmitting, setCommentSubmitting] = useState(false)
  const [commentError, setCommentError] = useState('')
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [subscribeSubmitting, setSubscribeSubmitting] = useState(false)
  const [subscribeError, setSubscribeError] = useState('')
  const [copied, setCopied] = useState(false)
  const [channelUrl, setChannelUrl] = useState('')

  const handleSubscribe = async () => {
    if (!isSignedIn) {
      navigate('/auth')
      return
    }
    const channelName = sermon?.preacher
    if (!channelName) return

    setSubscribeSubmitting(true)
    setSubscribeError('')
    const result = await toggle(channelName)
    setSubscribeSubmitting(false)
    if (!result.ok && result.error) setSubscribeError(result.error)
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  // Comments work for guests too — a token is only sent when signed in.
  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    const text = commentText.trim()
    if (!text || commentSubmitting) return

    setCommentSubmitting(true)
    setCommentError('')
    try {
      let token = null
      try {
        token = await getToken()
      } catch {
        // Proceed as guest if no token
      }

      const res = await fetch(`${API_BASE_URL}/api/sermons/${id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ text, name: user?.firstName }),
      })
      const data = await res.json()
      if (data.success) {
        setComments((prev) => [data.data, ...prev])
        setCommentText('')
      } else {
        setCommentError(data.message || 'አስተያየቱን መላክ አልተቻለም።')
      }
    } catch {
      setCommentError('ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።')
    } finally {
      setCommentSubmitting(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    const loadSermon = async () => {
      setLoading(true)
      setNotFound(false)
      setIsPlaying(false)
      setSubscribeError('')
      setCopied(false)
      setChannelUrl('')
      setComments([])
      setCommentText('')
      setCommentError('')
      try {
        const res = await fetch(`${API_BASE_URL}/api/sermons/${id}`)
        const data = await res.json()
        if (!isMounted) return
        if (!data.success) {
          setNotFound(true)
          return
        }
        setSermon(mapSermon(data.data))

        // Resolve the preacher's YouTube channel so the subscribe button can
        // open YouTube directly (falls back to the local toggle if unavailable).
        try {
          const channelRes = await fetch(`${API_BASE_URL}/api/sermons/${id}/channel`)
          const channelData = await channelRes.json()
          if (isMounted && channelData.success) {
            setChannelUrl(channelData.data.channelUrl || '')
          }
        } catch {
          // ignore — subscribe button falls back to a local toggle
        }

        const commentsRes = await fetch(`${API_BASE_URL}/api/sermons/${id}/comments`)
        const commentsData = await commentsRes.json()
        if (isMounted && commentsData.success) setComments(commentsData.data)

        const listRes = await fetch(`${API_BASE_URL}/api/sermons`)
        const listData = await listRes.json()
        if (isMounted && listData.success) {
          const others = listData.data.filter((item) => item._id !== id)
          // Show videos from the same category first (like YouTube), then fill the rest.
          const sameCategory = others.filter(
            (item) => item.category && item.category === data.data.category
          )
          const rest = others.filter((item) => !sameCategory.includes(item))
          setRelatedSermons([...sameCategory, ...rest].slice(0, 6).map(mapSermon))
        }
      } catch {
        if (isMounted) setNotFound(true)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadSermon()
    window.scrollTo(0, 0)
    return () => { isMounted = false }
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="flex-1 pt-24 pb-16 text-center text-[var(--text-secondary)]">
          <span className="inline-block w-6 h-6 rounded-full border-2 border-current border-t-transparent animate-spin opacity-50" />
        </main>
        <Footer />
      </div>
    )
  }

  if (notFound || !sermon) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="flex-1 pt-24 pb-16 text-center space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">ይህ ቪዲዮ አልተገኘም።</p>
          <Link to="/sermons" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:underline">
            <ChevronLeft className="w-4 h-4" /> ወደ ቪዲዮዎች ተመለስ
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const embedUrl = toEmbedUrl(sermon.videoUrl)
  // `sub_confirmation=1` makes YouTube show its native subscribe prompt.
  const subscribeUrl = channelUrl
    ? `${channelUrl}${channelUrl.includes('?') ? '&' : '?'}sub_confirmation=1`
    : ''
  const initial = (sermon.preacher || '?').trim().charAt(0).toUpperCase()

  const pillClass = 'inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:opacity-90 transition-opacity cursor-pointer'

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1 pt-6 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <button
            onClick={() => navigate('/sermons')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-4 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> ወደ ቪዲዮዎች ተመለስ
          </button>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main column */}
            <div className="lg:flex-1 lg:min-w-0">
              {/* Player */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                {sermon.videoUrl ? (
                  isPlaying ? (
                    <iframe
                      className="w-full h-full"
                      src={`${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                      title={sermon.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      aria-label="ቪዲዮ አጫውት"
                      className="group relative w-full h-full cursor-pointer"
                    >
                      {sermon.image && (
                        <img src={sermon.image} alt={sermon.title} className="w-full h-full object-cover" />
                      )}
                      <span className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <span className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
                          <Play className="w-7 h-7 text-gray-900 fill-current ml-1" />
                        </span>
                      </span>
                    </button>
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-gray-400">
                    ቪዲዮ አልተገኘም።
                  </div>
                )}
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl font-bold leading-snug mt-4">{sermon.title}</h1>

              {/* Channel + actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Link
                    to={`/channel/${encodeURIComponent(sermon.preacher)}`}
                    className="group flex items-center gap-3 min-w-0"
                  >
                    {sermon.image ? (
                      <img
                        src={sermon.image}
                        alt={sermon.preacher}
                        className="w-10 h-10 rounded-full object-cover shrink-0 border border-[var(--border-subtle)]"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full shrink-0 bg-gradient-to-br from-indigo-500 to-violet-700 flex items-center justify-center text-white text-sm font-semibold">
                        {initial}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate group-hover:text-[var(--accent-primary)] transition-colors">
                        {sermon.preacher}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] truncate">{sermon.category || 'ቻናል'}</p>
                    </div>
                  </Link>

                  <button
                    onClick={handleSubscribe}
                    disabled={subscribeSubmitting}
                    className={`ml-1 shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                      isSubscribed(sermon.preacher)
                        ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                        : 'bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90'
                    }`}
                  >
                    {isSubscribed(sermon.preacher) ? (
                      <>
                        <Check className="w-4 h-4" /> ተከታትያለሁ
                      </>
                    ) : (
                      'ተከታተል'
                    )}
                  </button>

                  {subscribeUrl && (
                    <a
                      href={subscribeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="በYouTube ይተከታተሉ"
                      className="shrink-0 p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors"
                    >
                      <Play className="w-4 h-4 fill-current" />
                    </a>
                  )}
                </div>

                {subscribeError && (
                  <p className="w-full text-xs text-red-500">{subscribeError}</p>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setLiked(!liked)}
                    title="ወደድኩት"
                    aria-label="ወደድኩት"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      liked
                        ? 'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:opacity-90'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                    {liked ? 'ወደድኩት' : 'ውደድ'}
                  </button>
                  <button
                    onClick={handleShare}
                    title="አጋራ"
                    aria-label="አጋራ"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      copied
                        ? 'bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:opacity-90'
                    }`}
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                    {copied ? 'ተቀድቷል' : 'አጋራ'}
                  </button>
                  <button className={`${pillClass} bg-[var(--accent-primary)] text-white`}>
                    <Download className="w-4 h-4" /> አውርድ
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="mt-4 rounded-xl bg-[var(--bg-secondary)] p-3.5 text-sm">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold">
                  <span className="inline-flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {sermon.views} እይታዎች</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-normal text-[var(--text-secondary)]">
                    <Calendar className="w-3.5 h-3.5" /> {sermon.date}
                  </span>
                  {sermon.duration && (
                    <>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 font-normal text-[var(--text-secondary)]">
                        <Clock className="w-3.5 h-3.5" /> {sermon.duration}
                      </span>
                    </>
                  )}
                </div>

                {sermon.desc && (
                  <p className="mt-2 whitespace-pre-line leading-relaxed text-[var(--text-secondary)]">
                    {sermon.desc}
                  </p>
                )}

                {sermon.notes.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-[var(--border-subtle)]">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)] mb-2">
                      <FileText className="w-3.5 h-3.5" /> ዋና ነጥቦች
                    </p>
                    <ul className="space-y-1.5 text-[var(--text-secondary)]">
                      {sermon.notes.map((note, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-semibold">{i + 1}.</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Comments */}
              <div className="mt-8">
                <h3 className="text-base font-semibold">አስተያየቶች ({comments.length})</h3>

                <form onSubmit={handleCommentSubmit} className="mt-4 flex gap-3">
                  <div className="w-10 h-10 rounded-full shrink-0 bg-[var(--bg-secondary)] flex items-center justify-center text-sm font-semibold">
                    {(user?.firstName || '?').trim().charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      rows={1}
                      placeholder="አስተያየት ይጻፉ..."
                      className="w-full bg-transparent border-0 border-b border-[var(--border-subtle)] focus:border-[var(--text-primary)] pb-1.5 text-sm outline-none resize-none placeholder:text-[var(--text-secondary)]"
                    />
                    {commentError && <p className="mt-2 text-xs text-red-500">{commentError}</p>}
                    <div className="mt-3 flex justify-end">
                      <button
                        type="submit"
                        disabled={commentSubmitting || !commentText.trim()}
                        className="px-4 py-2 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {commentSubmitting ? 'በመላክ ላይ...' : 'አስተያየት ይላኩ'}
                      </button>
                    </div>
                  </div>
                </form>

                {comments.length === 0 ? (
                  <p className="mt-8 text-sm text-[var(--text-secondary)]">
                    እስካሁን አስተያየት የለም። የመጀመሪያው ይሁኑ።
                  </p>
                ) : (
                  <div className="mt-6 space-y-5">
                    {comments.map((comment) => (
                      <div key={comment._id} className="flex gap-3">
                        <div className="w-10 h-10 rounded-full shrink-0 bg-[var(--bg-secondary)] flex items-center justify-center text-sm font-semibold">
                          {(comment.name || '?').trim().charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-sm font-semibold">{comment.name}</span>
                            <span className="text-xs text-[var(--text-secondary)]">{timeAgo(comment.createdAt)}</span>
                          </div>
                          <p className="text-sm text-[var(--text-secondary)] whitespace-pre-line break-words">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:w-[402px] shrink-0 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">ተዛማጅ ቪዲዮዎች</h3>
                <Link to="/sermons" className="text-xs font-medium text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1">
                  ሁሉንም <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {relatedSermons.length === 0 ? (
                <p className="text-sm text-[var(--text-secondary)]">ሌላ ቪዲዮ የለም።</p>
              ) : (
                <div className="space-y-3">
                  {relatedSermons.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => navigate(`/sermons/play/${rel.id}`)}
                      className="group flex gap-3 cursor-pointer"
                    >
                      <div className="relative w-40 aspect-video rounded-lg overflow-hidden shrink-0 bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                        {rel.image ? (
                          <img src={rel.image} alt={rel.title} className="w-full h-full object-cover" />
                        ) : null}
                        <span className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                          <span className="w-8 h-8 rounded-full bg-white/95 flex items-center justify-center">
                            <Play className="w-3.5 h-3.5 text-gray-900 fill-current ml-0.5" />
                          </span>
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold leading-snug line-clamp-2 group-hover:text-[var(--accent-primary)] transition-colors">
                          {rel.title}
                        </h4>
                        <p className="text-xs text-[var(--text-secondary)] mt-1 truncate">{rel.preacher}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="rounded-xl bg-[var(--accent-primary)] p-5 text-white space-y-3">
                <h4 className="text-base font-bold">አገልግሎቱን በስጦታዎ ይደግፉ</h4>
                <p className="text-sm text-white/85">የወንጌልን ስራ ለማስፋፋት የበኩልዎን አስተዋጽኦ ያድርጉ።</p>
                <button
                  onClick={() => navigate('/offerings')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[var(--accent-primary)] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  ይሳተፉ <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default SermonPlayPage

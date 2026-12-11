import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Play, ChevronLeft, ExternalLink, Check } from 'lucide-react'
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

// YouTube thumbnail as a fallback when an item has no image of its own.
function youtubeThumb(url) {
  const id = youtubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : ''
}

const ChannelPage = () => {
  const { name } = useParams()
  const navigate = useNavigate()
  const { isSignedIn } = useAuth()
  const { isSubscribed, toggle } = useSubscriptions()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [tab, setTab] = useState('videos')
  const [channelUrl, setChannelUrl] = useState('')
  const [subscriberCount, setSubscriberCount] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [subscribeError, setSubscribeError] = useState('')

  const subscribed = isSubscribed(name)

  const handleSubscribe = async () => {
    if (!isSignedIn) {
      navigate('/auth')
      return
    }

    setSubmitting(true)
    setSubscribeError('')
    const result = await toggle(name)
    setSubmitting(false)

    if (result.ok) {
      setSubscriberCount(result.count)
    } else if (result.error) {
      setSubscribeError(result.error)
    }
  }

  useEffect(() => {
    let isMounted = true

    const loadChannel = async () => {
      setLoading(true)
      setNotFound(false)
      setTab('videos')
      setChannelUrl('')
      setSubscriberCount(null)
      try {
        const res = await fetch(`${API_BASE_URL}/api/sermons?preacher=${encodeURIComponent(name)}`)
        const data = await res.json()
        if (!isMounted) return
        if (!data.success || data.data.length === 0) {
          setNotFound(true)
          return
        }

        setVideos(
          data.data.map((item) => ({
            id: item._id,
            title: item.title,
            preacher: item.preacher,
            date: formatDate(item.date),
            category: item.category,
            duration: item.duration,
            image: item.image || youtubeThumb(item.videoUrl),
            views: Number(item.views) || 0,
            videoUrl: item.videoUrl,
          }))
        )

        // Resolve the preacher's real YouTube channel from their latest video.
        try {
          const channelRes = await fetch(`${API_BASE_URL}/api/sermons/${data.data[0]._id}/channel`)
          const channelData = await channelRes.json()
          if (isMounted && channelData.success) {
            setChannelUrl(channelData.data.channelUrl || '')
          }
        } catch {
          // ignore — page still works without an external channel link
        }

        // In-app subscriber count.
        try {
          const countRes = await fetch(`${API_BASE_URL}/api/subscriptions/count/${encodeURIComponent(name)}`)
          const countData = await countRes.json()
          if (isMounted && countData.success) {
            setSubscriberCount(countData.data.count)
          }
        } catch {
          // ignore — count is non-critical
        }
      } catch {
        if (isMounted) setNotFound(true)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadChannel()
    window.scrollTo(0, 0)
    return () => { isMounted = false }
  }, [name])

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

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
        <main className="flex-1 pt-24 pb-16 text-center space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">ይህ ቻናል አልተገኘም።</p>
          <Link to="/sermons" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:underline">
            <ChevronLeft className="w-4 h-4" /> ወደ ቪዲዮዎች ተመለስ
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const totalViews = videos.reduce((sum, video) => sum + video.views, 0)
  const categories = Array.from(new Set(videos.map((video) => video.category).filter(Boolean)))
  const avatar = videos[0]?.image || ''
  const initial = (name || '?').trim().charAt(0)

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        {/* Banner — plain theme background, no color */}
        <div className="h-32 sm:h-44 w-full bg-[var(--bg-secondary)]" />

        <div className="max-w-5xl mx-auto px-6">
          {/* Channel header */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-5 sm:gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0 -mt-12 sm:-mt-14 border-4 border-[var(--bg-primary)] bg-[var(--bg-secondary)] flex items-center justify-center">
              {avatar ? (
                <img src={avatar} alt={name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-bold">{initial}</span>
              )}
            </div>

            <div className="flex-1 min-w-0 pb-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight truncate">{name}</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                {videos.length} ቪዲዮዎች · {formatViews(totalViews)} እይታዎች
                {subscriberCount !== null && ` · ${formatViews(subscriberCount)} ተከታታዮች`}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-2 mb-1">
              <button
                onClick={handleSubscribe}
                disabled={submitting}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                  subscribed
                    ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--text-secondary)]'
                    : 'bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90'
                }`}
              >
                {subscribed ? (
                  <>
                    <Check className="w-4 h-4" /> ተከታትያለሁ
                  </>
                ) : (
                  'ይተከታተሉ'
                )}
              </button>

              {channelUrl && (
                <a
                  href={channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="በYouTube ይክፈቱ"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-sm font-semibold hover:border-[var(--accent-primary)] transition-colors"
                >
                  <Play className="w-4 h-4 fill-current" /> YouTube
                </a>
              )}
            </div>
          </div>

          {subscribeError && (
            <p className="mt-3 text-xs text-red-500">{subscribeError}</p>
          )}

          {/* Tabs */}
          <div className="mt-6 flex gap-6 border-b border-[var(--border-subtle)]">
            {[{ id: 'videos', label: 'ቪዲዮዎች' }, { id: 'about', label: 'ስለ ቻናሉ' }].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`pb-3 -mb-px text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'border-[var(--text-primary)] text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === 'videos' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 py-8">
              {videos.map((video) => (
                <article
                  key={video.id}
                  onClick={() => navigate(`/sermons/play/${video.id}`)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    {video.image ? (
                      <img src={video.image} alt={video.title} className="w-full h-full object-cover" />
                    ) : null}
                    <span className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 text-gray-900 fill-current ml-0.5" />
                      </span>
                    </span>
                    {video.duration && (
                      <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-white text-[11px] font-medium">
                        {video.duration}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-sm font-bold leading-snug line-clamp-2 group-hover:text-[var(--accent-primary)] transition-colors">
                    {video.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {[video.category, video.date].filter(Boolean).join(' · ')}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-8 space-y-6 max-w-2xl">
              <div>
                <h3 className="text-sm font-bold mb-1">ስለ ቻናሉ</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  በ{name} የሚቀርቡ ቪዲዮዎች።
                </p>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                <div>
                  <dt className="text-xs text-[var(--text-secondary)] mb-0.5">ቪዲዮዎች</dt>
                  <dd className="text-lg font-bold">{videos.length}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-secondary)] mb-0.5">አጠቃላይ እይታዎች</dt>
                  <dd className="text-lg font-bold">{formatViews(totalViews)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--text-secondary)] mb-0.5">የመጀመሪያ ቪዲዮ</dt>
                  <dd className="text-lg font-bold">{videos[videos.length - 1]?.date || '-'}</dd>
                </div>
              </dl>

              {categories.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold mb-2">ምድቦች</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <span
                        key={category}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {channelUrl && (
                <a
                  href={channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  የYouTube ቻናል ይክፈቱ <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          )}

          <div className="pb-14">
            <button
              onClick={() => navigate('/sermons')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> ሁሉንም ቪዲዮዎች ይመልከቱ
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ChannelPage

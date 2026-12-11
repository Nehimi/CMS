import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Play, Clock, Users, ArrowRight, Bell } from 'lucide-react'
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

function youtubeThumb(url) {
  const id = youtubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : ''
}

const SubscriptionsPage = () => {
  const navigate = useNavigate()
  const { isSignedIn, getToken } = useAuth()
  const { channels, isLoaded } = useSubscriptions()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadFeed = async () => {
      if (!isSignedIn) {
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const token = await getToken()
        const res = await fetch(`${API_BASE_URL}/api/subscriptions/feed`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        })
        const data = await res.json()
        if (isMounted && data.success) {
          setVideos(
            data.data.map((item) => ({
              id: item._id,
              title: item.title,
              preacher: item.preacher,
              date: formatDate(item.date),
              category: item.category,
              duration: item.duration,
              image: item.image || youtubeThumb(item.videoUrl),
              desc: item.description,
            }))
          )
        }
      } catch {
        // Leave empty; the empty state below covers it
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadFeed()
    return () => { isMounted = false }
  }, [isSignedIn, getToken, channels])

  const signedOut = isLoaded && !isSignedIn

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-10 pb-8">
          <h1 className="text-xl font-extrabold tracking-tight inline-flex items-center gap-2 mb-6">
            <Bell className="w-5 h-5" /> የተከታተልኳቸው
          </h1>

          {signedOut ? (
            <div className="py-10 text-center space-y-4">
              <p className="text-sm text-[var(--text-secondary)]">
                የተከታተሏቸውን ቻናሎች ቪዲዮዎች ለማየት እባክዎ ይግቡ።
              </p>
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 transition-opacity"
              >
                ይግቡ
              </Link>
            </div>
          ) : (
            <>
              {/* Followed channels — like YouTube's subscription shelf */}
              {channels.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-sm font-bold mb-3 inline-flex items-center gap-2">
                    <Users className="w-4 h-4" /> ቻናሎች
                  </h2>
                  <div className="no-scrollbar flex gap-4 overflow-x-auto pb-1">
                    {channels.map((channel) => (
                      <button
                        key={channel}
                        onClick={() => navigate(`/channel/${encodeURIComponent(channel)}`)}
                        className="shrink-0 w-24 text-center group cursor-pointer"
                      >
                        <div className="w-16 h-16 mx-auto rounded-full overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center">
                          <span className="text-lg font-bold">{channel.charAt(0)}</span>
                        </div>
                        <p className="mt-2 text-xs font-semibold truncate group-hover:text-[var(--accent-primary)] transition-colors">
                          {channel}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {loading ? (
                <div className="py-6 text-[var(--text-secondary)]">
                  <span className="inline-block w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin opacity-50" />
                </div>
              ) : channels.length === 0 ? (
                <div className="py-10 text-center space-y-4">
                  <p className="text-sm text-[var(--text-secondary)]">
                    እስካሁን ምንም ቻናል አልተከታተሉም።
                  </p>
                  <Link
                    to="/sermons"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    ቪዲዮዎችን ያስሱ <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : videos.length === 0 ? (
                <p className="py-6 text-sm text-[var(--text-secondary)]">
                  ከሚከታተሏቸው ቻናሎች አዲስ ቪዲዮ የለም።
                </p>
              ) : (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {videos.map((video) => (
                    <article
                      key={video.id}
                      onClick={() => navigate(`/sermons/play/${video.id}`)}
                      className="group py-6 first:pt-0 last:pb-0 cursor-pointer"
                    >
                      <div className="flex flex-col sm:flex-row gap-5">
                        <div className="relative w-full sm:w-56 aspect-video rounded-lg overflow-hidden shrink-0 bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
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

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-1.5">
                            <span className="text-[var(--accent-primary)]">{video.category}</span>
                            <span>·</span>
                            <span>{video.date}</span>
                            {video.duration && (
                              <>
                                <span>·</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> {video.duration}
                                </span>
                              </>
                            )}
                          </div>

                          <h3 className="text-lg md:text-xl font-bold mb-1.5 group-hover:text-[var(--accent-primary)] transition-colors">
                            {video.title}
                          </h3>

                          <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-3 line-clamp-2">
                            {video.desc}
                          </p>

                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                              <Play className="w-3.5 h-3.5" /> ተመልከት
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </span>
                            {video.preacher && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  navigate(`/channel/${encodeURIComponent(video.preacher)}`)
                                }}
                                className="px-2 py-0.5 rounded text-[11px] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                              >
                                {video.preacher}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default SubscriptionsPage

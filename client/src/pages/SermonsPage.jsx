import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowRight, Play, Clock, Users, Search, Bell } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { API_BASE_URL } from '../config'

const ALL_CATEGORY = 'ሁሉም'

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

// YouTube thumbnail as a fallback when an item has no image of its own.
function youtubeThumb(url) {
  const id = youtubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : ''
}

const SermonsPage = () => {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY)
  const [searchQuery, setSearchQuery] = useState('')
  const [videos, setVideos] = useState([])
  const [channels, setChannels] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadVideos = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/sermons`)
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

        // Channel shelf — one entry per preacher, like YouTube's channel row.
        const channelsRes = await fetch(`${API_BASE_URL}/api/sermons/channels`)
        const channelsData = await channelsRes.json()
        if (isMounted && channelsData.success) {
          setChannels(
            channelsData.data.map((item) => ({
              name: item.name,
              videos: item.videos,
              image: item.image || youtubeThumb(item.videoUrl),
            }))
          )
        }
      } catch {
        // Leave the list empty; the empty state below covers it
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadVideos()
    return () => { isMounted = false }
  }, [])

  // Categories are derived from the data, so adding a new category in the
  // dashboard immediately shows up here as a new chip — exactly like YouTube.
  const categories = [ALL_CATEGORY, ...Array.from(new Set(videos.map((item) => item.category).filter(Boolean)))]

  // Search matches the title, channel, description and category.
  const search = searchQuery.trim().toLowerCase()
  const filteredVideos = videos.filter((item) => {
    const matchesCategory = activeCategory === ALL_CATEGORY || item.category === activeCategory
    if (!matchesCategory) return false
    if (!search) return true
    return [item.title, item.preacher, item.desc, item.category]
      .some((field) => String(field || '').toLowerCase().includes(search))
  })

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-10 pb-8">
          {/* Category chips + search — like YouTube's filter bar */}
          <div className="flex items-center gap-3 pb-3 mb-6 border-b border-[var(--border-subtle)]">
            <div className="no-scrollbar flex gap-2 overflow-x-auto flex-1 min-w-0">
              {categories.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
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

            <div className="relative shrink-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ቪዲዮ ፈልግ..."
                aria-label="ቪዲዮ ፈልግ"
                className="w-36 sm:w-56 pl-8 pr-3 py-1.5 rounded-full text-xs bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
              />
            </div>

            <Link
              to="/subscriptions"
              title="የተከታተልኳቸው"
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">የተከታተልኳቸው</span>
            </Link>
          </div>

          {/* Channels — clickable avatars, like YouTube's channel shelf */}
          {!search && channels.length > 0 && (
            <div className="mb-8">
              <h2 className="text-sm font-bold mb-3 inline-flex items-center gap-2">
                <Users className="w-4 h-4" /> ቻናሎች
              </h2>
              <div className="no-scrollbar flex gap-4 overflow-x-auto -mx-6 px-6 pb-1">
                {channels.map((channel) => (
                  <button
                    key={channel.name}
                    onClick={() => navigate(`/channel/${encodeURIComponent(channel.name)}`)}
                    className="shrink-0 w-28 text-center group cursor-pointer"
                  >
                    <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center">
                      {channel.image ? (
                        <img src={channel.image} alt={channel.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xl font-bold">{channel.name.charAt(0)}</span>
                      )}
                    </div>
                    <p className="mt-2 text-xs font-semibold truncate group-hover:text-[var(--accent-primary)] transition-colors">
                      {channel.name}
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)]">{channel.videos} ቪዲዮዎች</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading ? (
            <div className="py-6 text-[var(--text-secondary)]">
              <span className="inline-block w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin opacity-50" />
            </div>
          ) : filteredVideos.length === 0 ? (
            <p className="py-6 text-sm text-[var(--text-secondary)]">
              {search
                ? 'ለፍለጋው የሚዛመድ ቪዲዮ አልተገኘም።'
                : 'በዚህ ምድብ እስካሁን የተለቀቀ ቪዲዮ የለም።'}
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {filteredVideos.map((video) => (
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
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-secondary)] mb-1.5">
                        <span className="text-[var(--accent-primary)]">{video.category}</span>
                        <span>·</span>
                        <span>{video.date}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {video.duration}</span>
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
                            className="px-2 py-0.5 rounded text-[11px] font-mono-code bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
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
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default SermonsPage

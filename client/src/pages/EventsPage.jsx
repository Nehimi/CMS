import React, { useState, useEffect } from 'react'
import { MapPin, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { API_BASE_URL } from '../config'

function formatDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}

const EventsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const loadEvents = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/events`)
        const data = await res.json()
        if (isMounted && data.success) setEvents(data.data)
      } catch {
        // Leave the list empty; the empty state below covers it
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadEvents()
    return () => { isMounted = false }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="flex-1">
        <section className="max-w-4xl mx-auto px-6 pt-14 pb-10 border-b border-[var(--border-subtle)]">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent-primary)] mb-3">
            መርሃ-ግብሮች
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
            መጪ ኩነቶች
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-xl">
            በእያንዳንዱ መርሃ-ግብር ውስጥ የእግዚአብሔርን ክብር እና ፍቅር የምንለማመድበት ልዩ አጋጣሚዎች።
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-12">
          {loading ? (
            <div className="py-6 text-[var(--text-secondary)]">
              <span className="inline-block w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin opacity-50" />
            </div>
          ) : events.length === 0 ? (
            <p className="py-6 text-sm text-[var(--text-secondary)]">
              እስካሁን የተለቀቀ መርሃ-ግብር የለም።
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {events.map((event) => (
                <div key={event._id} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-secondary)]">
                      {event.category && (
                        <>
                          <span className="text-[var(--accent-primary)]">{event.category}</span>
                          <span>·</span>
                        </>
                      )}
                      <span>{event.dateLabel || formatDate(event.date)}</span>
                      {event.price && (
                        <>
                          <span>·</span>
                          <span>{event.price}</span>
                        </>
                      )}
                    </div>
                    <h2 className="text-lg md:text-xl font-bold">{event.title}</h2>
                    <p className="text-sm text-[var(--text-secondary)] max-w-xl">{event.description}</p>
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--text-secondary)]">
                      {event.time && (
                        <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {event.time}</span>
                      )}
                      {event.location && (
                        <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {event.location}</span>
                      )}
                    </div>
                  </div>

                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors shrink-0 self-start sm:self-center"
                  >
                    ቦታ ይያዙ <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default EventsPage

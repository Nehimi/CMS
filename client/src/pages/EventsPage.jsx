import React, { useState } from 'react'
import { MapPin, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const EventsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const events = [
    {
      id: 1,
      title: "የታላቁ ፍቅር ኮንፈረንስ 2016",
      category: "ኮንፈረንስ",
      date: "15 መጋቢት",
      time: "2:00 PM - 5:00 PM",
      location: "ዋናው አዳራሽ",
      price: "ነፃ",
      description: "በዚህ ታላቅ ጉባኤ ላይ ድንቅ የአምልኮ እና የቃል ጊዜ ይኖረናል።"
    },
    {
      id: 2,
      title: "የወጣቶች አምልኮ እና ምስጋና",
      category: "አምልኮ",
      date: "22 መጋቢት",
      time: "4:00 PM - 7:00 PM",
      location: "የወጣቶች ማዕከል",
      price: "ነፃ",
      description: "ወጣቶች በዝማሬ እና በጸሎት ጌታን የሚያመልኩበት ልዩ ምሽት።"
    },
    {
      id: 3,
      title: "የመሪዎች ስልጠና - ምዕራፍ 2",
      category: "ስልጠና",
      date: "29 መጋቢት",
      time: "9:00 AM - 12:00 PM",
      location: "የሴሚናር ክፍል",
      price: "ምዝገባ ያስፈልጋል",
      description: "ለአገልጋዮች እና ለመሪዎች የተዘጋጀ ልዩ የአቅም ግንባታ ስልጠና።"
    }
  ]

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
          <div className="divide-y divide-[var(--border-subtle)]">
            {events.map((event) => (
              <div key={event.id} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono-code text-[var(--text-secondary)]">
                    <span className="text-[var(--accent-primary)]">{event.category}</span>
                    <span>·</span>
                    <span>{event.date}</span>
                    <span>·</span>
                    <span>{event.price}</span>
                  </div>
                  <h2 className="text-lg md:text-xl font-bold">{event.title}</h2>
                  <p className="text-sm text-[var(--text-secondary)] max-w-xl">{event.description}</p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {event.time}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {event.location}</span>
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
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default EventsPage

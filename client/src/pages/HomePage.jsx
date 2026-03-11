import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  Users,
  Heart,
  ArrowRight,
  PlayCircle
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white dark:bg-[#080808] text-gray-900 dark:text-white transition-colors duration-500 overflow-x-hidden">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* ── Immersive English Hero Section ── */}
      <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=2000"
            alt="Church Worship"
            className="w-full h-full object-cover brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-xs font-black text-white uppercase tracking-widest">
                Welcome to Our Family
              </span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-[120px] font-black text-white leading-[0.85] tracking-tighter uppercase italic drop-shadow-2xl">
              Redeemed <br />
              <span className="text-indigo-400">By the Cross.</span>
            </h1>

            <p className="text-xl md:text-3xl text-gray-300 font-medium italic leading-relaxed max-w-2xl">
              A community of faith, hope, and love. Join us as we grow together in Christ and serve our generation with passion.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-8">
              <Link to="/services">
                <button className="group px-10 py-5 bg-white text-black font-black italic uppercase text-sm md:text-base rounded-full hover:bg-indigo-600 hover:text-white transition-all shadow-2xl flex items-center gap-4">
                  Join Our Services <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
              <button className="px-10 py-5 bg-white/10 text-white font-black italic uppercase text-sm md:text-base rounded-full hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all flex items-center gap-4">
                Watch Live <PlayCircle className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Action Cards ── */}
      <section className="relative z-20 -mt-20 px-6 max-w-7xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-indigo-600 rounded-[40px] p-10 text-white shadow-2xl hover:-translate-y-2 transition-transform duration-500 cursor-pointer group">
            <Calendar className="w-12 h-12 mb-6 opacity-80 group-hover:scale-110 transition-transform" />
            <h3 className="text-3xl font-black italic uppercase mb-4">Upcoming Events</h3>
            <p className="text-indigo-100 font-medium mb-8 leading-relaxed">
              Stay connected with our latest gatherings, prayer nights, and youth programs.
            </p>
            <Link to="/events" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-indigo-200">
              View Schedule <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-zinc-900 rounded-[40px] p-10 text-white shadow-2xl hover:-translate-y-2 transition-transform duration-500 cursor-pointer group border border-white/10">
            <BookOpen className="w-12 h-12 mb-6 text-indigo-400 group-hover:scale-110 transition-transform" />
            <h3 className="text-3xl font-black italic uppercase mb-4">Latest News</h3>
            <p className="text-gray-400 font-medium mb-8 leading-relaxed">
              Read testimonies, church announcements, and spiritual articles from our leaders.
            </p>
            <Link to="/news" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-indigo-400 hover:text-indigo-300">
              Read Updates <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-gray-50 dark:bg-zinc-900/50 rounded-[40px] p-10 text-gray-900 dark:text-white shadow-xl hover:-translate-y-2 transition-transform duration-500 cursor-pointer group border border-gray-200 dark:border-white/5">
            <Heart className="w-12 h-12 mb-6 text-red-500 group-hover:scale-110 transition-transform" />
            <h3 className="text-3xl font-black italic uppercase mb-4">Give Online</h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium mb-8 leading-relaxed">
              Partner with us financially to expand the kingdom of God and support our ministries.
            </p>
            <Link to="/offerings" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-red-500 hover:text-red-400">
              Donate Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Church Info / Service Times ── */}
      <section className="py-24 px-6 bg-gray-50 dark:bg-black/50 border-y border-gray-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 space-y-10">
            <div>
              <span className="text-indigo-600 font-black uppercase tracking-widest text-sm">Join Us Every Week</span>
              <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter mt-4 text-gray-900 dark:text-white uppercase leading-none">
                Service <br /> Times
              </h2>
            </div>

            <div className="space-y-6">
              {[
                { day: "Sunday", time: "09:00 AM - 12:30 PM", desc: "Main Worship Service" },
                { day: "Wednesday", time: "05:30 PM - 07:30 PM", desc: "Bible Study & Prayer" },
                { day: "Friday", time: "06:00 PM - 08:00 PM", desc: "Youth Ministry Gathering" }
              ].map((service, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4 mb-4 md:mb-0">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-white/5 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-black italic uppercase">{service.day}</h4>
                      <p className="text-sm font-bold text-gray-500 dark:text-gray-400">{service.time}</p>
                    </div>
                  </div>
                  <span className="text-sm font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-4 py-2 rounded-full self-start md:self-auto">
                    {service.desc}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-6 bg-indigo-600 rounded-3xl text-white">
              <MapPin className="w-8 h-8 opacity-80" />
              <div>
                <h4 className="font-black italic uppercase">Location</h4>
                <p className="font-medium opacity-90">123 Faith Avenue, Addis Ababa, Ethiopia</p>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="relative rounded-[30px] overflow-hidden border-4 border-white dark:border-white/10 shadow-xl h-[400px] group">
              <img
                src="https://z-p3-scontent.fadd2-1.fna.fbcdn.net/v/t39.30808-6/608900630_1232141335471242_7087667444874608103_n.jpg?stp=dst-jpg_s720x720_tt6&_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEl-at5smEUMboiLc2jMY2FajtfyqOQ_25qO1_Ko5D_bhTvF-ZJzonDmT7T8Y_9ATi-2CjfbwJGmjuhdVn70XKM&_nc_ohc=wL2O3j74ATcQ7kNvwE9axXU&_nc_oc=AdkvePxSjBEMO6KakYazV3YZW56U26lQf6HfqGG1So2BZMkTjxYyH6KT_lSwAo5mhfw&_nc_zt=23&_nc_ht=z-p3-scontent.fadd2-1.fna&_nc_gid=SQNZBGKWBZ6DhFBrXWfoXA&_nc_ss=8&oh=00_Afzm3GaaFplgvoJrYHP_NXSC4OGULgtOMZJU3g1cKjb7NA&oe=69B7C55C"
                alt="Church Service Times"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage

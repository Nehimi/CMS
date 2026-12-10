import React from 'react'
import { Flame, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PrayerPage = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-28 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
            <Flame className="w-3.5 h-3.5" /> የጸሎት አገልግሎት
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            በጸሎት የተተከለ አገልግሎት
          </h1>

          <p className="text-gray-600 dark:text-gray-400">
            ይህ ገጽ በቅርቡ ሙሉ ለሙሉ ይጠናቀቃል። የጸሎት ጥያቄዎችዎን በመገናኛ ገጻችን በኩል መላክ ይችላሉ።
          </p>

          <div className="pt-4 flex justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              መነሻ ገጽ <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-5 py-2.5 border border-gray-300 dark:border-zinc-700 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
            >
              የጸሎት ጥያቄ ላክ
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default PrayerPage

import React, { useState } from 'react'
import { Cookie, Settings, EyeOff, ShieldCheck } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CookiesPolicyPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const sections = [
    {
      icon: Cookie,
      title: "1. What Are Cookies?",
      content: "Cookies are small text files stored on your device when you visit a website. They help the website remember your actions and preferences (such as login details, theme, and language) over a period, ensuring you don't have to keep re-entering them."
    },
    {
      icon: Settings,
      title: "2. How We Use Cookies",
      content: "We use cookies to enhance your experience. Essential cookies keep you logged in to your member portal. Performance cookies help us understand how people use our website so we can improve the design. Functionality cookies remember your theme (dark/light mode)."
    },
    {
      icon: EyeOff,
      title: "3. Third-Party Cookies",
      content: "We may use third-party services (like Google Analytics) to track anonymous usage patterns and improve our website's performance. These third parties may store their own cookies on your browser, governed by their respective privacy policies."
    },
    {
      icon: ShieldCheck,
      title: "4. Managing Your Cookies",
      content: "You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website, though some features (like logging in) may not function properly."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center pt-4 space-y-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Cookies Policy</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              A transparent guide to how we use cookies to provide you with the best possible digital experience.
            </p>
            <p className="text-xs text-gray-500">Last Updated: March 2026</p>
          </div>

          <div className="space-y-4">
            {sections.map((section, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 space-y-2"
              >
                <div className="flex items-center gap-3">
                  <section.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{section.title}</h2>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default CookiesPolicyPage

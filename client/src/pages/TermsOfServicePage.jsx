import React, { useState } from 'react'
import { FileCheck, UserCheck, HeartHandshake, Copyright, AlertTriangle } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const TermsOfServicePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const sections = [
    {
      icon: FileCheck,
      title: "1. Acceptance of Terms",
      content: "By accessing and using the Church Management System (CMS) website, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use our services."
    },
    {
      icon: UserCheck,
      title: "2. User Accounts & Responsibilities",
      content: "To access certain features, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to provide accurate and up-to-date information."
    },
    {
      icon: HeartHandshake,
      title: "3. Donations and Financial Contributions",
      content: "All donations, tithes, and offerings processed through our digital platforms are considered voluntary contributions. These transactions are strictly non-refundable unless a verified technical error has occurred during processing. We use secure, standard payment gateways for processing."
    },
    {
      icon: Copyright,
      title: "4. Intellectual Property",
      content: "All content published on this platform, including sermons, articles, logos, audio/video recordings, and graphics, is the property of the Church and is protected by copyright laws. You may not reproduce, distribute, or create derivative works without explicit written permission."
    },
    {
      icon: AlertTriangle,
      title: "5. Code of Conduct",
      content: "Users are expected to engage respectfully on all interactive sections of the platform (e.g., testimony comments). Hate speech, harassment, spam, and promoting illegal activities are strictly prohibited. We reserve the right to suspend or terminate accounts violating these rules."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center pt-4 space-y-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Terms of Service</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Please read these terms carefully before using our platform. These rules ensure a safe and respectful environment for our community.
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

export default TermsOfServicePage

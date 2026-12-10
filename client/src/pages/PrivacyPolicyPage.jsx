import React, { useState } from 'react'
import { Shield, Lock, Eye, FileText, Server } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PrivacyPolicyPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const sections = [
    {
      icon: Eye,
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us when organizing events, processing donations, or creating member profiles. This may include your name, email address, phone number, address, and payment information. We also collect anonymous usage data to improve our digital services."
    },
    {
      icon: Server,
      title: "2. How We Use Your Information",
      content: "The information we collect is used strictly for church-related operations. This includes internal communications, managing your volunteer schedules, sending ministry updates, processing your tithes and offerings securely, and improving your experience on our website."
    },
    {
      icon: Lock,
      title: "3. Data Security",
      content: "We take the security of your personal information very seriously. We use industry-standard encryption, secure protocols (HTTPS), and robust authentication methods (JWT) to ensure that your data is protected against unauthorized access, alteration, or destruction."
    },
    {
      icon: Shield,
      title: "4. Information Sharing",
      content: "We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information with trusted affiliates solely for analytical purposes. Member directories are kept strictly confidential."
    },
    {
      icon: FileText,
      title: "5. Your Consent & Rights",
      content: "By using our website, you consent to our privacy policy. You have the right to request access to your personal data, ask for corrections, or request deletion of your data from our systems at any time by contacting our administration office."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center pt-4 space-y-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Privacy Policy</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              We respect your privacy and are committed to protecting your personal data within our community.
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

export default PrivacyPolicyPage

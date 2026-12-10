import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => (
  <footer className="border-t border-[var(--border-subtle)] py-10 mt-auto">
    <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
      <div>
        © {new Date().getFullYear()} የኢትዮጵያ ሙሉ ወንጌል ቤተክርስቲያን (Ethiopian Muluwengel)
      </div>

      <div className="flex flex-wrap items-center gap-5 font-medium">
        <Link to="/about" className="hover:text-[var(--text-primary)] transition-colors">
          ስለ እኛ
        </Link>
        <Link to="/charity" className="hover:text-[var(--text-primary)] transition-colors">
          በጎ አድራጎት
        </Link>
        <Link to="/choir" className="hover:text-[var(--text-primary)] transition-colors">
          መዘምራን
        </Link>
        <Link to="/youth" className="hover:text-[var(--text-primary)] transition-colors">
          ወጣቶች
        </Link>
        <Link to="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
          Privacy
        </Link>
        <Link to="/terms" className="hover:text-[var(--text-primary)] transition-colors">
          Terms
        </Link>
      </div>
    </div>
  </footer>
)

export default Footer

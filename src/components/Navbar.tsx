import { useState } from 'react'
import { HiOutlineBars3, HiOutlineXMark, HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { label: 'Workshop', href: '#details' },
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Register', href: '#register' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 dark:bg-slate-900/90 backdrop-blur-xl border-b border-gray-200/60 dark:border-slate-700/50">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* brand */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center shadow-md shadow-primary/20">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="font-bold text-lg text-gray-900 dark:text-white" style={{ fontFamily: 'Poppins' }}>
              Kidrove
            </span>
          </a>

          {/* desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary-light rounded-lg hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}

            <div className="w-px h-6 bg-gray-200 dark:bg-slate-700 mx-2" />

            {/* theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors duration-200"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <HiOutlineSun size={18} /> : <HiOutlineMoon size={18} />}
            </button>

            <a
              href="#register"
              className="ml-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-primary/25"
            >
              Enroll Now
            </a>
          </div>

          {/* mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <HiOutlineXMark size={22} /> : <HiOutlineBars3 size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-primary/5 dark:hover:bg-primary/10 hover:text-primary rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#register"
            onClick={() => setMobileOpen(false)}
            className="block mt-3 text-center bg-primary text-white text-sm font-semibold py-2.5 rounded-xl"
          >
            Enroll Now
          </a>
        </div>
      </div>
    </nav>
  )
}

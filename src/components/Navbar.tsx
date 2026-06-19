import { useState } from 'react'
import { HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2'
import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2'
import { useTheme } from '../context/ThemeContext'

const links = [
  { text: 'Workshop', href: '#details' },
  { text: 'Outcomes', href: '#outcomes' },
  { text: 'FAQs', href: '#faq' },
  { text: 'Register', href: '#register' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">

          {/* logo */}
          <a href="#" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-white font-extrabold text-base">K</span>
            </div>
            <span className="font-extrabold text-xl text-gray-900 dark:text-white" style={{ fontFamily: 'Poppins' }}>
              Kidrove
            </span>
          </a>

          {/* desktop nav */}
          <nav className="hidden lg:flex items-center">
            <div className="flex items-center gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-6 py-2.5 rounded-full text-[13px] font-semibold tracking-wide bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/15 dark:hover:text-primary-light transition-all duration-200 whitespace-nowrap"
                >
                  {l.text}
                </a>
              ))}
            </div>

            <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mx-6" />

            <button
              onClick={toggleTheme}
              className="w-11 h-11 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <HiOutlineSun size={19} /> : <HiOutlineMoon size={19} />}
            </button>

            <div className="ml-5">
              <a
                href="#register"
                className="px-7 py-3 rounded-full text-[13px] font-bold tracking-wide bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-200 whitespace-nowrap"
              >
                Enroll Now
              </a>
            </div>
          </nav>

          {/* mobile */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <HiOutlineSun size={18} /> : <HiOutlineMoon size={18} />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
              aria-label="Menu"
            >
              {open ? <HiOutlineXMark size={20} /> : <HiOutlineBars3 size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-6 py-6 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-5 py-3 text-sm font-semibold rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-primary/10 hover:text-primary transition-colors"
            >
              {l.text}
            </a>
          ))}
          <a
            href="#register"
            onClick={() => setOpen(false)}
            className="block text-center px-5 py-3.5 text-sm font-bold rounded-xl bg-primary text-white mt-2"
          >
            Enroll Now
          </a>
        </div>
      </div>
    </header>
  )
}

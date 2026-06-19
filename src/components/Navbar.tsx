import { useState } from 'react'
import { HiOutlineBars3, HiOutlineSparkles, HiOutlineXMark } from 'react-icons/hi2'

const links = [
  { text: 'Details', href: '#details' },
  { text: 'Outcomes', href: '#outcomes' },
  { text: 'FAQs', href: '#faq' },
  { text: 'Register', href: '#register' },
]

function KidroveLogo() {
  return (
    <a href="#" className="flex items-center gap-3 shrink-0" aria-label="Kidrove workshop home">
      <span className="relative grid h-11 w-11 place-items-center rounded-full bg-[#ffc43d] shadow-[0_8px_0_#f4a51c]">
        <span className="absolute -top-1.5 h-3 w-3 rounded-full bg-[#72bf44]" />
        <span className="font-black text-[#19213d]">K</span>
      </span>
      <span className="kidrove-word text-xl font-black" style={{ fontFamily: 'Poppins' }}>
        {'Kidrove'.split('').map((letter, index) => (
          <span key={`${letter}-${index}`}>{letter}</span>
        ))}
      </span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#efe7dc] bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[74px] items-center justify-between">
          <KidroveLogo />

          <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-extrabold text-slate-700 transition hover:bg-[#f5f0ff] hover:text-primary"
              >
                {link.text}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="https://www.kidrove.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[#e8dfd2] px-4 py-2 text-sm font-extrabold text-slate-700 transition hover:border-primary hover:text-primary"
            >
              Visit Kidrove
            </a>
            <a
              href="#register"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-black text-white shadow-[0_8px_0_#5b21c9] transition hover:-translate-y-0.5"
            >
              <HiOutlineSparkles aria-hidden="true" />
              Enroll Now
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-[#e8dfd2] bg-white text-slate-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {open ? <HiOutlineXMark size={22} /> : <HiOutlineBars3 size={22} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`lg:hidden ${open ? 'block' : 'hidden'}`}>
        <nav className="space-y-2 border-t border-[#efe7dc] bg-white px-4 py-4" aria-label="Mobile navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg bg-[#fff8e8] px-4 py-3 text-sm font-extrabold text-slate-800"
            >
              {link.text}
            </a>
          ))}
          <a
            href="#register"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-black text-white"
          >
            <HiOutlineSparkles aria-hidden="true" />
            Enroll Now
          </a>
        </nav>
      </div>
    </header>
  )
}

import {
  HiOutlineUserGroup,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineCurrencyRupee,
  HiOutlineCalendar,
} from 'react-icons/hi2'
import type { ComponentType } from 'react'

interface Detail {
  Icon: ComponentType<{ size?: number; className?: string }>
  label: string
  value: string
  bg: string
  fg: string
}

const items: Detail[] = [
  { Icon: HiOutlineUserGroup, label: 'Age Group', value: '8 – 14 Years', bg: 'bg-blue-50 dark:bg-blue-500/10', fg: 'text-blue-600 dark:text-blue-400' },
  { Icon: HiOutlineClock, label: 'Duration', value: '4 Weeks', bg: 'bg-violet-50 dark:bg-violet-500/10', fg: 'text-violet-600 dark:text-violet-400' },
  { Icon: HiOutlineGlobeAlt, label: 'Mode', value: 'Online (Live)', bg: 'bg-emerald-50 dark:bg-emerald-500/10', fg: 'text-emerald-600 dark:text-emerald-400' },
  { Icon: HiOutlineCurrencyRupee, label: 'Fee', value: '₹2,999', bg: 'bg-amber-50 dark:bg-amber-500/10', fg: 'text-amber-600 dark:text-amber-400' },
  { Icon: HiOutlineCalendar, label: 'Start Date', value: '15 July 2026', bg: 'bg-rose-50 dark:bg-rose-500/10', fg: 'text-rose-600 dark:text-rose-400' },
]

export default function WorkshopDetails() {
  return (
    <section id="details" className="py-28 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* heading */}
        <div className="text-center mb-12">
          <p className="text-primary dark:text-primary-light font-bold text-xs tracking-[0.2em] uppercase mb-4">
            What You Need to Know
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
            Workshop Details
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-5" />
        </div>

        {/* cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {items.map((d, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800/60 p-7 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl ${d.bg} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <d.Icon size={24} className={d.fg} />
              </div>
              <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-gray-400 dark:text-gray-500 mb-2">
                {d.label}
              </p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                {d.value}
              </p>
            </div>
          ))}
        </div>

        {/* pricing banner — centered */}
        <div className="mt-16 rounded-3xl bg-gradient-to-br from-primary/5 via-purple-500/5 to-indigo-500/5 dark:from-primary/10 dark:via-purple-500/8 dark:to-indigo-500/8 border border-primary/10 dark:border-primary/15 py-14 px-8 text-center">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wide uppercase mb-3">
            Workshop Fee
          </p>
          <h3 className="text-5xl sm:text-6xl font-extrabold text-gray-900 dark:text-white mb-3">
            ₹2,999
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-500 mb-8">
            One-time payment · No hidden charges
          </p>
          <a
            href="#register"
            className="inline-block px-10 py-4 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-sm tracking-wide shadow-lg shadow-primary/15 hover:shadow-primary/25 transition-all duration-200"
          >
            Reserve Your Spot →
          </a>
        </div>

      </div>
    </section>
  )
}

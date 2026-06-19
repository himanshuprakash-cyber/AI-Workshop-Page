import type { ComponentType } from 'react'
import {
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlineCurrencyRupee,
  HiOutlineGlobeAlt,
  HiOutlineUserGroup,
} from 'react-icons/hi2'

interface Detail {
  Icon: ComponentType<{ size?: number; className?: string }>
  label: string
  value: string
  color: string
  bg: string
}

const details: Detail[] = [
  {
    Icon: HiOutlineUserGroup,
    label: 'Age Group',
    value: '8-14 Years',
    color: 'text-[#1e9bf0]',
    bg: 'bg-[#e7f6ff]',
  },
  {
    Icon: HiOutlineClock,
    label: 'Duration',
    value: '4 Weeks',
    color: 'text-[#7f3cff]',
    bg: 'bg-[#f1e9ff]',
  },
  {
    Icon: HiOutlineGlobeAlt,
    label: 'Mode',
    value: 'Online',
    color: 'text-[#21a77b]',
    bg: 'bg-[#e9f8f1]',
  },
  {
    Icon: HiOutlineCurrencyRupee,
    label: 'Fee',
    value: '₹2,999',
    color: 'text-[#c07900]',
    bg: 'bg-[#fff2c7]',
  },
  {
    Icon: HiOutlineCalendarDays,
    label: 'Start Date',
    value: '15 July 2026',
    color: 'text-[#e63a77]',
    bg: 'bg-[#ffe8f0]',
  },
]

export default function WorkshopDetails() {
  return (
    <section id="details" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase text-primary">Workshop Details</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">
            Everything parents need before enrolling
          </h2>
          <div className="section-title-bar mx-auto mt-5" />
        </div>

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {details.map(({ Icon, label, value, color, bg }) => (
            <article
              key={label}
              className="rounded-lg border border-[#efe7dc] bg-[#fffdf7] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className={`mb-5 grid h-12 w-12 place-items-center rounded-lg ${bg}`}>
                <Icon size={24} className={color} aria-hidden="true" />
              </div>
              <p className="text-sm font-extrabold text-slate-500">{label}</p>
              <p className="mt-1 text-xl font-black text-ink">{value}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-lg border-2 border-[#19213d] bg-[#fff8e8] p-6 shadow-[0_8px_0_#d6cbbd] sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-sm font-black uppercase text-[#9b6400]">Batch opens on 15 July 2026</p>
            <h3 className="mt-2 text-2xl font-black text-ink">Reserve a seat for ₹2,999</h3>
            <p className="mt-2 max-w-2xl font-semibold text-slate-700">
              The workshop is online, beginner-friendly, and designed for children who enjoy making, experimenting, and solving problems.
            </p>
          </div>
          <a
            href="#register"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#72bf44] px-6 py-3 text-sm font-black text-white shadow-[0_7px_0_#438923] transition hover:-translate-y-0.5 sm:mt-0"
          >
            Reserve Spot
          </a>
        </div>
      </div>
    </section>
  )
}

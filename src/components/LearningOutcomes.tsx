import {
  HiOutlineBeaker,
  HiOutlineBolt,
  HiOutlineCheckCircle,
  HiOutlineCodeBracket,
  HiOutlineCpuChip,
  HiOutlinePresentationChartLine,
} from 'react-icons/hi2'
import type { ComponentType } from 'react'

interface Outcome {
  Icon: ComponentType<{ size?: number; className?: string }>
  title: string
  description: string
  color: string
  bg: string
}

const outcomes: Outcome[] = [
  {
    Icon: HiOutlineCpuChip,
    title: 'Understand AI Basics',
    description: 'Learn how machines recognize patterns, make predictions, and solve everyday problems.',
    color: 'text-[#7f3cff]',
    bg: 'bg-[#f1e9ff]',
  },
  {
    Icon: HiOutlineBeaker,
    title: 'Build Robotics Logic',
    description: 'Create robot behaviors with sensors, movement rules, and simple automation challenges.',
    color: 'text-[#21a77b]',
    bg: 'bg-[#e9f8f1]',
  },
  {
    Icon: HiOutlineCodeBracket,
    title: 'Practice Coding Skills',
    description: 'Use visual coding and beginner Python concepts like loops, conditions, variables, and events.',
    color: 'text-[#1e9bf0]',
    bg: 'bg-[#e7f6ff]',
  },
  {
    Icon: HiOutlineBolt,
    title: 'Solve Creative Challenges',
    description: 'Apply computational thinking through games, simulations, debugging tasks, and mini projects.',
    color: 'text-[#c07900]',
    bg: 'bg-[#fff2c7]',
  },
  {
    Icon: HiOutlinePresentationChartLine,
    title: 'Present a Capstone Project',
    description: 'Finish with a showcase project that combines AI ideas, robotics logic, and storytelling.',
    color: 'text-[#e63a77]',
    bg: 'bg-[#ffe8f0]',
  },
  {
    Icon: HiOutlineCheckCircle,
    title: 'Build Confidence Online',
    description: 'Collaborate in small batches, ask questions live, and explain technical ideas clearly.',
    color: 'text-[#72bf44]',
    bg: 'bg-[#edf8e8]',
  },
]

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="bg-[#f7fbec] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase text-[#4c8f27]">Learning Outcomes</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">
            Skills children will take away
          </h2>
          <div className="section-title-bar mx-auto mt-5" />
        </div>

        <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map(({ Icon, title, description, color, bg }) => (
            <article key={title} className="rounded-lg border border-[#dfedcd] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className={`mb-5 grid h-12 w-12 place-items-center rounded-lg ${bg}`}>
                <Icon size={24} className={color} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-black text-ink">{title}</h3>
              <p className="mt-3 font-semibold text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

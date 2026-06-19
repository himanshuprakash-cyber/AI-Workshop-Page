import {
  HiOutlineArrowRight,
  HiOutlineCalendarDays,
  HiOutlineCheckCircle,
  HiOutlineComputerDesktop,
  HiOutlineUserGroup,
} from 'react-icons/hi2'

const quickFacts = [
  { Icon: HiOutlineUserGroup, value: '8-14 Years', label: 'Age Group' },
  { Icon: HiOutlineComputerDesktop, value: 'Online', label: 'Live Mode' },
  { Icon: HiOutlineCalendarDays, value: '15 July 2026', label: 'Start Date' },
]

export default function Hero() {
  return (
    <section className="hero-sky relative overflow-hidden pt-[74px]">
      <div className="hero-hills" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-9 px-4 pb-28 pt-5 sm:px-6 sm:pb-32 sm:pt-7 lg:grid-cols-[1fr_0.95fr] lg:px-8 lg:pb-[10rem] lg:pt-6">
        <div className="relative z-10 flex flex-col">
          <h1 className="max-w-3xl text-4xl font-black text-ink sm:text-5xl lg:text-6xl">
            AI & Robotics Summer Workshop
          </h1>

          <p className="mt-5 max-w-2xl text-lg font-semibold text-slate-700">
            A playful 4-week online program where children build robots, explore AI basics, code mini projects, and present a final creation with confidence.
          </p>

          <p className="mt-4 max-w-2xl rounded-lg border border-[#e6d7ff] bg-white/85 px-4 py-3 text-sm font-bold text-slate-700">
            www.kidrove.com regularly organizes workshops, camps, and courses for children.
          </p>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href="#register"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-black text-white shadow-[0_9px_0_#5b21c9] transition hover:-translate-y-0.5"
            >
              Enroll Now
              <HiOutlineArrowRight aria-hidden="true" />
            </a>
            <a
              href="#details"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#19213d] bg-white px-7 py-3.5 text-base font-black text-ink shadow-[0_7px_0_#d6cbbd] transition hover:-translate-y-0.5"
            >
              View Details
              <HiOutlineCheckCircle aria-hidden="true" />
            </a>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {quickFacts.map(({ Icon, value, label }) => (
              <div key={label} className="rounded-lg border border-[#efe1c5] bg-white/90 p-4 shadow-sm">
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-[#fff0bf] text-[#9b6400]">
                  <Icon size={21} aria-hidden="true" />
                </div>
                <p className="text-lg font-black text-ink">{value}</p>
                <p className="text-sm font-bold text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="relative mx-auto max-w-[360px] sm:max-w-[420px] lg:max-w-[455px] xl:max-w-[480px]">
            <img
              src="/ai-robotics-workshop-hero.png"
              alt="Children learning robotics with a laptop, coding blocks, workshop parts, and a friendly robot"
              className="h-auto w-full rounded-[1.5rem] border-[5px] border-white object-cover shadow-xl shadow-slate-900/14"
            />
          </div>
          <div className="mx-auto mt-4 grid max-w-[420px] grid-cols-3 gap-3">
            {['Robotics', 'AI Basics', 'Coding'].map((topic, index) => (
              <div
                key={topic}
                className="rounded-lg border-2 border-white bg-white px-3 py-3 text-center text-sm font-black text-ink shadow-md"
                style={{ borderBottomColor: ['#72bf44', '#ffc43d', '#ec3f8c'][index] }}
              >
                {topic}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

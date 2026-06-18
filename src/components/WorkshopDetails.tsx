import { HiOutlineCalendar, HiOutlineClock, HiOutlineGlobeAlt, HiOutlineCurrencyRupee, HiOutlineUserGroup } from 'react-icons/hi2'

const details = [
  {
    icon: HiOutlineUserGroup,
    label: 'Age Group',
    value: '8 – 14 Years',
    iconBg: 'bg-blue-100 dark:bg-blue-500/15',
    iconColor: 'text-blue-600 dark:text-blue-400',
  },
  {
    icon: HiOutlineClock,
    label: 'Duration',
    value: '4 Weeks',
    iconBg: 'bg-purple-100 dark:bg-purple-500/15',
    iconColor: 'text-purple-600 dark:text-purple-400',
  },
  {
    icon: HiOutlineGlobeAlt,
    label: 'Mode',
    value: 'Online (Live)',
    iconBg: 'bg-emerald-100 dark:bg-emerald-500/15',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: HiOutlineCurrencyRupee,
    label: 'Fee',
    value: '₹2,999',
    iconBg: 'bg-amber-100 dark:bg-amber-500/15',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  {
    icon: HiOutlineCalendar,
    label: 'Start Date',
    value: '15 July 2026',
    iconBg: 'bg-rose-100 dark:bg-rose-500/15',
    iconColor: 'text-rose-600 dark:text-rose-400',
  },
]

export default function WorkshopDetails() {
  return (
    <section id="details" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* section heading */}
        <div className="text-center mb-16">
          <p className="text-primary dark:text-primary-light font-semibold text-sm tracking-widest uppercase mb-3">
            What You Need to Know
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Poppins' }}>
            Workshop Details
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-5" />
        </div>

        {/* detail cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {details.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-gray-100/50 dark:hover:shadow-black/20 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${item.iconBg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className={item.iconColor} />
                </div>
                <p className="text-[11px] text-gray-500 dark:text-slate-500 font-semibold uppercase tracking-widest mb-1.5">
                  {item.label}
                </p>
                <p className="text-base font-bold text-gray-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            )
          })}
        </div>

        {/* CTA banner */}
        <div className="mt-14 bg-gradient-to-r from-primary/6 via-purple-500/6 to-primary/6 dark:from-primary/10 dark:via-purple-500/10 dark:to-primary/10 border border-primary/10 dark:border-primary/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1" style={{ fontFamily: 'Poppins' }}>
              Ready to give your child a tech advantage?
            </h3>
            <p className="text-sm text-gray-600 dark:text-slate-400">
              Spots fill up fast. Secure your child's place in the upcoming batch.
            </p>
          </div>
          <a
            href="#register"
            className="shrink-0 bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-7 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 whitespace-nowrap"
          >
            Reserve a Spot →
          </a>
        </div>

      </div>
    </section>
  )
}

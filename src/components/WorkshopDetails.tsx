import { HiOutlineCalendar, HiOutlineClock, HiOutlineGlobeAlt, HiOutlineCurrencyRupee, HiOutlineUserGroup } from 'react-icons/hi2'

const details = [
  {
    icon: <HiOutlineUserGroup size={24} />,
    label: 'Age Group',
    value: '8 – 14 Years',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: <HiOutlineClock size={24} />,
    label: 'Duration',
    value: '4 Weeks',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: <HiOutlineGlobeAlt size={24} />,
    label: 'Mode',
    value: 'Online (Live)',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: <HiOutlineCurrencyRupee size={24} />,
    label: 'Fee',
    value: '₹2,999',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: <HiOutlineCalendar size={24} />,
    label: 'Start Date',
    value: '15 July 2026',
    color: 'bg-rose-50 text-rose-600',
  },
]

export default function WorkshopDetails() {
  return (
    <section id="details" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* section header */}
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-2">
            What You Need to Know
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>
            Workshop Details
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-4" />
        </div>

        {/* detail cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {details.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white border border-gray-100 rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-gray-100 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${item.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <p className="text-xs text-muted font-medium uppercase tracking-wide mb-1">{item.label}</p>
              <p className="text-lg font-bold text-gray-900">{item.value}</p>
            </div>
          ))}
        </div>

        {/* extra info bar */}
        <div className="mt-12 bg-gradient-to-r from-primary/5 via-purple-50 to-primary/5 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Poppins' }}>
              Ready to give your child a tech advantage?
            </h3>
            <p className="text-sm text-muted">
              Spots fill up fast. Secure your child's place in our upcoming batch today.
            </p>
          </div>
          <a
            href="#register"
            className="shrink-0 bg-primary hover:bg-primary-dark text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-primary/25"
          >
            Reserve a Spot →
          </a>
        </div>
      </div>
    </section>
  )
}

import { HiOutlineSparkles } from 'react-icons/hi2'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* background blobs - subtle, not overwhelming */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-primary/8 dark:bg-primary/15 rounded-full blur-[100px] blob" />
        <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] bg-purple-400/8 dark:bg-purple-500/12 rounded-full blur-[100px] blob-delayed" />
        <div className="absolute -bottom-20 left-1/4 w-[350px] h-[350px] bg-amber-300/8 dark:bg-amber-400/10 rounded-full blur-[100px] blob-delayed-2" />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 w-full py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* left column - text */}
          <div className="animate-in order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light text-xs font-semibold px-4 py-1.5 rounded-full mb-8">
              <HiOutlineSparkles size={14} />
              <span>Summer 2026 · Limited Spots</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight text-gray-900 dark:text-white mb-6" style={{ fontFamily: 'Poppins' }}>
              AI & Robotics
              <br />
              <span className="gradient-text">Summer Workshop</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 dark:text-slate-400 leading-relaxed mb-10 max-w-xl">
              Give your child a head start in technology. Our hands-on workshop teaches kids to
              build robots, code AI projects, and think like engineers — all from the comfort of home.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="#register"
                className="inline-flex items-center gap-2.5 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary/25 cta-glow"
              >
                Enroll Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#details"
                className="inline-flex items-center gap-2 text-gray-700 dark:text-slate-300 font-medium px-6 py-3.5 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition-all duration-200"
              >
                Learn More
              </a>
            </div>

            {/* stats row - clean and separated */}
            <div className="flex items-center gap-10">
              {[
                { value: '4 Weeks', label: 'Duration' },
                { value: '8 – 14 yrs', label: 'Age Group' },
                { value: 'Online', label: 'Live Classes' },
              ].map((stat, i) => (
                <div key={i} className="count-animate" style={{ animationDelay: `${i * 0.1}s` }}>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  <p className="text-xs text-gray-500 dark:text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* right column - visual card */}
          <div className="relative animate-in order-1 lg:order-2" style={{ animationDelay: '0.15s' }}>
            <div className="bg-gradient-to-br from-primary via-indigo-500 to-purple-600 rounded-3xl p-10 shadow-2xl shadow-primary/15 dark:shadow-primary/25">
              <div className="text-white text-center">
                <div className="text-6xl mb-6">🤖</div>
                <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Poppins' }}>
                  Build. Code. Innovate.
                </h2>
                <p className="text-white/75 text-sm leading-relaxed mb-8 max-w-xs mx-auto">
                  From simple robots to AI models — your child will explore the future of technology hands-on.
                </p>

                {/* topic pills */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { emoji: '🔧', label: 'Robotics' },
                    { emoji: '🧠', label: 'AI Basics' },
                    { emoji: '💻', label: 'Coding' },
                  ].map((item, i) => (
                    <div key={i} className="bg-white/12 backdrop-blur-sm rounded-2xl py-4 px-3">
                      <p className="text-2xl mb-1.5">{item.emoji}</p>
                      <p className="text-xs font-medium text-white/90">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* price badge */}
            <div className="absolute -bottom-4 left-6 bg-accent text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-accent/25">
              ₹2,999 only
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

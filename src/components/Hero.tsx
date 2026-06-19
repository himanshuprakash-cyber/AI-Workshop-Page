import { HiOutlineSparkles } from 'react-icons/hi2'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-indigo-200/30 dark:bg-indigo-500/10 rounded-full blur-[120px] hero-blob" />
        <div className="absolute top-1/2 -right-40 w-[400px] h-[400px] bg-purple-200/25 dark:bg-purple-500/8 rounded-full blur-[100px] hero-blob-2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* text */}
          <div className="fade-up order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/8 dark:bg-primary/15 text-primary dark:text-primary-light text-xs font-bold tracking-wide mb-8">
              <HiOutlineSparkles size={14} />
              SUMMER 2026 · LIMITED SPOTS
            </span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-8">
              AI & Robotics
              <br />
              <span className="text-gradient">Summer Workshop</span>
            </h1>

            <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-12 max-w-lg">
              Give your child a head start in technology. Hands-on learning in robotics,
              coding, and artificial intelligence — all from home.
            </p>

            <div className="flex flex-wrap items-center gap-5 mb-16">
              <a
                href="#register"
                className="px-10 py-4 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-sm tracking-wide shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all duration-300"
              >
                Enroll Now →
              </a>
              <a
                href="#details"
                className="px-8 py-4 rounded-full font-semibold text-sm text-gray-700 dark:text-gray-200 border-2 border-gray-200 dark:border-gray-700 hover:border-primary/30 dark:hover:border-primary/30 bg-white dark:bg-gray-800 transition-all duration-200"
              >
                Learn More
              </a>
            </div>

            {/* stats */}
            <div className="flex items-center gap-12 pt-8 border-t border-gray-200 dark:border-gray-800">
              {[
                { val: '4 Weeks', sub: 'Duration' },
                { val: '8 – 14 yrs', sub: 'Age Group' },
                { val: 'Online', sub: 'Live Sessions' },
              ].map((s, i) => (
                <div key={i}>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">{s.val}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 tracking-wide">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* visual card */}
          <div className="fade-up order-1 lg:order-2" style={{ animationDelay: '0.15s' }}>
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700 rounded-[2rem] p-12 shadow-2xl shadow-indigo-500/15 dark:shadow-indigo-500/25">
              <div className="text-center text-white">
                <div className="text-7xl mb-8">🤖</div>
                <h2 className="text-3xl font-extrabold mb-4" style={{ fontFamily: 'Poppins' }}>
                  Build. Code. Innovate.
                </h2>
                <p className="text-white/70 text-sm leading-relaxed mb-10 max-w-[280px] mx-auto">
                  From building robots to training AI — explore the future of tech hands-on.
                </p>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: '🔧', name: 'Robotics' },
                    { icon: '🧠', name: 'AI Basics' },
                    { icon: '💻', name: 'Coding' },
                  ].map((t, i) => (
                    <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl py-5 px-4">
                      <p className="text-3xl mb-2">{t.icon}</p>
                      <p className="text-xs font-semibold text-white/85 tracking-wide">{t.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 ml-4 inline-block bg-accent text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg shadow-accent/20">
              ₹2,999 only
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

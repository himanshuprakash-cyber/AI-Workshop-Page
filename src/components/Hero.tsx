import { HiOutlinePlay, HiOutlineSparkles } from 'react-icons/hi2'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* animated background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-blob-delay" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-amber-200/25 rounded-full blur-3xl animate-blob-delay-2" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* left: text content */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
              <HiOutlineSparkles size={14} />
              Summer 2026 • Limited Spots
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6" style={{ fontFamily: 'Poppins' }}>
              AI & Robotics{' '}
              <span className="gradient-text">Summer Workshop</span>
            </h1>

            <p className="text-lg text-muted leading-relaxed mb-8 max-w-lg">
              Give your child a head start in technology! Our hands-on workshop teaches kids to build robots,
              code AI projects, and think like engineers — all from the comfort of home.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#register"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 pulse-cta"
              >
                Enroll Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#details"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-medium px-8 py-3.5 rounded-full border border-gray-200 transition-all duration-200 hover:border-gray-300"
              >
                <HiOutlinePlay size={18} />
                Learn More
              </a>
            </div>

            {/* quick stats */}
            <div className="flex gap-8 mt-10 pt-8 border-t border-gray-200">
              <div>
                <p className="text-2xl font-bold text-gray-900">4</p>
                <p className="text-xs text-muted">Weeks</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">8-14</p>
                <p className="text-xs text-muted">Age Group</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">Online</p>
                <p className="text-xs text-muted">Live Classes</p>
              </div>
            </div>
          </div>

          {/* right: illustration / visual card */}
          <div className="relative animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative bg-gradient-to-br from-primary via-purple-500 to-primary-dark rounded-3xl p-8 shadow-2xl shadow-primary/20">
              {/* decorative circuit pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
                  <circle cx="100" cy="80" r="4" fill="white"/>
                  <circle cx="300" cy="120" r="4" fill="white"/>
                  <circle cx="200" cy="300" r="4" fill="white"/>
                  <circle cx="80" cy="250" r="4" fill="white"/>
                  <circle cx="320" cy="280" r="4" fill="white"/>
                  <line x1="100" y1="80" x2="300" y2="120" stroke="white" strokeWidth="1"/>
                  <line x1="300" y1="120" x2="200" y2="300" stroke="white" strokeWidth="1"/>
                  <line x1="200" y1="300" x2="80" y2="250" stroke="white" strokeWidth="1"/>
                  <line x1="80" y1="250" x2="100" y2="80" stroke="white" strokeWidth="1"/>
                  <line x1="320" y1="280" x2="200" y2="300" stroke="white" strokeWidth="1"/>
                </svg>
              </div>

              <div className="relative text-white text-center space-y-6">
                {/* robot emoji / icon */}
                <div className="text-7xl">🤖</div>
                <h2 className="text-2xl font-bold" style={{ fontFamily: 'Poppins' }}>
                  Build. Code. Innovate.
                </h2>
                <p className="text-white/80 text-sm leading-relaxed">
                  From building simple robots to training AI models — your child
                  will explore the future of technology hands-on.
                </p>
                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-2xl mb-1">🔧</p>
                    <p className="text-xs font-medium">Robotics</p>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-2xl mb-1">🧠</p>
                    <p className="text-xs font-medium">AI Basics</p>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3">
                    <p className="text-2xl mb-1">💻</p>
                    <p className="text-xs font-medium">Coding</p>
                  </div>
                </div>
              </div>
            </div>

            {/* floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-accent text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-lg">
              ₹2,999 only!
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

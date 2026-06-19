export default function Footer() {
  const yr = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 border-t border-gray-800 dark:border-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

        <div className="grid sm:grid-cols-3 gap-16 mb-16">

          {/* brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                <span className="text-white font-extrabold text-sm">K</span>
              </div>
              <span className="text-white font-extrabold text-xl" style={{ fontFamily: 'Poppins' }}>
                Kidrove
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Making quality STEM education accessible and engaging for every child across India.
            </p>
          </div>

          {/* links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { t: 'Workshop Details', h: '#details' },
                { t: 'Learning Outcomes', h: '#outcomes' },
                { t: 'FAQs', h: '#faq' },
                { t: 'Register', h: '#register' },
              ].map((l) => (
                <li key={l.h}>
                  <a href={l.h} className="text-sm text-gray-400 hover:text-white transition-colors duration-200">
                    {l.t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>hello@kidrove.com</li>
              <li>+91 98765 43210</li>
              <li>Mon – Sat, 10 AM – 6 PM IST</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-gray-500">
            © {yr} Kidrove. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

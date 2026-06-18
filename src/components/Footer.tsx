export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-slate-950 border-t border-gray-800 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">

          {/* brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                <span className="text-white font-bold text-xs">K</span>
              </div>
              <span className="text-white font-bold text-lg" style={{ fontFamily: 'Poppins' }}>
                Kidrove
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Making quality STEM education accessible and fun for every child.
            </p>
          </div>

          {/* quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Workshop Details', href: '#details' },
                { label: 'Learning Outcomes', href: '#outcomes' },
                { label: 'FAQs', href: '#faq' },
                { label: 'Register', href: '#register' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Get in Touch</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>hello@kidrove.com</li>
              <li>+91 98765 43210</li>
              <li>Mon – Sat, 10am – 6pm IST</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {year} Kidrove. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

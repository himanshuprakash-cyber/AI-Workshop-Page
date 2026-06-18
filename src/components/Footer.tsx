export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">K</span>
              </div>
              <span className="text-white font-semibold text-lg" style={{ fontFamily: 'Poppins' }}>
                Kidrove
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Making quality STEM education accessible and fun for every child.
            </p>
          </div>

          {/* quick links */}
          <div>
            <h4 className="text-white font-medium text-sm mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#details" className="hover:text-white transition-colors">Workshop Details</a></li>
              <li><a href="#outcomes" className="hover:text-white transition-colors">Learning Outcomes</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#register" className="hover:text-white transition-colors">Register</a></li>
            </ul>
          </div>

          {/* contact */}
          <div>
            <h4 className="text-white font-medium text-sm mb-3">Get in Touch</h4>
            <ul className="space-y-2 text-sm">
              <li>hello@kidrove.com</li>
              <li>+91 98765 43210</li>
              <li>Mon – Sat, 10am – 6pm IST</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs">© {year} Kidrove. All rights reserved.</p>
          <div className="flex gap-4 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

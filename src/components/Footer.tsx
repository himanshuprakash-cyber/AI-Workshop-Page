const footerLinks = [
  { label: 'Workshop Details', href: '#details' },
  { label: 'Learning Outcomes', href: '#outcomes' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Register', href: '#register' },
]

export default function Footer() {
  return (
    <footer className="bg-[#19213d] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-9 md:grid-cols-[1.1fr_0.7fr_0.7fr]">
          <div>
            <div className="kidrove-word text-2xl font-black" style={{ fontFamily: 'Poppins' }}>
              {'Kidrove'.split('').map((letter, index) => (
                <span key={`${letter}-${index}`}>{letter}</span>
              ))}
            </div>
            <p className="mt-4 max-w-md font-semibold text-white/75">
              A Kidrove-inspired workshop page for parents looking for engaging technology programs for children.
            </p>
            <p className="mt-4 max-w-md rounded-lg bg-white/10 p-4 text-sm font-bold text-white/85">
              www.kidrove.com regularly organizes workshops, camps, and courses for children.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase text-[#ffc43d]">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="font-bold text-white/75 transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase text-[#ffc43d]">Workshop</h3>
            <ul className="mt-4 space-y-3 font-bold text-white/75">
              <li>AI & Robotics Summer Workshop</li>
              <li>Online mode</li>
              <li>Starts 15 July 2026</li>
              <li>Fee: ₹2,999</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm font-bold text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Kidrove Workshop Page.</p>
          <a href="https://www.kidrove.com" target="_blank" rel="noreferrer" className="hover:text-white">
            Visit www.kidrove.com
          </a>
        </div>
      </div>
    </footer>
  )
}

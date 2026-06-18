import { useState } from 'react'
import { HiOutlineChevronDown } from 'react-icons/hi2'

const faqs = [
  {
    q: 'Do kids need any prior coding experience to join?',
    a: 'Not at all! This workshop is designed for beginners. We start from the basics and gradually move to more interesting topics. Your child just needs curiosity and a willingness to learn.',
  },
  {
    q: 'What tools or software will my child need?',
    a: 'All you need is a laptop or desktop with a stable internet connection. We use browser-based coding tools and free simulators, so there\'s nothing to install beforehand. We\'ll share setup instructions before the first class.',
  },
  {
    q: 'How are the online classes conducted?',
    a: 'Classes are held live on Zoom with a small batch size (max 15 kids per batch). Each session is interactive — kids code along with the instructor, work on activities, and ask questions in real time.',
  },
  {
    q: 'Will my child receive a certificate after completing the workshop?',
    a: 'Yes! Every child who completes the workshop and presents their capstone project will receive a digital certificate of completion that they can share on their portfolio or social media.',
  },
  {
    q: 'What is the refund policy?',
    a: 'We offer a full refund if you cancel at least 5 days before the workshop start date. If you cancel after the workshop has begun, we can offer a credit toward a future workshop instead.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx)
  }

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* section header */}
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-2">
            Got Questions?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-4" />
        </div>

        {/* accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-gray-100 rounded-xl overflow-hidden hover:border-primary/20 transition-colors duration-200"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                <HiOutlineChevronDown
                  className={`w-5 h-5 text-muted shrink-0 transition-transform duration-300 ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`faq-content ${openIdx === idx ? 'open' : ''}`}
              >
                <div className="px-6 pb-4 pt-1">
                  <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

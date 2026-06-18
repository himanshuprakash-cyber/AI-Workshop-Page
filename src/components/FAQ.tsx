import { useState } from 'react'
import { HiOutlineChevronDown } from 'react-icons/hi2'

const faqs = [
  {
    q: 'Do kids need any prior coding experience to join?',
    a: 'Not at all! This workshop is designed for beginners. We start from the basics and gradually move to more interesting topics. Your child just needs curiosity and a willingness to learn.',
  },
  {
    q: 'What tools or software will my child need?',
    a: "All you need is a laptop or desktop with a stable internet connection. We use browser-based coding tools and free simulators, so there's nothing to install beforehand. We'll share setup instructions before the first class.",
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
    <section id="faq" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* heading */}
        <div className="text-center mb-16">
          <p className="text-primary dark:text-primary-light font-semibold text-sm tracking-widest uppercase mb-3">
            Got Questions?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Poppins' }}>
            Frequently Asked Questions
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-5" />
        </div>

        {/* accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-primary/20 dark:border-primary/30 bg-primary/[0.02] dark:bg-primary/5'
                    : 'border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                >
                  <span className="font-medium text-gray-900 dark:text-white text-[15px] leading-snug">
                    {faq.q}
                  </span>
                  <HiOutlineChevronDown
                    className={`w-5 h-5 text-gray-400 dark:text-slate-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-primary dark:text-primary-light' : ''
                    }`}
                  />
                </button>

                {/* grid-based accordion for smooth height animation */}
                <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                  <div>
                    <div className="px-6 pb-5">
                      <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

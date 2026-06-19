import { useState } from 'react'
import { HiChevronDown } from 'react-icons/hi2'

const faqs = [
  {
    q: 'Do kids need any prior coding experience to join?',
    a: 'Not at all! This workshop is designed for complete beginners. We start from scratch and build up gradually. Your child just needs curiosity and a willingness to learn new things.',
  },
  {
    q: 'What tools or software will my child need?',
    a: "Just a laptop or desktop with a stable internet connection. Everything runs in the browser — no software installation needed. We'll share detailed setup instructions before the first session.",
  },
  {
    q: 'How are the online classes conducted?',
    a: 'Live on Zoom with small batches of 12-15 kids. Every session is interactive — students code along with the instructor, work on activities, and get their questions answered in real time.',
  },
  {
    q: 'Will my child receive a certificate after the workshop?',
    a: 'Yes! Every child who completes all sessions and presents their capstone project receives a digital certificate of completion that can be shared on their portfolio.',
  },
  {
    q: 'What is the refund policy if we need to cancel?',
    a: 'Full refund if you cancel at least 5 days before the start date. After the workshop begins, we offer credit toward a future batch instead of a cash refund.',
  },
]

export default function FAQ() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28 bg-white dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">

        {/* heading */}
        <div className="text-center mb-14">
          <p className="text-primary dark:text-primary-light font-bold text-xs tracking-[0.2em] uppercase mb-4">
            Got Questions?
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-5" />
        </div>

        {/* questions */}
        <div className="space-y-5">
          {faqs.map((faq, i) => {
            const isOpen = activeIdx === i
            return (
              <div
                key={i}
                className={`rounded-2xl border-2 transition-all duration-200 ${
                  isOpen
                    ? 'border-primary/25 dark:border-primary/30 bg-primary/[0.02] dark:bg-primary/5'
                    : 'border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800/50'
                }`}
              >
                <button
                  onClick={() => setActiveIdx(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-8 py-6 gap-6 text-left"
                >
                  <span className="text-[15px] font-semibold text-gray-900 dark:text-white leading-relaxed">
                    {faq.q}
                  </span>
                  <span className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all duration-300 ${
                    isOpen
                      ? 'bg-primary/10 dark:bg-primary/15 rotate-180'
                      : 'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    <HiChevronDown size={16} className={`${isOpen ? 'text-primary dark:text-primary-light' : 'text-gray-400 dark:text-gray-500'}`} />
                  </span>
                </button>

                <div className={`faq-body ${isOpen ? 'expanded' : ''}`}>
                  <div>
                    <div className="px-8 pb-7">
                      <p className="text-sm text-gray-500 dark:text-gray-400 leading-[1.8] text-center">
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

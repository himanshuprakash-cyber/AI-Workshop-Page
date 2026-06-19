import { useState } from 'react'
import { HiChevronDown } from 'react-icons/hi2'

const faqs = [
  {
    question: 'Does my child need previous coding experience?',
    answer:
      'No. The workshop is beginner-friendly and starts with simple logic before moving into AI ideas, robotics behavior, and project work.',
  },
  {
    question: 'What device is required for the online workshop?',
    answer:
      'A laptop or desktop with a stable internet connection is recommended. We use browser-friendly tools and share setup instructions before the first class.',
  },
  {
    question: 'How many students are in one batch?',
    answer:
      'Batches are kept small so children can ask questions, share their screens when needed, and get individual attention from the instructor.',
  },
  {
    question: 'Will students receive a certificate?',
    answer:
      'Yes. Students who complete the workshop and submit the final capstone project receive a digital certificate of completion.',
  },
]

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase text-primary">FAQ</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">
            Questions parents usually ask
          </h2>
          <div className="section-title-bar mx-auto mt-5" />
        </div>

        <div className="mt-11 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index
            const panelId = `faq-panel-${index}`

            return (
              <article
                key={faq.question}
                className={`rounded-lg border-2 bg-[#fffdf7] transition ${
                  isOpen ? 'border-primary shadow-[0_7px_0_#e7ddff]' : 'border-[#efe7dc]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className="text-lg font-black text-ink">{faq.question}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-primary transition ${isOpen ? 'rotate-180' : ''}`}>
                    <HiChevronDown size={19} aria-hidden="true" />
                  </span>
                </button>

                <div id={panelId} className={`faq-body ${isOpen ? 'expanded' : ''}`}>
                  <div>
                    <p className="px-5 pb-5 font-semibold text-slate-600 sm:px-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

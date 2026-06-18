import { HiOutlineCheckCircle } from 'react-icons/hi2'

const outcomes = [
  {
    title: 'Introduction to AI Concepts',
    desc: 'Kids will understand what artificial intelligence is, how machines learn, and where AI is used in everyday life.',
  },
  {
    title: 'Hands-on Robot Building',
    desc: 'Using virtual simulators, students will design and program simple robots that follow instructions and respond to their environment.',
  },
  {
    title: 'Block-Based & Python Coding',
    desc: 'Starting with Scratch and progressing to basic Python, children will learn programming logic, loops, and conditionals.',
  },
  {
    title: 'Problem Solving & Logical Thinking',
    desc: 'Through challenges and mini-projects, kids develop computational thinking skills they can apply across all subjects.',
  },
  {
    title: 'Build a Final Capstone Project',
    desc: 'Each participant creates their own AI-powered project by the end of the workshop — something they can showcase proudly.',
  },
  {
    title: 'Teamwork & Presentation Skills',
    desc: 'Working in groups and presenting their work helps kids build confidence and collaboration skills early on.',
  },
]

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="py-24 bg-gray-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* section heading */}
        <div className="text-center mb-16">
          <p className="text-primary dark:text-primary-light font-semibold text-sm tracking-widest uppercase mb-3">
            What Your Child Will Learn
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Poppins' }}>
            Learning Outcomes
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-5" />
        </div>

        {/* outcome cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {outcomes.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-800 rounded-2xl p-7 border border-gray-100 dark:border-slate-700 hover:border-primary/20 dark:hover:border-primary/30 hover:shadow-xl hover:shadow-gray-100/50 dark:hover:shadow-black/20 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 mt-0.5 w-8 h-8 rounded-lg bg-primary/10 dark:bg-primary/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <HiOutlineCheckCircle className="w-[18px] h-[18px] text-primary dark:text-primary-light" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-[15px]" style={{ fontFamily: 'Poppins' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

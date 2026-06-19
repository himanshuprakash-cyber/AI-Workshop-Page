import { HiOutlineCheckCircle } from 'react-icons/hi2'

const outcomes = [
  {
    title: 'Introduction to AI Concepts',
    desc: 'Understand what AI is, how machines learn, and where artificial intelligence shows up in everyday life.',
  },
  {
    title: 'Hands-on Robot Building',
    desc: 'Design and program robots using virtual simulators that respond to commands and their environment.',
  },
  {
    title: 'Block-Based & Python Coding',
    desc: 'Start with Scratch, progress to Python. Learn loops, conditionals, and real programming logic.',
  },
  {
    title: 'Problem Solving & Critical Thinking',
    desc: 'Build computational thinking skills through challenges and mini-projects that apply across subjects.',
  },
  {
    title: 'Build a Final Capstone Project',
    desc: 'Create an AI-powered project to showcase — a tangible result your child can be proud of.',
  },
  {
    title: 'Teamwork & Presentation Skills',
    desc: 'Collaborate in groups and present work to build confidence and communication skills early.',
  },
]

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="py-28 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* heading */}
        <div className="text-center mb-14">
          <p className="text-primary dark:text-primary-light font-bold text-xs tracking-[0.2em] uppercase mb-4">
            What Your Child Will Learn
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
            Learning Outcomes
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-5" />
        </div>

        {/* cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((o, i) => (
            <div
              key={i}
              className="group bg-white dark:bg-gray-800/60 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 hover:border-primary/15 dark:hover:border-primary/20 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/8 dark:bg-primary/12 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <HiOutlineCheckCircle className="w-5 h-5 text-primary dark:text-primary-light" />
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white mb-3">
                {o.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {o.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

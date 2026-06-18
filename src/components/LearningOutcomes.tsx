import { HiOutlineCheckCircle } from 'react-icons/hi2'

const outcomes = [
  {
    title: 'Introduction to AI Concepts',
    desc: 'Kids will understand what artificial intelligence is, how machines learn, and where AI is used in everyday life.',
  },
  {
    title: 'Hands-on Robot Building',
    desc: 'Using virtual simulators, students will design and program simple robots that can follow instructions and respond to their environment.',
  },
  {
    title: 'Block-Based & Python Coding',
    desc: 'Starting with Scratch and progressing to basic Python, children will learn programming logic, loops, and conditionals.',
  },
  {
    title: 'Problem Solving & Logical Thinking',
    desc: 'Through challenges and mini-projects, kids will develop computational thinking skills they can use across subjects.',
  },
  {
    title: 'Build a Final Capstone Project',
    desc: 'Each participant will create their own AI-powered project by the end of the workshop — something they can showcase proudly.',
  },
  {
    title: 'Teamwork & Presentation Skills',
    desc: 'Working in groups and presenting their work helps kids build confidence and collaboration skills early on.',
  },
]

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="py-20 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* section header */}
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-2">
            What Your Child Will Learn
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: 'Poppins' }}>
            Learning Outcomes
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-purple-500 rounded-full mx-auto mt-4" />
        </div>

        {/* outcome cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 mt-1">
                  <HiOutlineCheckCircle className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Poppins' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

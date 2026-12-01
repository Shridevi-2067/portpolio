import { Code2, Layout, Server, Database, Wrench, Info } from 'lucide-react'
import { skills } from '../data.js'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'

const ICON_MAP = { Code2, Layout, Server, Database, Wrench }

const levelColors = {
  Intermediate: 'bg-purple-500/10 border-purple-500/25 text-purple-300',
  Beginner:     'bg-blue-500/10 border-blue-500/25 text-blue-300',
  Placeholder:  'bg-white/5 border-white/10 text-slate-500 border-dashed italic',
}

export default function Skills() {
  const ref = useScrollAnimation()

  return (
    <section id="skills" className="py-28 bg-[#0f0f1a]" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 aos-item">
          <span className="section-tag">What I Work With</span>
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-14 h-0.5 gradient-bg mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {skills.map((cat) => {
            const Icon = ICON_MAP[cat.icon] ?? Code2
            return (
              <div key={cat.id} className="card aos-item">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center
                    bg-purple-500/10 border border-purple-500/20 text-purple-400 flex-shrink-0">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-bold text-white text-[0.95rem]">{cat.category}</h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill.name}
                      className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-200
                        hover:-translate-y-0.5 cursor-default
                        ${levelColors[skill.level] ?? levelColors.Beginner}`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Note */}
        <p className="flex items-center justify-center gap-2 text-sm text-slate-500 italic aos-item">
          <Info size={15} className="text-blue-400 flex-shrink-0" />
          Skills are updated continuously. Dashed borders mark areas I am actively learning.
        </p>
      </div>
    </section>
  )
}

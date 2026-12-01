import { GraduationCap, BookOpen, School, MapPin } from 'lucide-react'
import { education } from '../data.js'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'

const ICONS = [GraduationCap, BookOpen, School]

export default function Education() {
  const ref = useScrollAnimation()

  return (
    <section id="education" className="py-28" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 aos-item">
          <span className="section-tag">Academic Journey</span>
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
          <div className="w-14 h-0.5 gradient-bg mx-auto rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative pl-10">
          {/* Vertical line */}
          <div
            className="absolute left-3 top-0 bottom-0 w-0.5 rounded-full"
            style={{ background: 'linear-gradient(to bottom, #8b5cf6, #3b82f6, transparent)' }}
          />

          {education.map((edu, idx) => {
            const Icon = ICONS[idx] ?? GraduationCap
            return (
              <div key={edu.id} className="relative mb-10 last:mb-0 aos-item">
                {/* Dot */}
                <div
                  className="absolute -left-[26px] top-7 w-3.5 h-3.5 rounded-full gradient-bg
                    border-2 border-[#0a0a0f] shadow-[0_0_12px_rgba(139,92,246,0.6)]"
                />

                {/* Card */}
                <div className="card">
                  {/* Card header */}
                  <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center
                        bg-purple-500/10 border border-purple-500/20 text-purple-400 flex-shrink-0">
                        <Icon size={19} />
                      </div>
                      <span className="font-mono text-sm text-slate-500">{edu.period}</span>
                    </div>
                    <span
                      className={`text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full
                        ${edu.status === 'Ongoing'
                          ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30'
                          : 'bg-green-500/10 text-green-400 border border-green-500/25'}`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="text-purple-400 font-medium mb-1">{edu.institution}</p>

                  <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-4">
                    <MapPin size={13} />
                    {edu.location}
                  </div>

                  {/* Stats pills */}
                  <div className="flex flex-wrap gap-2">
                    {edu.cgpa && (
                      <span className="text-xs px-3 py-1.5 rounded-full
                        bg-purple-500/10 border border-purple-500/20 text-slate-300">
                        <strong className="text-white mr-1">CGPA</strong>{edu.cgpa}
                      </span>
                    )}
                    {edu.percentage && (
                      <span className="text-xs px-3 py-1.5 rounded-full
                        bg-purple-500/10 border border-purple-500/20 text-slate-300">
                        <strong className="text-white mr-1">Percentage</strong>{edu.percentage}
                      </span>
                    )}
                    {edu.year && (
                      <span className="text-xs px-3 py-1.5 rounded-full
                        bg-purple-500/10 border border-purple-500/20 text-slate-300">
                        <strong className="text-white mr-1">Year</strong>{edu.year}
                      </span>
                    )}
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

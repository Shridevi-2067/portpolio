import { Download, GraduationCap, Star, Globe, Trophy } from 'lucide-react'
import { personal } from '../data.js'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'

const highlights = [
  { icon: GraduationCap, label: 'B.E. CSE', sub: 'PESITM, Shivamogga' },
  { icon: Star,          label: '9.11 CGPA', sub: 'Academic Excellence' },
  { icon: Globe,         label: '3 Languages', sub: 'English · Kannada · Hindi' },
  { icon: Trophy,        label: 'Hackathons', sub: 'SIH & College Level' },
]

export default function About() {
  const ref = useScrollAnimation()

  return (
    <section id="about" className="py-28 bg-[#0f0f1a]" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 aos-item">
          <span className="section-tag">Get to Know Me</span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-14 h-0.5 gradient-bg mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-14 items-start">

          {/* Avatar column */}
          <div className="flex flex-col items-center gap-5 aos-item">
            {/* Avatar ring */}
            <div className="relative">
              <div
                className="absolute -inset-1 rounded-full opacity-60 animate-spin-slow"
                style={{
                  background: 'conic-gradient(from 0deg, #8b5cf6, #3b82f6, #8b5cf6)',
                  filter: 'blur(2px)',
                }}
              />
              <div
                className="relative w-[180px] h-[180px] rounded-full overflow-hidden border-2 border-purple-500/30
                  bg-gradient-to-br from-indigo-950 to-slate-900 flex items-center justify-center"
              >
                <img
                  src={personal.profilePhoto}
                  alt={personal.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                />
                <div className="hidden absolute inset-0 items-center justify-center font-mono font-black text-3xl gradient-text">
                  SKB
                </div>
              </div>
            </div>

            {/* Status pill */}
            <div className="flex items-center gap-2 text-sm text-slate-400 glass rounded-full px-4 py-2">
              <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse-slow" />
              CSE Undergrad · 2nd Year
            </div>

            {/* Download resume */}
            <a
              href={personal.resumeFile}
              download="Shridevi_Krishna_Badiger_Resume.pdf"
              className="btn-secondary text-sm w-full justify-center"
            >
              <Download size={15} /> Download Resume
            </a>
          </div>

          {/* Text + highlights */}
          <div className="aos-item">
            {personal.about.map((para, i) => (
              <p key={i} className="text-slate-400 leading-relaxed mb-5 text-[0.97rem]">
                {para.split(/(9\.11\/10|P\.E\.S\. Institute of Technology and Management|Shivamogga)/g).map((part, j) =>
                  ['9.11/10', 'P.E.S. Institute of Technology and Management', 'Shivamogga'].includes(part)
                    ? <strong key={j} className="text-white font-semibold">{part}</strong>
                    : part
                )}
              </p>
            ))}

            {/* Highlight cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
              {highlights.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="card flex flex-col items-center text-center gap-2 py-5 cursor-default"
                >
                  <Icon size={22} className="text-purple-400 flex-shrink-0" />
                  <strong className="text-sm font-bold text-white">{label}</strong>
                  <span className="text-xs text-slate-500">{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

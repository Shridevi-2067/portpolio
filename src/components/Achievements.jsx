import { Zap, Star, FileBadge, Trophy, Users, Award, BookMarked, PlusCircle } from 'lucide-react'
import { achievements } from '../data.js'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'

const colorMap = {
  purple: {
    icon: 'bg-purple-500/12 border-purple-500/25 text-purple-400',
    badge: 'bg-purple-500/10 border-purple-500/25 text-purple-400',
  },
  blue: {
    icon: 'bg-blue-500/12 border-blue-500/25 text-blue-400',
    badge: 'bg-blue-500/10 border-blue-500/25 text-blue-400',
  },
  yellow: {
    icon: 'bg-yellow-500/10 border-yellow-500/25 text-yellow-400',
    badge: 'bg-yellow-500/10 border-yellow-500/25 text-yellow-400',
  },
}

function AchCard({ icon: Icon, title, badge, description, color = 'purple', placeholder = false }) {
  const c = colorMap[color]
  return (
    <div className={`card flex gap-5 ${placeholder ? 'opacity-55 hover:opacity-80' : ''}`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${c.icon}`}>
        <Icon size={20} />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-white mb-1.5">{title}</h4>
        <p className="text-sm text-slate-400 leading-relaxed mb-3">{description}</p>
        {badge && (
          <span className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${c.badge}`}>
            {badge}
          </span>
        )}
      </div>
    </div>
  )
}

function BlockTitle({ icon: Icon, label }) {
  return (
    <h3 className="flex items-center gap-2.5 text-lg font-bold text-white mb-5 pb-3 border-b border-purple-900/30">
      <Icon size={18} className="text-purple-400" />
      {label}
    </h3>
  )
}

export default function Achievements() {
  const ref = useScrollAnimation()
  const noCerts = achievements.certificates.length === 0

  return (
    <section id="achievements" className="py-28" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 aos-item">
          <span className="section-tag">Milestones & Recognition</span>
          <h2 className="section-title">
            Hackathons &amp; <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-14 h-0.5 gradient-bg mx-auto rounded-full" />
        </div>

        <div className="space-y-14">

          {/* Hackathons */}
          <div className="aos-item">
            <BlockTitle icon={Zap} label="Hackathons" />
            <div className="grid sm:grid-cols-2 gap-5">
              {achievements.hackathons.map(h => (
                <AchCard
                  key={h.id}
                  icon={h.id === 'h1' ? Trophy : Users}
                  title={h.title}
                  badge={h.level}
                  description={h.description}
                  color={h.color}
                />
              ))}
            </div>
          </div>

          {/* Academic */}
          <div className="aos-item">
            <BlockTitle icon={Star} label="Academic Achievements" />
            <div className="grid sm:grid-cols-2 gap-5">
              {achievements.academic.map(a => (
                <AchCard
                  key={a.id}
                  icon={a.id === 'a1' ? Award : BookMarked}
                  title={a.title}
                  badge={a.badge}
                  description={a.description}
                  color={a.color}
                />
              ))}
            </div>
          </div>

          {/* Certificates */}
          <div className="aos-item">
            <BlockTitle icon={FileBadge} label="Workshops, Certificates & Awards" />
            <div className="grid sm:grid-cols-2 gap-5">
              {achievements.certificates.map(c => (
                <AchCard
                  key={c.id}
                  icon={FileBadge}
                  title={c.title}
                  badge={c.issuer}
                  description={`Issued: ${c.date}`}
                  color="blue"
                />
              ))}

              {/* Always show at least one placeholder if empty */}
              {noCerts && (
                <>
                  <AchCard
                    icon={PlusCircle}
                    title="Add Your Certificate or Workshop"
                    badge="Add Details"
                    description="Update src/data.js → achievements.certificates to add any workshop, online course certificate, or award you have received."
                    color="purple"
                    placeholder
                  />
                  <AchCard
                    icon={PlusCircle}
                    title="More Achievements Coming"
                    badge="Add Details"
                    description="Add club memberships, technical fest participations, volunteer activities or other noteworthy achievements in src/data.js."
                    color="blue"
                    placeholder
                  />
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

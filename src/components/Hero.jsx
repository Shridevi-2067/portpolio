import { Github, Linkedin, Mail, Download, ChevronDown, Eye } from 'lucide-react'
import { personal } from '../data.js'
import { useTypewriter } from '../hooks/useTypewriter.js'

export default function Hero() {
  const typedText = useTypewriter()

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-[70px] overflow-hidden"
    >
      {/* ── Background decorations ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(139,92,246,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,.5) 1px,transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        {/* Orbs */}
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.13] animate-float"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)', filter: 'blur(90px)' }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-[0.12] animate-float-slow"
          style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)', filter: 'blur(90px)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full py-20">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-12">

          {/* ── Left: Text content ── */}
          <div className="flex-1 text-center lg:text-left">

            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-purple-400
                bg-purple-500/10 border border-purple-500/25 mb-6"
              style={{ animationDelay: '0ms' }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80] animate-pulse-slow" />
              Available for Opportunities
            </div>

            {/* Name */}
            <h1 className="font-black leading-[1.08] mb-4" style={{ fontSize: 'clamp(2.6rem,7vw,5rem)' }}>
              <span className="block text-white">Hi, I'm</span>
              <span className="block gradient-text">{personal.name}</span>
            </h1>

            {/* Typewriter role */}
            <div className="font-mono text-lg md:text-xl text-slate-400 mb-5 min-h-[2em]">
              <span className="text-purple-400">{typedText}</span>
              <span className="animate-blink text-purple-400 font-light">|</span>
            </div>

            {/* Introduction */}
            <p className="text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10 text-[1rem]">
              {personal.heroIntro}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              <a href="#projects" className="btn-primary text-sm">
                <Eye size={16} /> View Projects
              </a>
              <a
                href={personal.resumeFile}
                download="Shridevi_Krishna_Badiger_Resume.pdf"
                className="btn-primary text-sm"
              >
                <Download size={16} /> Download Resume
              </a>
              <a href="#contact" className="btn-secondary text-sm">
                <Mail size={16} /> Contact Me
              </a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full glass text-slate-400
                  hover:text-purple-400 hover:border-purple-500/50 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personal.linkedin}
                className="w-11 h-11 flex items-center justify-center rounded-full glass text-slate-400
                  hover:text-blue-400 hover:border-blue-500/50 transition-all duration-200
                  opacity-50 cursor-not-allowed"
                aria-label="LinkedIn (coming soon)"
                title="LinkedIn – add your URL in src/data.js"
                onClick={e => personal.linkedin === '#' && e.preventDefault()}
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="w-11 h-11 flex items-center justify-center rounded-full glass text-slate-400
                  hover:text-pink-400 hover:border-pink-500/50 transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* ── Right: Profile Photo ── */}
          <div className="flex-shrink-0 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Spinning gradient ring */}
              <div
                className="absolute -inset-1 rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-500 animate-spin-slow"
                style={{
                  background: 'conic-gradient(from 0deg, #8b5cf6, #3b82f6, #ec4899, #8b5cf6)',
                  filter: 'blur(2px)',
                }}
              />
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-full opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)', filter: 'blur(24px)' }}
              />
              {/* Photo frame */}
              <div
                className="relative w-[260px] h-[260px] md:w-[300px] md:h-[300px] lg:w-[340px] lg:h-[340px]
                  rounded-full overflow-hidden border-2 border-purple-500/30 bg-[#1e1b4b]
                  flex items-center justify-center"
              >
                <img
                  src={personal.profilePhoto}
                  alt={`${personal.name} – profile photo`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Show initials if photo not found
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                {/* Fallback: initials */}
                <div
                  className="hidden absolute inset-0 items-center justify-center font-mono font-black text-5xl gradient-text"
                >
                  SKB
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-purple-400 transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={26} className="animate-bounce" />
      </a>
    </section>
  )
}

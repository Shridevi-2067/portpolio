import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import { personal } from '../data.js'

const NAV_LINKS = [
  ['Home', '#home'], ['About', '#about'], ['Education', '#education'],
  ['Skills', '#skills'], ['Projects', '#projects'], ['Achievements', '#achievements'], ['Contact', '#contact'],
]

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-purple-900/20 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-[1fr_auto_auto] gap-10 mb-10 items-start">

          {/* Brand */}
          <div>
            <span className="font-mono font-bold text-xl text-white">
              <span className="text-purple-500">&lt;</span>SKB<span className="text-purple-500">/&gt;</span>
            </span>
            <p className="text-slate-500 text-sm mt-3 max-w-[240px] leading-relaxed">
              Building tomorrow's solutions, one line of code at a time.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm text-slate-500 hover:text-purple-400 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-purple-400 transition-colors"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={personal.linkedin === '#' ? undefined : personal.linkedin}
              className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-blue-400 transition-colors
                opacity-50 cursor-not-allowed"
              title="Add your LinkedIn URL in src/data.js"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-pink-400 transition-colors"
            >
              <Mail size={16} /> Email
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-purple-900/20 pt-6 flex flex-wrap justify-between items-center gap-3
          text-xs text-slate-600">
          <p>
            Designed &amp; built by{' '}
            <span className="gradient-text font-semibold">{personal.name}</span>
          </p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="text-pink-500 fill-pink-500" /> &nbsp;·&nbsp; © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}

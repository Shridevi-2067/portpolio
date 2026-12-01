import { useState } from 'react'
import { Mail, Github, Linkedin, Send, AlertCircle } from 'lucide-react'
import { personal } from '../data.js'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'

function ContactLink({ icon: Icon, label, value, href, colorClass, disabled }) {
  return (
    <a
      href={disabled ? undefined : href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      className={`flex items-center gap-4 p-5 card glass-hover
        ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
    >
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center border flex-shrink-0 ${colorClass}`}>
        <Icon size={19} />
      </div>
      <div>
        <p className="font-semibold text-white text-sm">{label}</p>
        <p className="text-slate-500 text-xs mt-0.5">{value}</p>
      </div>
    </a>
  )
}

export default function Contact() {
  const ref = useScrollAnimation()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors]   = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required.'
    if (!form.email.trim())   e.email   = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.message.trim()) e.message = 'Message is required.'
    return e
  }

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErrors(er => ({ ...er, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    // ── To make this form actually send emails:
    // 1. Sign up at https://formspree.io (free)
    // 2. Create a form → copy your endpoint URL
    // 3. Replace the fetch URL below with your Formspree endpoint
    // 4. Uncomment the fetch block
    // ──────────────────────────────────────────
    // fetch('https://formspree.io/f/YOUR_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(form),
    // })
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-28 bg-[#0f0f1a]" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 aos-item">
          <span className="section-tag">Let's Connect</span>
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-14 h-0.5 gradient-bg mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 items-start">

          {/* Left: info */}
          <div className="space-y-5 aos-item">
            <p className="text-slate-400 leading-relaxed mb-6">
              I am always open to discussing new opportunities, collaborations, project ideas
              or just having a conversation about technology. Feel free to reach out!
            </p>

            <ContactLink
              icon={Mail}
              label="Email"
              value={personal.email}
              href={`mailto:${personal.email}`}
              colorClass="bg-pink-500/10 border-pink-500/20 text-pink-400"
            />
            <ContactLink
              icon={Github}
              label="GitHub"
              value="github.com/Shridevi-2067"
              href={personal.github}
              colorClass="bg-white/[0.06] border-white/10 text-white"
            />
            <ContactLink
              icon={Linkedin}
              label="LinkedIn"
              value="Profile coming soon – add your URL in src/data.js"
              href={personal.linkedin}
              colorClass="bg-blue-500/10 border-blue-500/20 text-blue-400"
              disabled={personal.linkedin === '#'}
            />

            {/* Info note */}
            <div className="flex gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/15 mt-4">
              <AlertCircle size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-200/70 leading-relaxed">
                The contact form UI is complete. To make it send real emails, connect it to{' '}
                <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" className="underline">
                  Formspree
                </a>{' '}
                (free) — instructions are in <code className="font-mono">Contact.jsx</code>.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="card aos-item">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4">
                  <Send size={22} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Noted!</h3>
                <p className="text-slate-400 text-sm mb-6">
                  Thank you! Connect the form to Formspree so messages actually reach your inbox.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary text-sm"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-wide">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm
                      placeholder-slate-600 outline-none transition-all duration-200
                      focus:border-purple-500 focus:bg-purple-500/5 focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)]
                      ${errors.name ? 'border-red-500/60' : 'border-purple-900/25'}`}
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-wide">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm
                      placeholder-slate-600 outline-none transition-all duration-200
                      focus:border-purple-500 focus:bg-purple-500/5 focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)]
                      ${errors.email ? 'border-red-500/60' : 'border-purple-900/25'}`}
                  />
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-wide">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="What would you like to discuss?"
                    className={`w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm
                      placeholder-slate-600 outline-none transition-all duration-200 resize-y
                      focus:border-purple-500 focus:bg-purple-500/5 focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)]
                      ${errors.message ? 'border-red-500/60' : 'border-purple-900/25'}`}
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  <Send size={15} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

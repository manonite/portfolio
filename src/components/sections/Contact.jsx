import { useState } from 'react'
import { motion } from 'framer-motion'
import TerminalCard from '../ui/TerminalCard'
import SectionLabel from '../ui/SectionLabel'
import { revealVariant } from '../../utils/motion'

const channels = [
  {
    label: 'Email',
    value: 'manonidh18@gmail.com',
    href: 'mailto:manonidh18@gmail.com',
    icon: (
      <path
        d="M3 6.5C3 5.67 3.67 5 4.5 5H19.5C20.33 5 21 5.67 21 6.5V17.5C21 18.33 20.33 19 19.5 19H4.5C3.67 19 3 18.33 3 17.5V6.5ZM5.03 7L12 12.25L18.97 7H5.03ZM19 8.26L12.6 13.08C12.24 13.35 11.76 13.35 11.4 13.08L5 8.26V17H19V8.26Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/manonidhalle',
    href: 'https://linkedin.com/in/manonidhalle',
    icon: (
      <path
        d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.17 3.5 3.3 4.38 3.3 5.46C3.3 6.54 4.17 7.42 5.25 7.42C6.33 7.42 7.2 6.54 7.2 5.46C7.2 4.38 6.33 3.5 5.25 3.5ZM20.7 13.2C20.7 9.92 18.95 8.4 16.61 8.4C14.72 8.4 13.87 9.45 13.4 10.18V8.5H10.16C10.2 9.61 10.16 19.5 10.16 19.5H13.4V13.36C13.4 13.03 13.42 12.7 13.52 12.47C13.79 11.81 14.4 11.13 15.44 11.13C16.8 11.13 17.34 12.16 17.34 13.68V19.5H20.58V13.2H20.7Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/manonite',
    href: 'https://github.com/manonite',
    icon: (
      <path
        d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.03 9.52 21.71 9.52 21.43C9.52 21.17 9.51 20.3 9.5 19.28C6.73 19.9 6.14 17.92 6.14 17.92C5.68 16.71 5.03 16.39 5.03 16.39C4.12 15.75 5.1 15.77 5.1 15.77C6.1 15.84 6.63 16.83 6.63 16.83C7.53 18.4 8.97 17.95 9.54 17.68C9.63 17.02 9.89 16.57 10.18 16.31C7.97 16.05 5.64 15.18 5.64 11.31C5.64 10.2 6.03 9.29 6.67 8.57C6.57 8.31 6.22 7.25 6.77 5.82C6.77 5.82 7.61 5.54 9.52 6.89C10.32 6.66 11.18 6.55 12.04 6.55C12.9 6.55 13.76 6.66 14.56 6.89C16.47 5.54 17.31 5.82 17.31 5.82C17.86 7.25 17.51 8.31 17.41 8.57C18.05 9.29 18.44 10.2 18.44 11.31C18.44 15.19 16.1 16.04 13.88 16.3C14.25 16.63 14.58 17.28 14.58 18.28C14.58 19.72 14.57 20.98 14.57 21.43C14.57 21.71 14.75 22.03 15.25 21.93C19.22 20.58 22.09 16.75 22.09 12.23C22.09 6.58 17.61 2 12 2Z"
        fill="currentColor"
      />
    ),
  },
]

function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    window.setTimeout(() => setSent(false), 2500)
  }

  return (
    <section id="contact" className="section-shell scroll-mt-24">
      <motion.div
        variants={revealVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-2"
      >
        <div>
          <SectionLabel index="04" text="OPEN CHANNEL" />
          <h2 className="section-title">
            CONTACT
            <br />
            <span className="accent">NODE</span>
          </h2>

          <div className="mb-8 space-y-6 text-[0.84rem] leading-8 text-pale-slate-300">
            <p>
              Building something ambitious? I am available for engineering roles where system design,
              product thinking, and execution quality matter.
            </p>
            <p>
              Share context, goals, and constraints. I will reply with clear next steps and practical
              timelines.
            </p>
          </div>

          <div className="space-y-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="interactive-target group relative flex items-center gap-3 overflow-hidden border border-pale-slate-800 bg-pale-slate-900 p-3 transition-colors hover:border-neon-ice-500/20"
              >
                <span className="flex h-8 w-8 items-center justify-center bg-pale-slate-800 text-neon-ice-500">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    {channel.icon}
                  </svg>
                </span>
                <span className="text-[0.64rem] uppercase tracking-[0.14em] text-pale-slate-500">
                  {channel.label}
                </span>
                <span className="ml-auto text-[0.67rem] uppercase tracking-[0.1em] text-pale-slate-300">
                  {channel.value}
                </span>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-neon-ice-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>

        <TerminalCard tone="red" filename="contact.request">
          <form className="space-y-3" onSubmit={handleSubmit}>
            <label className="block text-[0.62rem] uppercase tracking-[0.18em] text-pale-slate-500">
              // your name
            </label>
            <input
              type="text"
              required
              placeholder="Mano"
              className="w-full border border-pale-slate-800 bg-pale-slate-900 px-3 py-2 text-[0.75rem] text-pale-slate-200 placeholder:text-pale-slate-700 focus:border-neon-ice-500 focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,217,0.22)]"
            />

            <label className="block text-[0.62rem] uppercase tracking-[0.18em] text-pale-slate-500">
              // email address
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border border-pale-slate-800 bg-pale-slate-900 px-3 py-2 text-[0.75rem] text-pale-slate-200 placeholder:text-pale-slate-700 focus:border-neon-ice-500 focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,217,0.22)]"
            />

            <label className="block text-[0.62rem] uppercase tracking-[0.18em] text-pale-slate-500">
              // subject
            </label>
            <input
              type="text"
              required
              placeholder="project brief"
              className="w-full border border-pale-slate-800 bg-pale-slate-900 px-3 py-2 text-[0.75rem] text-pale-slate-200 placeholder:text-pale-slate-700 focus:border-neon-ice-500 focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,217,0.22)]"
            />

            <label className="block text-[0.62rem] uppercase tracking-[0.18em] text-pale-slate-500">
              // message
            </label>
            <textarea
              required
              placeholder="tell me about your scope and constraints"
              className="min-h-[110px] w-full resize-y border border-pale-slate-800 bg-pale-slate-900 px-3 py-2 text-[0.75rem] text-pale-slate-200 placeholder:text-pale-slate-700 focus:border-neon-ice-500 focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,217,0.22)]"
            />

            <button type="submit" className="btn-primary interactive-target mt-3 w-full">
              {sent ? 'MESSAGE_SENT ✓' : 'Transmit Message'}
            </button>
          </form>
        </TerminalCard>
      </motion.div>
    </section>
  )
}

export default Contact

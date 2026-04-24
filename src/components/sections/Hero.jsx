import { motion } from 'framer-motion'
import { containerVariant, revealVariant } from '../../utils/motion'

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/manonite',
    icon: (
      <path
        d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.03 9.52 21.71 9.52 21.43C9.52 21.17 9.51 20.3 9.5 19.28C6.73 19.9 6.14 17.92 6.14 17.92C5.68 16.71 5.03 16.39 5.03 16.39C4.12 15.75 5.1 15.77 5.1 15.77C6.1 15.84 6.63 16.83 6.63 16.83C7.53 18.4 8.97 17.95 9.54 17.68C9.63 17.02 9.89 16.57 10.18 16.31C7.97 16.05 5.64 15.18 5.64 11.31C5.64 10.2 6.03 9.29 6.67 8.57C6.57 8.31 6.22 7.25 6.77 5.82C6.77 5.82 7.61 5.54 9.52 6.89C10.32 6.66 11.18 6.55 12.04 6.55C12.9 6.55 13.76 6.66 14.56 6.89C16.47 5.54 17.31 5.82 17.31 5.82C17.86 7.25 17.51 8.31 17.41 8.57C18.05 9.29 18.44 10.2 18.44 11.31C18.44 15.19 16.1 16.04 13.88 16.3C14.25 16.63 14.58 17.28 14.58 18.28C14.58 19.72 14.57 20.98 14.57 21.43C14.57 21.71 14.75 22.03 15.25 21.93C19.22 20.58 22.09 16.75 22.09 12.23C22.09 6.58 17.61 2 12 2Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/manonidh-alle/',
    icon: (
      <path
        d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.17 3.5 3.3 4.38 3.3 5.46C3.3 6.54 4.17 7.42 5.25 7.42C6.33 7.42 7.2 6.54 7.2 5.46C7.2 4.38 6.33 3.5 5.25 3.5ZM20.7 13.2C20.7 9.92 18.95 8.4 16.61 8.4C14.72 8.4 13.87 9.45 13.4 10.18V8.5H10.16C10.2 9.61 10.16 19.5 10.16 19.5H13.4V13.36C13.4 13.03 13.42 12.7 13.52 12.47C13.79 11.81 14.4 11.13 15.44 11.13C16.8 11.13 17.34 12.16 17.34 13.68V19.5H20.58V13.2H20.7Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/manonite/',
    icon: (
      <path
        d="M13.98 4.52L18.52 9.06L16.95 10.62L12.41 6.08L13.98 4.52ZM9.23 9.27L14.77 14.81L13.2 16.38L7.66 10.84L9.23 9.27ZM5 13.5H11V15.75H5V13.5ZM14 13.5H19V15.75H14V13.5Z"
        fill="currentColor"
      />
    ),
  },
  {
    label: 'Email',
    href: 'mailto:manonidh18@gmail.com',
    icon: (
      <path
        d="M3 6.5C3 5.67 3.67 5 4.5 5H19.5C20.33 5 21 5.67 21 6.5V17.5C21 18.33 20.33 19 19.5 19H4.5C3.67 19 3 18.33 3 17.5V6.5ZM5.03 7L12 12.25L18.97 7H5.03ZM19 8.26L12.6 13.08C12.24 13.35 11.76 13.35 11.4 13.08L5 8.26V17H19V8.26Z"
        fill="currentColor"
      />
    ),
  },
]

const stats = [
  { value: '3+', label: 'yrs experience' },
  { value: '2+', label: 'projects shipped' },
  { value: '11', label: 'problems solved' },
]

function StatBlock({ value, label }) {
  const baseValue = value.replace('+', '')
  const plus = value.includes('+')

  return (
    <div>
      <p className="font-display text-4xl font-black leading-none text-pale-slate-100">
        {baseValue}
        {plus && <span className="text-neon-ice-500">+</span>}
      </p>
      <p className="mt-2 text-[0.64rem] uppercase tracking-[0.2em] text-pale-slate-500">{label}</p>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20 md:px-10">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,255,217,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,217,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(circle at center, black 20%, transparent 80%)',
        }}
      />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,38,68,0.1)_0%,rgba(217,38,68,0)_70%)]" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,255,217,0.07)_0%,rgba(0,255,217,0)_70%)]" />

      <motion.div
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 mx-auto w-full max-w-[1200px]"
      >
        <motion.div variants={revealVariant} className="max-w-[900px]">
          <div className="mb-8 flex items-center gap-4">
            {/* <p className="text-[0.66rem] uppercase tracking-[0.28em] text-neon-ice-500">
              SYS_ONLINE // PORTFOLIO v2.4.1
            </p> */}
            <span
              className="h-px w-16 bg-neon-ice-500"
              style={{ boxShadow: '0 0 10px rgba(0,255,217,0.45)' }}
            />
          </div>

          <h1 className="mb-6 font-display text-[clamp(3rem,9vw,6.5rem)] font-black uppercase leading-[0.94]">
            <span className="block text-pale-slate-100">Manonidh</span>
            <span
              className="block text-transparent"
              style={{ WebkitTextStroke: '1px #d92644' }}
            >
              Alle
            </span>
          </h1>

          <p className="mb-6 max-w-[700px] text-[0.9rem] uppercase tracking-[0.15em] text-pale-slate-300">
            Software Engineer building <strong className="text-baltic-blue-400">high throughput systems</strong>
          </p>

          <div className="mb-8 space-y-2 text-[0.8rem] leading-7 text-pale-slate-500">
            <p>// I ship resilient distributed backends and expressive frontend interfaces.</p>
            <p>// I optimize for performance, observability, and long-term maintainability.</p>
            <p>// I enjoy hard problems, from protocol design to user experience polish.</p>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary interactive-target">
              View Projects
            </a>
            <a href="#contact" className="btn-secondary interactive-target">
              Get In Touch
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="interactive-target inline-flex items-center gap-2 border border-pale-slate-800 px-3 py-2 text-[0.67rem] uppercase tracking-[0.14em] text-pale-slate-300 transition-colors hover:border-neon-ice-500 hover:text-neon-ice-500"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  {social.icon}
                </svg>
                {social.label}
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-start gap-6 text-left md:hidden">
            {stats.map((item) => (
              <StatBlock key={item.label} value={item.value} label={item.label} />
            ))}
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 flex-col gap-7 text-right md:flex">
        {stats.map((item) => (
          <StatBlock key={item.label} value={item.value} label={item.label} />
        ))}
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[0.6rem] uppercase tracking-[0.2em] text-pale-slate-500">SCROLL</span>
        <span className="scroll-pulse h-10 w-px bg-neon-ice-500" />
      </div>
    </section>
  )
}

export default Hero

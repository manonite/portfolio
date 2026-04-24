import { useEffect, useState } from 'react'

const navLinks = ['about', 'skills', 'projects', 'contact']

function Navbar() {
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const sections = navLinks
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-20% 0px -50% 0px',
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-[1000] border-b border-neon-ice-500/10 bg-pale-slate-950/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:px-10">
        <a
          href="#top"
          className="interactive-target font-display text-xl tracking-[0.2em] text-neon-ice-500"
          style={{ textShadow: '0 0 12px rgba(0, 255, 217, 0.5)' }}
        >
          DEV<span className="text-amaranth-500">.</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link
            return (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className={`interactive-target group inline-flex items-center gap-1 font-mono text-[0.67rem] uppercase tracking-[0.24em] transition-colors ${
                    isActive ? 'text-neon-ice-500' : 'text-pale-slate-300'
                  }`}
                >
                  <span
                    className={`text-amaranth-500 transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    //
                  </span>
                  <span className="group-hover:text-neon-ice-500">{link}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="block font-display text-sm uppercase tracking-[0.2em] text-neon-ice-500 md:hidden">
          menu
        </div>
      </nav>
    </header>
  )
}

export default Navbar

import { motion } from 'framer-motion'
import ProjectCard from '../ui/ProjectCard'
import SectionLabel from '../ui/SectionLabel'
import { revealVariant } from '../../utils/motion'

const featuredProject = {
  number: '001',
  title: 'Fuzzy Systems for Breakout Detection in Steel Plants',
  description:
    'Built an early-warning system for steel plant breakout scenarios using fuzzy logic and data-driven thresholding. The pipeline processes process-sensor signals, evaluates breakout risk, and raises alerts in advance to improve operator response windows.',
  stack: ['Python', 'NumPy', 'Pandas', 'Unix Shell', 'VS Code'],
  demoLabel: 'Project Overview',
  sourceLabel: 'GitHub Repo',
  demoLink: '#projects',
  sourceLink: 'https://github.com/your-username/fuzzy-breakout-detection-system',
}

const projects = [
  {
    number: '002',
    title: 'Online Auction System for Students',
    description:
      'Created a full-stack platform for students to list, discover, and purchase pre-owned items in a campus-safe marketplace. Implemented listing workflows, bidding or purchase flows, and backend APIs for persistent user and product data.',
    stack: ['Figma', 'HTML', 'CSS', 'TypeScript', 'Node.js', 'MongoDB', 'Git', 'Unix Shell', 'VS Code'],
    demoLabel: 'Project Overview',
    sourceLabel: 'GitHub Repo',
    demoLink: '#projects',
    sourceLink: 'https://github.com/your-username/online-auction-system-students',
  },
]

const accents = ['teal', 'red', 'violet']

function Projects() {
  return (
    <section id="projects" className="section-shell scroll-mt-24">
      <motion.div
        variants={revealVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto max-w-[1200px]"
      >
        <SectionLabel index="03" text="SHIPPED WORK" />
        <h2 className="section-title">
          SELECTED
          <br />
          <span className="accent2">PROJECTS</span>
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.article
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group relative col-span-1 overflow-hidden border border-neon-ice-500/20 bg-pale-slate-900 md:col-span-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-[1.2fr,1fr]">
              <div className="p-7">
                <span className="inline-flex border border-neon-ice-500/20 bg-neon-ice-500/10 px-3 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-neon-ice-500">
                  ★ FEATURED PROJECT
                </span>
                <p className="mt-3 text-[0.62rem] tracking-[0.2em] text-pale-slate-700">{featuredProject.number}</p>
                <h3 className="mb-3 mt-2 font-display text-2xl font-bold text-pale-slate-100">
                  {featuredProject.title}
                </h3>
                <p className="mb-4 max-w-[580px] text-[0.75rem] leading-[1.9] text-pale-slate-500">
                  {featuredProject.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {featuredProject.stack.map((item) => (
                    <span
                      key={`featured-${item}`}
                      className="border border-baltic-blue-500/20 bg-baltic-blue-500/10 px-2 py-1 text-[0.62rem] uppercase tracking-[0.15em] text-baltic-blue-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 text-[0.72rem] uppercase tracking-[0.16em] text-pale-slate-500">
                  <a href={featuredProject.demoLink} className="interactive-target transition-colors hover:text-neon-ice-500">
                    {featuredProject.demoLabel}
                  </a>
                  <a href={featuredProject.sourceLink} className="interactive-target transition-colors hover:text-amaranth-400">
                    {featuredProject.sourceLabel}
                  </a>
                </div>
              </div>

              <div className="relative min-h-[220px] overflow-hidden border-l border-pale-slate-800 bg-pale-slate-950">
                <div
                  className="absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(0,255,217,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,217,0.04) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-display text-[8rem] font-black tracking-[0.06em] text-transparent"
                    style={{ WebkitTextStroke: '1px rgba(0,255,217,0.12)' }}
                  >
                    FS
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {projects.map((project, index) => (
            <ProjectCard key={project.number} project={project} accent={accents[index % accents.length]} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Projects

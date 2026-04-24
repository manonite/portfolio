import { motion } from 'framer-motion'

const accentMap = {
  teal: {
    bar: 'bg-neon-ice-500',
    hover: 'group-hover:border-neon-ice-500/35',
    link: 'hover:text-neon-ice-500',
  },
  red: {
    bar: 'bg-amaranth-500',
    hover: 'group-hover:border-amaranth-500/35',
    link: 'hover:text-amaranth-400',
  },
  violet: {
    bar: 'bg-midnight-violet-400',
    hover: 'group-hover:border-midnight-violet-500/35',
    link: 'hover:text-midnight-violet-300',
  },
}

function ProjectCard({ project, accent = 'teal' }) {
  const palette = accentMap[accent]

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`group relative overflow-hidden border border-pale-slate-800 bg-pale-slate-900 p-6 transition-colors ${palette.hover}`}
    >
      <div className={`absolute left-0 top-0 h-full w-[3px] opacity-0 transition-opacity group-hover:opacity-100 ${palette.bar}`} />

      <p className="mb-3 text-[0.62rem] tracking-[0.2em] text-pale-slate-700">{project.number}</p>
      <h3 className="mb-3 font-display text-[1.1rem] font-bold text-pale-slate-100">{project.title}</h3>
      <p className="mb-4 text-[0.72rem] leading-[1.9] text-pale-slate-500">{project.description}</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={`${project.title}-${item}`}
            className="border border-baltic-blue-500/20 bg-baltic-blue-500/10 px-2 py-1 text-[0.62rem] uppercase tracking-[0.15em] text-baltic-blue-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex gap-4 text-[0.7rem] uppercase tracking-[0.16em] text-pale-slate-500">
        <a className={`interactive-target transition-colors ${palette.link}`} href={project.demoLink}>
          {project.demoLabel}
        </a>
        <a className="interactive-target transition-colors hover:text-amaranth-400" href={project.sourceLink}>
          {project.sourceLabel}
        </a>
      </div>
    </motion.article>
  )
}

export default ProjectCard

import { motion } from 'framer-motion'
import SectionLabel from '../ui/SectionLabel'
import SkillChip from '../ui/SkillChip'
import { containerVariant, revealVariant } from '../../utils/motion'

const groups = [
  {
    label: '// Languages',
    variant: 'chip-teal',
    chips: ['JavaScript', 'TypeScript', 'Python', 'Go', 'Java', 'C++'],
  },
  {
    label: '// Frontend',
    variant: 'chip-violet',
    chips: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Redux'],
  },
  {
    label: '// Backend',
    variant: 'chip-red',
    chips: ['Node.js', 'Express.js', 'FastAPI', 'GraphQL', 'REST APIs'],
  },
  {
    label: '// Infra & Tools',
    variant: 'chip-blue',
    chips: ['PostgreSQL', 'Redis', 'Docker', 'AWS', 'Git', 'CI/CD'],
  },
]

const proficiencies = [
  { label: 'JavaScript / TypeScript', pct: 92, am: false },
  { label: 'React.js / Next.js', pct: 88, am: false },
  { label: 'Node.js / Express', pct: 85, am: false },
  { label: 'Python / FastAPI', pct: 80, am: true },
  { label: 'SQL / PostgreSQL', pct: 82, am: false },
  { label: 'Go', pct: 65, am: true },
  { label: 'Docker / AWS', pct: 75, am: false },
]

function Skills() {
  return (
    <section id="skills" className="section-shell scroll-mt-24">
      <motion.div
        variants={revealVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto max-w-[1200px]"
      >
        <SectionLabel index="02" text="CORE STACK" />
        <h2 className="section-title">
          SKILL
          <br />
          <span className="accent2">MATRIX</span>
        </h2>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <motion.div
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-8"
          >
            {groups.map((group) => (
              <motion.div key={group.label} variants={revealVariant}>
                <h3 className="mb-3 text-[0.68rem] uppercase tracking-[0.24em] text-amaranth-500">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.chips.map((chip) => (
                    <SkillChip key={chip} label={chip} variant={group.variant} />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="space-y-5">
            {proficiencies.map((skill) => (
              <motion.div
                key={skill.label}
                variants={revealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              >
                <div className="mb-2 flex items-end justify-between text-[0.67rem] uppercase tracking-[0.14em]">
                  <span className="text-pale-slate-300">{skill.label}</span>
                  <span className="font-display text-base text-neon-ice-500">{skill.pct}%</span>
                </div>
                <div className="h-[3px] bg-pale-slate-800">
                  <motion.div
                    initial={{ width: '0%' }}
                    whileInView={{ width: `${skill.pct}%` }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
                    className={`h-full ${
                      skill.am
                        ? 'bg-gradient-to-r from-amaranth-500 to-midnight-violet-400 shadow-[0_0_10px_rgba(217,38,68,0.35)]'
                        : 'bg-gradient-to-r from-neon-ice-500 to-baltic-blue-400 shadow-[0_0_10px_rgba(0,255,217,0.35)]'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Skills

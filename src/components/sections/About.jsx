import { motion } from 'framer-motion'
import TerminalCard from '../ui/TerminalCard'
import SectionLabel from '../ui/SectionLabel'
import { revealVariant } from '../../utils/motion'

function About() {
  return (
    <section id="about" className="section-shell scroll-mt-24">
      <motion.div
        variants={revealVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto grid max-w-[1200px] grid-cols-1 gap-20 md:grid-cols-2"
      >
        <div>
          <SectionLabel index="01" text="WHO AM I" />
          <h2 className="section-title">
            ABOUT
            <br />
            <span className="accent">ME</span>
          </h2>

          <div className="space-y-6 text-[0.84rem] leading-8 text-pale-slate-300">
            <p>
              I build systems where correctness and speed are both non-negotiable. From realtime
              collaboration engines to distributed queueing layers, I focus on{' '}
              <strong className="text-neon-ice-500">measurable performance</strong> and clear operator
              visibility.
            </p>
            <p>
              My engineering style blends pragmatic delivery with architecture discipline. I prefer
              small composable units, explicit contracts, and observability first design. I treat
              reliability as product value, not backend overhead.
            </p>
            <p>
              Outside core work, I explore protocol design, data structures, and OSS tooling. I enjoy
              turning <em className="not-italic text-amaranth-400">chaotic constraints</em> into
              maintainable systems that teams can evolve confidently.
            </p>
          </div>

          <div className="mt-10">
            <a href="https://drive.google.com/file/d/1E0rHBlmjZpxhjNl7gjz990AdKjc5m4dp/view?usp=drive_link" className="btn-primary interactive-target inline-flex">
              Download Resume
            </a>
          </div>
        </div>

        <TerminalCard filename="dev.config.json">
          <div className="space-y-1 text-[0.76rem] leading-6 text-pale-slate-300">
            <p>
              <span className="text-pale-slate-700">{'{'}</span>
            </p>
            <p>
              <span className="text-midnight-violet-300">  "name"</span>
              <span className="text-pale-slate-500">: </span>
              <span className="text-amaranth-300">"Manonidh Alle"</span>
              <span className="text-pale-slate-500">,</span>
            </p>
            <p>
              <span className="text-midnight-violet-300">  "role"</span>
              <span className="text-pale-slate-500">: </span>
              <span className="text-amaranth-300">"Software Engineer"</span>
              <span className="text-pale-slate-500">,</span>
            </p>
            <p>
              <span className="text-midnight-violet-300">  "location"</span>
              <span className="text-pale-slate-500">: </span>
              <span className="text-amaranth-300">"Hyderabad, IN"</span>
              <span className="text-pale-slate-500">,</span>
            </p>
            <p>
              <span className="text-midnight-violet-300">  "stack"</span>
              <span className="text-pale-slate-500">: </span>
              <span className="text-pale-slate-700">[</span>
              <span className="text-amaranth-300">"React", "Node.js", "Go", "PostgreSQL"</span>
              <span className="text-pale-slate-700">]</span>
              <span className="text-pale-slate-500">,</span>
            </p>
            <p>
              <span className="text-midnight-violet-300">  "interests"</span>
              <span className="text-pale-slate-500">: </span>
              <span className="text-pale-slate-700">[</span>
              <span className="text-amaranth-300">
                "distributed systems", "competitive programming", "open source"
              </span>
              <span className="text-pale-slate-700">]</span>
              <span className="text-pale-slate-500">,</span>
            </p>
            <p>
              <span className="text-midnight-violet-300">  "available"</span>
              <span className="text-pale-slate-500">: </span>
              <span className="text-neon-ice-500">true</span>
            </p>
            <p>
              <span className="text-pale-slate-700">{'}'}</span>
            </p>
            <p className="pt-2 text-neon-ice-500">
              $ <span className="blink-block inline-block h-3 w-2 bg-neon-ice-500 align-middle" />
            </p>
          </div>
        </TerminalCard>
      </motion.div>
    </section>
  )
}

export default About

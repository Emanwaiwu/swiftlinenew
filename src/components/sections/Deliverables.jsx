import { motion } from 'framer-motion'
import { FileSearch, Map, Cpu, GraduationCap, LineChart, ShieldCheck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'

const items = [
  {
    icon: FileSearch,
    title: 'Operations audit',
    desc: 'Every manual process mapped and scored by time cost and revenue impact.',
  },
  {
    icon: Map,
    title: 'Automation blueprint',
    desc: 'A written plan of what gets built, what it touches, and what it&rsquo;s worth.',
  },
  {
    icon: Cpu,
    title: 'Deployed AI systems',
    desc: 'Voice agents, chatbots, CRM logic. Production grade, plugged into your stack.',
  },
  {
    icon: GraduationCap,
    title: 'Training & docs',
    desc: 'Loom walkthroughs and a clear SOP for every system. No black boxes.',
  },
  {
    icon: LineChart,
    title: '30 day optimization',
    desc: 'Once live, we monitor and tune every workflow based on real data.',
  },
  {
    icon: ShieldCheck,
    title: 'Ongoing monitoring',
    desc: 'Optional retainer to watch systems, fix issues, and keep expanding automation.',
  },
]

export default function Deliverables() {
  return (
    <section id="deliverables" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="What you get"
          title={<>From manual to <span className="grad-text-purple">fully automated.</span></>}
          description="Clear scope. You know exactly what gets built and what it&rsquo;s worth, before any work starts."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.article
              key={it.title}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="ring-grad relative h-full rounded-2xl glass p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                  <it.icon className="h-4 w-4 text-accent-violet" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                  0{i + 1}
                </span>
              </div>
              <h3 className="display mt-6 text-lg font-semibold text-white">{it.title}</h3>
              <p
                className="mt-2 text-sm leading-relaxed text-white/60"
                dangerouslySetInnerHTML={{ __html: it.desc }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

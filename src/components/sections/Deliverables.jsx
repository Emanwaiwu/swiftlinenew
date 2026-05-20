import { motion } from 'framer-motion'
import { FileSearch, Map, Cpu, GraduationCap, LineChart, ShieldCheck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'

const items = [
  {
    icon: FileSearch,
    title: 'Discovery & operations audit',
    desc: 'We map every manual process in your business and score each one by time cost, error rate, and revenue impact.',
  },
  {
    icon: Map,
    title: 'Custom automation blueprint',
    desc: 'A written plan of the exact systems we&rsquo;ll build, the tools they&rsquo;ll touch, and what each one is worth to you.',
  },
  {
    icon: Cpu,
    title: 'Deployed AI agents & workflows',
    desc: 'Production grade automations built and integrated into your existing stack. Voice agents, chatbots, CRM logic, the works.',
  },
  {
    icon: GraduationCap,
    title: 'Team training & documentation',
    desc: 'Your team gets loom walkthroughs, an internal SOP doc, and direct access to us. No black boxes.',
  },
  {
    icon: LineChart,
    title: '30 day optimization window',
    desc: 'Once live, we monitor, tune, and patch every workflow for 30 days based on real usage data.',
  },
  {
    icon: ShieldCheck,
    title: 'Ongoing monitoring',
    desc: 'Optional retainer to watch your systems, fix anything that breaks, and expand automation as your business grows.',
  },
]

export default function Deliverables() {
  return (
    <section id="deliverables" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="What you get"
          title={
            <>
              Everything you need to go from{' '}
              <span className="grad-text-purple">manual to automated.</span>
            </>
          }
          description="A clear, transparent scope. You know exactly what we&rsquo;re building, what it does, and what it&rsquo;s worth before we write a single line of code."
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

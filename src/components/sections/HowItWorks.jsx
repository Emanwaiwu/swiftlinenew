import { motion } from 'framer-motion'
import { Search, Hammer, TrendingUp } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'

const steps = [
  {
    icon: Search,
    title: 'Audit & Strategy',
    desc: 'We map your operations, identify the bottlenecks costing you time and revenue, then design a tailored AI automation roadmap.',
    duration: 'Week 1',
  },
  {
    icon: Hammer,
    title: 'Build & Automate',
    desc: 'Our engineers build and integrate AI agents, workflows, and data pipelines directly into your existing stack. No rip and replace.',
    duration: 'Week 2 to 3',
  },
  {
    icon: TrendingUp,
    title: 'Scale & Optimize',
    desc: 'We monitor every workflow, tune the models, and continuously expand automation across your business as it grows.',
    duration: 'Ongoing',
  },
]

export default function HowItWorks() {
  return (
    <section id="process" className="relative py-28 sm:py-32">
      {/* subtle backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[420px]"
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(99,102,241,0.18), transparent 60%)',
        }}
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="How it works"
          title={<>From idea to deployed in <span className="grad-text-purple">4 weeks.</span></>}
          description="A repeatable, transparent process. You always know what we&rsquo;re building, why, and what it&rsquo;s worth to your bottom line."
        />

        <div className="relative mt-16">
          {/* Connecting line (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[58px] hidden h-px md:block"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(139,92,246,0.45) 20%, rgba(59,130,246,0.45) 50%, rgba(34,211,238,0.45) 80%, transparent)',
            }}
          />

          <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                className="relative"
              >
                <div className="ring-grad relative h-full rounded-2xl glass p-6">
                  <div className="flex items-center justify-between">
                    <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-violet to-accent-blue shadow-glow">
                      <s.icon className="h-5 w-5 text-white" />
                      <span className="absolute -bottom-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/10 bg-ink-900 font-mono text-[10px] text-white/80">
                        {i + 1}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                      {s.duration}
                    </span>
                  </div>
                  <h3 className="display mt-6 text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

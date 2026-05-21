import { motion } from 'framer-motion'
import { Zap, Compass, ShieldCheck, Rocket } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'

const pillars = [
  { icon: Zap, label: 'Built fast', desc: 'Live in weeks, not months.' },
  { icon: Compass, label: 'Built for ROI', desc: 'Every system is tied to a metric.' },
  { icon: ShieldCheck, label: 'Built to last', desc: 'Production grade. No duct tape.' },
  { icon: Rocket, label: 'Built to scale', desc: 'Grows with your business.' },
]

const workflow = [
  { label: 'New lead arrives' },
  { label: 'Auto enriched and scored' },
  { label: 'Personal follow up sent' },
  { label: 'Meeting booked on calendar' },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Swiftline"
              title={
                <>
                  AI before your competitors{' '}
                  <span className="grad-text-purple">know they need it.</span>
                </>
              }
              description="Most businesses still run on manual playbooks. The tools to automate them are already here. Swiftline builds the bridge."
            />

            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {pillars.map((p) => (
                <div key={p.label} className="ring-grad flex items-start gap-3 rounded-xl glass p-4">
                  <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-gradient-to-br from-accent-violet to-accent-blue">
                    <p.icon className="h-4 w-4 text-white" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{p.label}</p>
                    <p className="text-xs text-white/55">{p.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Workflow visual */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 translate-y-6 rounded-[28px] bg-gradient-to-br from-accent-violet/25 via-accent-indigo/10 to-accent-blue/25 blur-3xl" />
            <div className="ring-grad relative overflow-hidden rounded-2xl glass-strong p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                  Sample workflow
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Running
                </span>
              </div>

              <ol className="mt-6 space-y-3">
                {workflow.map((step, i) => (
                  <motion.li
                    key={step.label}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12, duration: 0.5 }}
                    className="flex items-center gap-3"
                  >
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-gradient-to-br from-accent-violet to-accent-blue font-mono text-xs font-semibold text-white">
                      {i + 1}
                    </span>
                    <div className="flex-1 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-sm text-white/85">
                      {step.label}
                    </div>
                  </motion.li>
                ))}
              </ol>

              <div className="mt-6 border-t border-white/5 pt-4 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                  Total time
                </p>
                <p className="mt-1 display text-xl font-semibold text-white">Under 60 seconds</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

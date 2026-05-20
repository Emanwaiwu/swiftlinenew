import { motion } from 'framer-motion'
import { Cpu, Compass, ShieldCheck, Rocket } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'

const pillars = [
  { icon: Cpu, label: 'Engineering-led', desc: 'Senior builders, not no-code tinkerers.' },
  { icon: Compass, label: 'Operator-minded', desc: 'We think in pipelines, conversion, and margin.' },
  { icon: ShieldCheck, label: 'Production-grade', desc: 'Observability, fallbacks, and audit trails baked in.' },
  { icon: Rocket, label: 'Speed > polish', desc: 'Shipped in weeks. Iterated on real signal.' },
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
                  We build the AI layer your competitors{' '}
                  <span className="grad-text-purple">don&rsquo;t know they need yet.</span>
                </>
              }
              description="Swiftline is a small, senior team of engineers and operators. We exist because most businesses are still running on manual playbooks while the tools to automate them are already here. We build the bridge."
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
                <div
                  key={p.label}
                  className="ring-grad flex items-start gap-3 rounded-xl glass p-4"
                >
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

          {/* Visual */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 translate-y-6 rounded-[28px] bg-gradient-to-br from-accent-violet/30 via-accent-indigo/15 to-accent-blue/30 blur-3xl" />
            <div className="ring-grad relative overflow-hidden rounded-2xl glass-strong p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">Swiftline core</p>
                <span className="rounded-md border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  All systems nominal
                </span>
              </div>

              {/* Orbit visual */}
              <div className="relative mx-auto my-6 aspect-square w-full max-w-[360px]">
                <div className="absolute inset-0 rounded-full border border-white/5" />
                <div className="absolute inset-6 rounded-full border border-white/5" />
                <div className="absolute inset-14 rounded-full border border-white/5" />
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                >
                  <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-violet shadow-[0_0_18px_4px_rgba(139,92,246,0.7)]" />
                </motion.div>
                <motion.div
                  className="absolute inset-6"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                >
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent-cyan shadow-[0_0_14px_3px_rgba(34,211,238,0.6)]" />
                </motion.div>
                <motion.div
                  className="absolute inset-14"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                >
                  <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent-blue shadow-[0_0_12px_3px_rgba(59,130,246,0.6)]" />
                </motion.div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="display rounded-2xl bg-ink-900/80 px-5 py-3 text-center backdrop-blur">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                      models orchestrated
                    </p>
                    <p className="mt-1 text-2xl font-semibold text-white">14</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-white/5 pt-4">
                {[
                  { k: 'Workflows', v: '210+' },
                  { k: 'Integrations', v: '60+' },
                  { k: 'Uptime', v: '99.98%' },
                ].map((s) => (
                  <div key={s.k}>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">{s.k}</p>
                    <p className="mt-1 text-sm font-semibold text-white">{s.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

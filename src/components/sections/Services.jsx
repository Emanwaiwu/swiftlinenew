import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../../data/services.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'
import { CALENDLY_URL } from '../../lib/site.js'

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Every part of your business,{' '}
              <span className="grad-text-purple">running on AI.</span>
            </>
          }
          description="From the first cold touch to the last support ticket. AI that quietly does the work, around the clock."
        />

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="group relative"
            >
              <article className="ring-grad relative h-full overflow-hidden rounded-2xl glass p-6 transition-transform duration-500 hover:-translate-y-1">
                {/* Hover glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-px -z-10 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(400px circle at 50% 0%, rgba(139,92,246,0.18), transparent 60%)',
                  }}
                />

                <div className="flex items-start justify-between">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${s.accent} shadow-glow`}
                  >
                    <s.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="display mt-6 text-xl font-semibold tracking-tight text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>

                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                  <div className="text-[11px] uppercase tracking-wider text-white/40">Outcome</div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-white">
                    {s.outcome}
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent-violet transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </article>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.a
            variants={fadeUp}
            custom={services.length}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 text-left"
            style={{
              background:
                'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(59,130,246,0.15) 60%, rgba(34,211,238,0.10))',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">Not sure where to start?</p>
              <h3 className="display mt-6 text-2xl font-semibold leading-tight text-white">
                We&apos;ll map the highest ROI automation for your business, for free.
              </h3>
            </div>
            <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-white">
              Book a free audit
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  )
}

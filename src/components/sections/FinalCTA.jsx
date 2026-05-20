import { motion } from 'framer-motion'
import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react'
import { fadeUp, viewport } from '../../lib/motion.js'
import GlowOrb from '../ui/GlowOrb.jsx'

const bullets = [
  '30-min strategy call with a senior engineer',
  'Tailored AI roadmap for your business',
  'No pressure, no cost, even if we don’t work together',
]

export default function FinalCTA() {
  return (
    <section id="cta" className="relative py-28 sm:py-36">
      <GlowOrb className="left-1/2 top-0 -translate-x-1/2" color="violet" size={700} opacity={0.35} />
      <div className="container-x">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="ring-grad relative mx-auto overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-20"
          style={{
            background:
              'linear-gradient(135deg, rgba(139,92,246,0.18) 0%, rgba(59,130,246,0.12) 50%, rgba(34,211,238,0.10) 100%), rgba(10,10,18,0.6)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Inner grid */}
          <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-noise mix-blend-overlay opacity-[0.06]"
          />

          <div className="relative">
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.6)]" />
              Now accepting Q3 partnerships
            </span>
            <h2 className="display mx-auto mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
              <span className="grad-text">Stop running your business on manual labor.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-white/65 sm:text-lg">
              Book a free strategy call. We&rsquo;ll show you exactly where AI can save you time and unlock revenue, in 30 minutes or less.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="#cta" className="btn-primary">
                <Calendar className="h-4 w-4" />
                Book your strategy call
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#services" className="btn-ghost">
                Explore services
              </a>
            </div>

            <ul className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-2 text-left sm:grid-cols-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-white/70">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-accent-violet" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

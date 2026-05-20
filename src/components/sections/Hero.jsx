import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Play } from 'lucide-react'
import { fadeUp, stagger } from '../../lib/motion.js'
import GlowOrb from '../ui/GlowOrb.jsx'
import DashboardMockup from '../ui/DashboardMockup.jsx'

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-36 sm:pt-40 lg:pt-48">
      {/* Background layers */}
      <div aria-hidden className="absolute inset-0 -z-10 grid-bg animate-grid-move opacity-60" />
      <GlowOrb className="left-[-160px] top-[-80px]" color="violet" size={520} opacity={0.55} />
      <GlowOrb className="right-[-160px] top-[40px]" color="blue" size={480} opacity={0.4} />
      <GlowOrb className="left-1/2 top-[420px] -translate-x-1/2" color="cyan" size={520} opacity={0.18} />

      <div className="container-x">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <motion.span variants={fadeUp} className="chip">
            <Sparkles className="h-3.5 w-3.5 text-accent-violet" />
            AI Automation Studio
          </motion.span>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="display mt-6 text-balance text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl"
          >
            <span className="grad-text">Automate your business</span>
            <br />
            <span className="text-white">with AI.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-balance mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
          >
            AI systems that save you time, book more meetings, and run the work you&rsquo;re tired of doing.
          </motion.p>

          <motion.div variants={fadeUp} custom={3} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#cta" className="btn-primary">
              Book a strategy call
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#process" className="btn-ghost">
              <Play className="h-3.5 w-3.5" />
              See how it works
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={4}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/45"
          >
            <Stat label="No code or code native" />
            <Dot />
            <Stat label="Built for your stack" />
            <Dot />
            <Stat label="ROI tracked from day one" />
          </motion.div>
        </motion.div>

        {/* Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mx-auto mt-16 max-w-5xl sm:mt-20"
        >
          <DashboardMockup />
          {/* Floating chips */}
          <FloatingChip className="-left-4 top-10 sm:-left-10" delay={0.6}>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Voice agent answered · 12s
          </FloatingChip>
          <FloatingChip className="-right-4 bottom-12 sm:-right-10" delay={0.9}>
            <span className="h-1.5 w-1.5 rounded-full bg-accent-violet" />
            New booking confirmed
          </FloatingChip>
        </motion.div>
      </div>

      {/* Fade out to next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
    </section>
  )
}

function Stat({ label }) {
  return <span className="font-medium tracking-wide">{label}</span>
}
function Dot() {
  return <span className="h-1 w-1 rounded-full bg-white/20" />
}

function FloatingChip({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.7 }}
      className={`pointer-events-none absolute z-10 hidden items-center gap-2 rounded-full glass px-3 py-1.5 text-[11px] font-medium text-white/85 shadow-glow animate-float md:inline-flex ${className}`}
    >
      {children}
    </motion.div>
  )
}

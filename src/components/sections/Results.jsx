import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, Zap, CalendarCheck, DollarSign, ShieldCheck, MoonStar } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'

const stats = [
  { icon: Clock, value: 20, suffix: '+', label: 'hours saved per week', sub: 'per employee, on average' },
  { icon: Zap, value: 12, suffix: 'x', label: 'faster response times', sub: 'from inbound to qualified' },
  { icon: CalendarCheck, value: 3.4, suffix: 'x', label: 'more booked meetings', sub: 'with AI follow-up systems', decimals: 1 },
  { icon: DollarSign, value: 47, suffix: '%', label: 'lower operational costs', sub: 'across customer ops' },
  { icon: ShieldCheck, value: 92, suffix: '%', label: 'auto-resolved tickets', sub: 'before a human ever sees them' },
  { icon: MoonStar, value: 24, suffix: '/7', label: 'always-on support', sub: 'never sleeps, never misses' },
]

function Count({ value, suffix = '', decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf, start
    const duration = 1400
    const step = (t) => {
      if (!start) start = t
      const p = Math.min((t - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(value * eased)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} className="font-mono">
      {decimals ? n.toFixed(decimals) : Math.round(n)}
      {suffix}
    </span>
  )
}

export default function Results() {
  return (
    <section id="results" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Results"
          title={<>The kind of numbers <span className="grad-text-purple">that move boards.</span></>}
          description="Real outcomes our systems deliver. Measured, monitored, and reported transparently every month."
        />

        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="ring-grad group relative overflow-hidden rounded-2xl glass p-7"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent-violet/15 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
              />
              <div className="flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                  <s.icon className="h-4.5 w-4.5 text-accent-violet" />
                </div>
              </div>
              <p className="display mt-6 text-5xl font-semibold leading-none tracking-tight text-white">
                <Count value={s.value} suffix={s.suffix} decimals={s.decimals} />
              </p>
              <p className="mt-4 text-sm font-medium text-white/85">{s.label}</p>
              <p className="mt-1 text-xs text-white/45">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

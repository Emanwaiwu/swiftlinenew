import { motion } from 'framer-motion'
import { Clock, Zap, CalendarCheck, DollarSign, ShieldCheck, MoonStar } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'

const benefits = [
  {
    icon: Clock,
    title: 'Hours back',
    sub: 'The work that used to eat your day runs itself. Hours go back into the things that actually grow the business.',
  },
  {
    icon: Zap,
    title: 'Instant replies',
    sub: 'No lead waits hours for a response. AI replies in seconds, qualifies them, and books the call.',
  },
  {
    icon: CalendarCheck,
    title: 'Full calendar',
    sub: 'Meetings booked on autopilot. AI handles follow ups, reminders, and reschedules without you lifting a finger.',
  },
  {
    icon: DollarSign,
    title: 'Lower costs',
    sub: 'Scale ops without scaling headcount. AI does the work of an entire department at a fraction of the cost.',
  },
  {
    icon: ShieldCheck,
    title: 'Fewer errors',
    sub: 'No more missed steps or dropped leads. Every workflow runs the same way, every single time.',
  },
  {
    icon: MoonStar,
    title: 'Always on',
    sub: 'Your business does not sleep, and neither do your systems. AI keeps everything running 24/7.',
  },
]

export default function Results() {
  return (
    <section id="results" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why automate"
          title={<>What changes when AI <span className="grad-text-purple">runs your ops.</span></>}
          description="Less time on busywork. More time on the work that grows the business."
        />

        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="ring-grad group relative overflow-hidden rounded-2xl glass p-7"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                <b.icon className="h-4 w-4 text-accent-violet" />
              </div>
              <p className="display mt-6 text-2xl font-semibold leading-tight text-white">
                {b.title}
              </p>
              <p className="mt-2 text-sm text-white/55">{b.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

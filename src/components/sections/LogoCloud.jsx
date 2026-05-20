import { motion } from 'framer-motion'
import { fadeUp, viewport } from '../../lib/motion.js'

const tools = [
  'OpenAI',
  'Anthropic',
  'Make',
  'n8n',
  'Zapier',
  'HubSpot',
  'Twilio',
  'Slack',
]

export default function LogoCloud() {
  return (
    <section className="relative border-t border-white/5 bg-ink-950/60 py-12">
      <div className="container-x">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-white/40"
        >
          Built on the AI stack you already trust
        </motion.p>
        <div className="mt-7 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
          {tools.map((name, i) => (
            <motion.div
              key={name}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="display select-none text-center text-[15px] font-semibold tracking-tight text-white/40 transition-colors hover:text-white/70"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { fadeUp, viewport } from '../../lib/motion.js'

const faqs = [
  {
    q: 'How fast can you get a system live?',
    a: 'Most builds go from discovery to deployed in 2 to 4 weeks. Smaller automations can ship in days. We give you a fixed timeline before any work begins, so you always know what you&rsquo;re paying for and when it lands.',
  },
  {
    q: 'Do I need any technical knowledge?',
    a: 'No. We handle every part of the build, from architecture to deployment to documentation. You get a working system, a walkthrough, and a contact line if anything ever needs adjusting.',
  },
  {
    q: 'What tools do you integrate with?',
    a: 'Pretty much anything with an API. We commonly build on OpenAI, Anthropic, Make, n8n, Zapier, HubSpot, Twilio, Slack, Notion, and most major CRMs and calendars. If your stack is more custom, we engineer around it.',
  },
  {
    q: 'What if it doesn&rsquo;t work for my business?',
    a: 'We start every engagement with a paid pilot scoped to one high impact workflow. If it doesn&rsquo;t produce measurable ROI in the first 30 days, you keep what we built and we part ways. No long contracts, no lock in.',
  },
  {
    q: 'How much does this cost?',
    a: 'It depends entirely on the scope. A single workflow looks different from a full ops overhaul. The free 30 minute strategy call is where we map your priorities and quote you a real number. No surprise pricing.',
  },
  {
    q: 'Do you offer ongoing support?',
    a: 'Yes. After deployment, we offer an optional retainer to monitor your systems, fix anything that breaks, and keep expanding automation as your business grows. Most clients keep us on past the first build.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="relative py-28 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              The questions everyone <span className="grad-text-purple">asks first.</span>
            </>
          }
          description="If you&rsquo;ve got something else on your mind, the strategy call is the fastest way to get a real answer."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <div className="ring-grad overflow-hidden rounded-2xl glass">
            {faqs.map((f, i) => {
              const isOpen = open === i
              return (
                <motion.div
                  key={f.q}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  className={`border-b border-white/5 last:border-b-0`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors hover:bg-white/[0.02] sm:px-7"
                  >
                    <span
                      className="display text-base font-medium text-white sm:text-lg"
                      dangerouslySetInnerHTML={{ __html: f.q }}
                    />
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/75"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="overflow-hidden"
                      >
                        <p
                          className="px-5 pb-6 text-sm leading-relaxed text-white/65 sm:px-7"
                          dangerouslySetInnerHTML={{ __html: f.a }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

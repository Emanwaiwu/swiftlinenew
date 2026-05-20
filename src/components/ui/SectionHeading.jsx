import { motion } from 'framer-motion'
import { fadeUp, viewport } from '../../lib/motion.js'

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center'
  return (
    <div className={`flex flex-col gap-5 ${alignClass} max-w-3xl ${align === 'center' ? 'mx-auto' : ''}`}>
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="chip"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-violet shadow-[0_0_12px_2px_rgba(139,92,246,0.7)]" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        custom={1}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="display text-balance text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="text-balance max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}

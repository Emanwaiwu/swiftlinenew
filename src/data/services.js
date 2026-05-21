import { PhoneCall, Bot, Magnet, Database, CalendarCheck, Headphones, Workflow } from 'lucide-react'

export const services = [
  {
    icon: PhoneCall,
    title: 'AI Voice Agents',
    desc: 'Human sounding agents that answer, qualify, and book on the phone. 24/7, any language.',
    outcome: 'Never miss a lead',
    accent: 'from-accent-violet to-accent-indigo',
  },
  {
    icon: Bot,
    title: 'AI Chatbots',
    desc: 'Site and DM bots trained on your brand. Convert visitors while you sleep.',
    outcome: 'Convert on autopilot',
    accent: 'from-accent-indigo to-accent-blue',
  },
  {
    icon: Magnet,
    title: 'Lead Generation',
    desc: 'Multi channel prospecting that finds, enriches, and contacts your ICP for you.',
    outcome: 'Pipeline on autopilot',
    accent: 'from-accent-blue to-accent-cyan',
  },
  {
    icon: Database,
    title: 'CRM Automations',
    desc: 'Auto routing, scoring, enrichment, and pipeline hygiene. Your CRM, but it updates itself.',
    outcome: 'Reclaim your hours',
    accent: 'from-accent-cyan to-accent-blue',
  },
  {
    icon: CalendarCheck,
    title: 'Appointment Setting',
    desc: 'AI books, reminds, and reschedules. No human follow up needed.',
    outcome: 'Calendars stay full',
    accent: 'from-accent-violet to-accent-blue',
  },
  {
    icon: Headphones,
    title: 'AI Customer Support',
    desc: 'Tier 1 support resolved instantly. Escalations come pre drafted with full context.',
    outcome: 'Resolved instantly',
    accent: 'from-accent-indigo to-accent-violet',
  },
  {
    icon: Workflow,
    title: 'Workflow Automations',
    desc: 'Connect the systems that don’t talk. The silent infrastructure that runs your business.',
    outcome: 'Zero manual handoffs',
    accent: 'from-accent-blue to-accent-violet',
  },
]

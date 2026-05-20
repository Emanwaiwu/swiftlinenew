import { PhoneCall, Bot, Magnet, Database, CalendarCheck, Headphones, Workflow } from 'lucide-react'

export const services = [
  {
    icon: PhoneCall,
    title: 'AI Voice Agents',
    desc: 'Human sounding agents that answer, qualify, and book on the phone 24/7, in any language.',
    outcome: 'Never miss a lead',
    accent: 'from-accent-violet to-accent-indigo',
  },
  {
    icon: Bot,
    title: 'AI Chatbots',
    desc: 'Site and DM chatbots trained on your brand voice and product. Convert visitors while you sleep.',
    outcome: '3× higher conversion',
    accent: 'from-accent-indigo to-accent-blue',
  },
  {
    icon: Magnet,
    title: 'Automated Lead Generation',
    desc: 'Multi-channel prospecting that finds, enriches, and contacts your ICP on full autopilot.',
    outcome: '+400 qualified leads/mo',
    accent: 'from-accent-blue to-accent-cyan',
  },
  {
    icon: Database,
    title: 'CRM Automations',
    desc: 'Your CRM, but it updates itself. Auto-routing, scoring, enrichment and pipeline hygiene done for you.',
    outcome: 'Reclaim 20h/week',
    accent: 'from-accent-cyan to-accent-blue',
  },
  {
    icon: CalendarCheck,
    title: 'Appointment Setting Systems',
    desc: 'AI books, reminds, and reschedules. Calendars stay full without a single human follow up.',
    outcome: '2× show-up rate',
    accent: 'from-accent-violet to-accent-blue',
  },
  {
    icon: Headphones,
    title: 'AI Customer Support',
    desc: 'Tier-1 support resolved instantly. Escalations go to humans with full context, already drafted.',
    outcome: '92% auto-resolved',
    accent: 'from-accent-indigo to-accent-violet',
  },
  {
    icon: Workflow,
    title: 'Workflow Automations',
    desc: 'Connect the systems that don’t talk to each other. We engineer the silent infrastructure that runs your business.',
    outcome: 'Zero manual handoffs',
    accent: 'from-accent-blue to-accent-violet',
  },
]

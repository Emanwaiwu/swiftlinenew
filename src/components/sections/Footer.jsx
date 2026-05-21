import { Twitter, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import { CALENDLY_URL } from '../../lib/site.js'

const navigate = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
  { label: 'About', href: '#about' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-950 pt-20">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-3">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Logo size={32} />
              <span className="display text-[15px] font-semibold tracking-tight">Swiftline</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              AI systems that save time, increase revenue, and remove repetitive work.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Social href="#" icon={Twitter} label="Twitter" />
              <Social href="#" icon={Linkedin} label="LinkedIn" />
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Navigate</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigate.map((it) => (
                <li key={it.href}>
                  <a href={it.href} className="text-white/65 transition-colors hover:text-white">
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:hello@getswiftline.com"
                  className="inline-flex items-center gap-1.5 text-white/65 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  hello@getswiftline.com
                </a>
              </li>
              <li>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/65 transition-colors hover:text-white"
                >
                  Book a call
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/5 py-6 text-xs text-white/45 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Swiftline. All rights reserved.</span>
          <span>getswiftline.com</span>
        </div>
      </div>

      {/* Big brand wordmark */}
      <div className="container-x relative">
        <div
          aria-hidden
          className="select-none whitespace-nowrap py-6 text-center display font-semibold tracking-tight"
          style={{
            fontSize: 'clamp(48px, 18vw, 220px)',
            lineHeight: 1,
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 60%, transparent 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          SWIFTLINE
        </div>
      </div>
    </footer>
  )
}

function Social({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/65 transition-colors hover:border-white/20 hover:text-white"
    >
      <Icon className="h-4 w-4" />
    </a>
  )
}

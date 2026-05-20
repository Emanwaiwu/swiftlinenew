import { motion } from 'framer-motion'
import { Activity, ArrowUpRight, Bot, Phone, Sparkles, Zap } from 'lucide-react'

const bars = [38, 52, 44, 71, 58, 82, 64, 91, 78, 96, 88, 100]

export default function DashboardMockup() {
  return (
    <div className="relative">
      {/* Glow */}
      <div className="absolute inset-0 -z-10 translate-y-8 scale-95 rounded-[28px] bg-gradient-to-br from-accent-violet/30 via-accent-indigo/20 to-accent-blue/30 blur-3xl" />

      <div className="ring-grad relative overflow-hidden rounded-[20px] glass-strong shadow-glow">
        {/* Top chrome */}
        <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/50">
            app.swiftline.com/dashboard
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            live
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-12 gap-3 p-4">
          {/* Sidebar */}
          <div className="col-span-3 hidden flex-col gap-2 md:flex">
            <div className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-2 text-xs text-white/85">
              <Sparkles className="h-3.5 w-3.5 text-accent-violet" />
              Overview
            </div>
            {['Agents', 'Pipelines', 'Calls', 'CRM'].map((it) => (
              <div key={it} className="rounded-lg px-2.5 py-2 text-xs text-white/45 hover:bg-white/[0.03]">
                {it}
              </div>
            ))}
            <div className="mt-3 rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
              <p className="text-[10px] uppercase tracking-wider text-white/40">Saved this month</p>
              <p className="mt-1 font-mono text-lg text-white">142h</p>
            </div>
          </div>

          {/* Main */}
          <div className="col-span-12 space-y-3 md:col-span-9">
            {/* KPI row */}
            <div className="grid grid-cols-3 gap-3">
              <Kpi label="Booked calls" value="248" trend="+38%" icon={Phone} />
              <Kpi label="Auto-replies" value="12.4k" trend="+62%" icon={Bot} />
              <Kpi label="Pipeline runs" value="3,209" trend="+21%" icon={Zap} />
            </div>

            {/* Chart */}
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-accent-cyan" />
                  <p className="text-xs font-medium text-white/80">Conversions this week</p>
                </div>
                <span className="text-[10px] text-white/40">vs last week</span>
              </div>
              <div className="flex h-28 items-end gap-2">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0, opacity: 0 }}
                    whileInView={{ height: `${h}%`, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.04, ease: 'easeOut' }}
                    className="flex-1 rounded-md"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(139,92,246,0.95) 0%, rgba(59,130,246,0.55) 80%, transparent 100%)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Live ticker */}
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-medium text-white/80">Agent activity</p>
                <span className="text-[10px] text-white/40">just now</span>
              </div>
              <ul className="space-y-2 text-[11px] text-white/65">
                <Row label="Inbound call routed to AI voice agent" tag="voice" />
                <Row label="Lead enriched & added to CRM" tag="crm" />
                <Row label="Discovery call booked for 2:30pm" tag="calendar" status="success" />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Kpi({ label, value, trend, icon: Icon }) {
  return (
    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
      <div className="flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-wider text-white/40">{label}</p>
        <Icon className="h-3.5 w-3.5 text-white/40" />
      </div>
      <p className="mt-1.5 font-mono text-xl text-white">{value}</p>
      <div className="mt-1 inline-flex items-center gap-1 text-[10px] text-emerald-400">
        <ArrowUpRight className="h-3 w-3" />
        {trend}
      </div>
    </div>
  )
}

function Row({ label, tag, status }) {
  return (
    <li className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-white/[0.03]">
      <div className="flex items-center gap-2">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            status === 'success' ? 'bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.6)]' : 'bg-accent-violet'
          }`}
        />
        {label}
      </div>
      <span className="rounded-md border border-white/5 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/45">
        {tag}
      </span>
    </li>
  )
}

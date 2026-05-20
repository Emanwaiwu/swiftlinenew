export default function GlowOrb({ className = '', color = 'violet', size = 420, opacity = 0.55 }) {
  const palette = {
    violet: 'rgba(139, 92, 246, 1)',
    blue: 'rgba(59, 130, 246, 1)',
    cyan: 'rgba(34, 211, 238, 1)',
    indigo: 'rgba(99, 102, 241, 1)',
  }
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-3xl animate-pulse-glow ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${palette[color] || color} 0%, transparent 60%)`,
        opacity,
      }}
    />
  )
}

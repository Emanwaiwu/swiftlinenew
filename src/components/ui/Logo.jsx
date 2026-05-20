/**
 * Swiftline logo mark — lightning bolt inside a gradient rounded square.
 * Change this one file to change the logo everywhere (Navbar + Footer).
 */
export default function Logo({ size = 32, className = '' }) {
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-accent-violet via-accent-indigo to-accent-blue shadow-glow ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 24 24"
        style={{ width: size * 0.55, height: size * 0.55 }}
        fill="white"
        aria-hidden
      >
        <path
          d="M13.5 2.5 L5 13.5 H10.8 L9.5 21.5 L19 10 H13 Z"
          stroke="white"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

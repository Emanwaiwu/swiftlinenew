import Navbar from './components/Navbar.jsx'
import Hero from './components/sections/Hero.jsx'
import LogoCloud from './components/sections/LogoCloud.jsx'
import Services from './components/sections/Services.jsx'
import HowItWorks from './components/sections/HowItWorks.jsx'
import Results from './components/sections/Results.jsx'
import Deliverables from './components/sections/Deliverables.jsx'
import FAQ from './components/sections/FAQ.jsx'
import About from './components/sections/About.jsx'
import FinalCTA from './components/sections/FinalCTA.jsx'
import Footer from './components/sections/Footer.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-950 text-white">
      {/* Global ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[900px] opacity-90"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(139,92,246,0.22), transparent 60%), radial-gradient(ellipse 30% 30% at 80% 10%, rgba(34,211,238,0.10), transparent 60%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.05] mix-blend-overlay bg-noise"
      />

      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Services />
        <HowItWorks />
        <Results />
        <Deliverables />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

import { Hero } from "./components/Hero"
import { SystemStatus } from "./components/SystemStatus"
import { FeatureGrid } from "./components/FeatureGrid"
import { NativeSuite } from "./components/NativeSuite"
import { Roadmap } from "./components/Roadmap"
import { Philosophy } from "./components/Philosophy"
import { Technical } from "./components/Technical"
import { Footer } from "./components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-black to-black -z-10" />
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 -z-10 pointer-events-none mix-blend-overlay"></div>
      
      <main className="relative z-10 flex flex-col gap-24 pb-24">
        <Hero />
        <SystemStatus />
        <FeatureGrid />
        <NativeSuite />
        <Philosophy />
        <Roadmap />
        <Technical />
      </main>
      <Footer />
    </div>
  )
}

export default App

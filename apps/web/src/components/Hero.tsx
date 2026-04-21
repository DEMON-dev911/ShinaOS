import { motion } from "framer-motion"
import { ArrowRight, Github, Terminal } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 pt-20">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] left-[20%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl mx-auto space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-400 mb-4 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          shinaOS v0.8.4 Public Beta
        </div>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40 pb-2">
          The OS is the Game.
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          An experimental hacking framework built on <span className="text-cyan-400">React 19</span>, <span className="text-purple-400">Vite 7</span>, and <span className="text-pink-400">Electron 39</span>. 
          Designed for extensible mechanics and emergent gameplay.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <a
            href="#"
            className="group relative px-8 py-4 bg-white text-black font-semibold rounded-lg overflow-hidden transition-transform hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-2">
              <Github className="w-5 h-5" />
              Deploy on GitHub
            </span>
          </a>
          
          <a
            href="#"
            className="group px-8 py-4 bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold rounded-lg backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95"
          >
            <span className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-cyan-400" />
              Launch Live Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}

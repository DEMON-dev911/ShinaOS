import { motion } from "framer-motion"
import { Check, Copy, Terminal } from "lucide-react"
import { useState } from "react"

export function Technical() {
  const [copied, setCopied] = useState(false)
  const command = "npm create shina-os@latest"

  const copyCommand = () => {
    navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const stack = ["React 19", "TypeScript 5", "Tailwind v4", "Framer Motion"]
  
  const changelog = [
    "New Messages App with E2E encryption simulation",
    "Memory Management System (RAM gates & overflows)",
    "100% Localization Parity (12 languages support)",
    "Vite 7 Migration for sub-ms HMR"
  ]

  return (
    <section className="container mx-auto px-4 py-20 bg-white/2">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        
        {/* Left: Stack & Quick Start */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-6">Built for Developers</h2>
            <div className="flex flex-wrap gap-2 mb-8">
              {stack.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-cyan-200">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#0a0a0a] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/5">
              <Terminal className="w-4 h-4 text-gray-500" />
              <span className="text-xs text-gray-500 font-mono">Quick Start</span>
            </div>
            <div className="p-6 flex items-center justify-between group">
              <code className="font-mono text-cyan-400">
                <span className="text-pink-500">$</span> {command}
              </code>
              <button 
                onClick={copyCommand}
                className="p-2 rounded hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Changelog */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 border border-white/5 rounded-2xl p-8 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Latest Release</h3>
            <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 text-xs font-mono">v0.8.4</span>
          </div>

          <ul className="space-y-4">
            {changelog.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-300">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

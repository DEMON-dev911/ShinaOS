import { motion } from "framer-motion"
import { Quote } from "lucide-react"

export function Philosophy() {
  return (
    <section className="container mx-auto px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-black/40 border border-white/10 p-12 rounded-3xl backdrop-blur-xl"
        >
          <Quote className="w-12 h-12 text-cyan-500/20 mx-auto mb-6" />
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            "What if the OS itself <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              is the game engine?
            </span>"
          </h2>
          
          <p className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
            shinaOS bridges the gap between simulation games like <span className="text-white">Hackmud</span>, <span className="text-white">Grey Hack</span>, and <span className="text-white">Bitburner</span>. 
            Instead of emulating a terminal inside a game engine, we built the game engine inside a web-based operating system.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

import { motion } from "framer-motion"
import { Activity, Cpu, Server, ShieldCheck } from "lucide-react"

export function SystemStatus() {
  const stats = [
    { label: "Version", value: "v0.8.4", icon: Server, color: "text-cyan-400" },
    { label: "Status", value: "Actively Developed", icon: Activity, color: "text-green-400" },
    { label: "Core", value: "Stable", icon: Cpu, color: "text-purple-400" },
    { label: "Security", value: "Patched", icon: ShieldCheck, color: "text-pink-400" },
  ]

  return (
    <div className="container mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
      >
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="group relative p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors backdrop-blur-md"
          >
            <div className="flex items-center gap-3 mb-2">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <span className="text-xs text-gray-500 font-mono uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="text-lg font-semibold text-gray-200 group-hover:text-white transition-colors">
              {stat.value}
            </div>
            
            {/* Corner accents */}
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/10 rounded-tr-sm opacity-50" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/10 rounded-bl-sm opacity-50" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

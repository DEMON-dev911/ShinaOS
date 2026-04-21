import { motion } from "framer-motion"
import { HardDrive, Layers, Terminal as TerminalIcon } from "lucide-react"

export function FeatureGrid() {
  const features = [
    {
      title: "Virtual User Space",
      description: "Persistent localStorage implementation with full rwx permission system and user groups.",
      icon: HardDrive,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10"
    },
    {
      title: "App Engine",
      description: "Complete window management system with process lifecycles, focusing, and z-index handling.",
      icon: Layers,
      color: "text-purple-400",
      bg: "bg-purple-500/10"
    },
    {
      title: "Bash-like Terminal",
      description: "Fully functional terminal supporting pipes, IO redirection, and custom binary execution.",
      icon: TerminalIcon,
      color: "text-pink-400",
      bg: "bg-pink-500/10"
    }
  ]

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          Core Architecture
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all hover:bg-white/10 backdrop-blur-md overflow-hidden"
            >
              <div className={`absolute top-0 right-0 p-32 ${feature.bg} blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity`} />
              
              <div className={`w-12 h-12 rounded-lg ${feature.bg} flex items-center justify-center mb-6`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>

              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-50">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

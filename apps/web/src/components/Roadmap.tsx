import { motion } from "framer-motion"

export function Roadmap() {
  const stages = [
    {
      stage: "Stage 0",
      title: "Foundation & Usability",
      desc: "Core OS architecture, filesystem, and basic application suite implementation.",
      status: "Completed",
      color: "bg-green-500"
    },
    {
      stage: "Stage 1",
      title: "Single-Player Hacking",
      desc: "Story mode campaign on Steam. Narrative-driven missions and hacking puzzles.",
      status: "In Progress",
      color: "bg-cyan-500"
    },
    {
      stage: "Stage 2",
      title: "Persistent Multiplayer",
      desc: "Shared world where every player's OS is a node in the global network.",
      status: "Planned",
      color: "bg-purple-500"
    }
  ]

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">Evolution Roadmap</h2>
        
        <div className="relative space-y-12 pl-8 md:pl-0">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2" />

          {stages.map((stage, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`relative flex items-center justify-between md:justify-normal ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="hidden md:block w-1/2" />
              
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-black border-2 border-white/20 z-10">
                <div className={`w-2 h-2 rounded-full ${stage.color} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`} />
              </div>

              <div className="w-full md:w-1/2 pl-8 md:pl-0 md:px-12">
                <div className="bg-white/5 border border-white/5 p-6 rounded-xl hover:border-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-mono px-2 py-1 rounded bg-white/5 ${stage.color.replace('bg-', 'text-')}`}>
                      {stage.stage}
                    </span>
                    <span className="text-xs text-gray-500">{stage.status}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{stage.title}</h3>
                  <p className="text-sm text-gray-400">{stage.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

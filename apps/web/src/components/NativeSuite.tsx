import { motion } from "framer-motion"
import { AppWindow, FolderOpen, Globe, Image as ImageIcon, Music, ShoppingBag } from "lucide-react"

export function NativeSuite() {
  const apps = [
    { name: "Finder", desc: "Drag-and-drop file management", icon: FolderOpen },
    { name: "App Store", desc: "Permission-based installations", icon: ShoppingBag },
    { name: "Notepad", desc: "Monaco-powered code editor", icon: AppWindow },
    { name: "Browser", desc: "Functional internet simulation", icon: Globe },
    { name: "Photos", desc: "Gallery with EXIF parsing", icon: ImageIcon },
    { name: "Music", desc: "Binary ID3 metadata player", icon: Music },
  ]

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Native Suite</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A complete ecosystem of pre-installed applications designed to mimic real-world operating system functionality.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {apps.map((app, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all cursor-default"
            >
              <div className="w-10 h-10 rounded-lg bg-black/50 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                <app.icon className="w-5 h-5 text-gray-300" />
              </div>
              <div>
                <div className="font-medium text-white">{app.name}</div>
                <div className="text-xs text-gray-500">{app.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

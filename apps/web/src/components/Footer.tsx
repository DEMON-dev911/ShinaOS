import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="text-center md:text-left">
            <div className="font-bold text-xl mb-1">shinaOS</div>
            <p className="text-sm text-gray-500">
              Open source hacking simulation framework.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Contribution Terms</a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Security</a>
            <a href="#" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-all text-sm">
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>Sponsor</span>
            </a>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-600 flex flex-col md:flex-row items-center justify-between">
          <p>© 2026 shinaOS Project. Distributed under MIT License.</p>
          <div className="mt-4 md:mt-0 flex items-center gap-2">
             <span>Maintained by</span>
             <a href="#" className="text-gray-400 hover:text-white underline decoration-dotted">The Vortex</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Sparkles, Compass } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-gray-800 bg-[#0b0f19]/80 backdrop-blur-md sticky top-0 z-50 py-4 px-6 md:px-12 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <div className="bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 p-2 rounded-lg shadow-lg shadow-orange-500/10">
          <Compass className="w-5 h-5 text-[#0b0f19]" />
        </div>
        <div>
          <span className="font-display font-semibold tracking-wide text-lg text-white">
            Brand Builder
          </span>
          <span className="hidden sm:inline-block ml-2 px-2 py-0.5 rounded text-[10px] uppercase font-mono tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Nano-Banana Engine
          </span>
        </div>
      </div>
      <div className="flex items-center space-x-2 text-xs font-mono text-gray-400">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>Imagining Products Across Mediums</span>
      </div>
    </header>
  );
}

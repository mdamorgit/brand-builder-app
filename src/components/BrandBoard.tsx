import { useState } from "react";
import { Grid, Eye, Compass, Palette, BookOpen, Layers, Check, Copy } from "lucide-react";
import { BrandData } from "../types";
import { BillboardMockup, NewspaperMockup, SocialPostMockup } from "./Mockups";
import { motion } from "motion/react";

interface BrandBoardProps {
  data: BrandData;
  productName: string;
}

export default function BrandBoard({ data, productName }: BrandBoardProps) {
  const [activeTab, setActiveTab] = useState<"all" | "billboard" | "newspaper" | "social">("all");
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const copyColorToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Brand Book Core Info Header */}
      <div className="bg-[#111827]/40 border border-gray-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm relative overflow-hidden">
        {/* Abstract vector backgrounds */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center space-x-2.5">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Global Brand Asset Book</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
              {productName}
            </h2>
            <p className="font-editorial italic text-lg text-gray-300 max-w-xl leading-relaxed">
              "{data.brandTagline}"
            </p>
          </div>

          {/* Palette Selector */}
          <div className="space-y-2.5 bg-gray-950/40 p-4 rounded-xl border border-gray-800/60 min-w-[220px]">
            <div className="flex items-center space-x-2 text-xs font-mono text-gray-400">
              <Palette className="w-3.5 h-3.5 text-indigo-400" />
              <span>Branding Color Scheme</span>
            </div>
            <div className="flex items-center space-x-3 pt-1.5">
              {data.brandPalette.map((hex, idx) => (
                <button
                  key={idx}
                  onClick={() => copyColorToClipboard(hex)}
                  className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
                  title="Click to copy hex"
                >
                  <div
                    className="w-10 h-10 rounded-full border border-white/10 shadow hover:scale-110 active:scale-95 transition-all duration-150"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-[9px] font-mono text-gray-400 mt-1.5 font-semibold group-hover:text-amber-400">
                    {copiedColor === hex ? "Copied" : hex}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs / Filters Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
        <div className="flex items-center space-x-3">
          <Compass className="w-4 h-4 text-gray-400" />
          <h3 className="text-xs uppercase font-mono tracking-widest text-gray-400">Visualization Studios</h3>
        </div>

        <div className="bg-gray-950/85 p-1 rounded-xl border border-gray-800 flex flex-wrap gap-1">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-3 py-1.5 text-xs font-medium font-mono uppercase tracking-wider rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeTab === "all" ? "bg-amber-500/10 text-amber-400 border border-amber-500/15" : "text-gray-400 hover:text-white"
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Full Board</span>
          </button>

          <button
            onClick={() => setActiveTab("billboard")}
            className={`px-3 py-1.5 text-xs font-medium font-mono uppercase tracking-wider rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeTab === "billboard" ? "bg-amber-500/10 text-amber-400 border border-amber-500/15" : "text-gray-400 hover:text-white"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Billboard</span>
          </button>

          <button
            onClick={() => setActiveTab("newspaper")}
            className={`px-3 py-1.5 text-xs font-medium font-mono uppercase tracking-wider rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeTab === "newspaper" ? "bg-amber-500/10 text-amber-400 border border-amber-500/15" : "text-gray-400 hover:text-white"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Newspaper</span>
          </button>

          <button
            onClick={() => setActiveTab("social")}
            className={`px-3 py-1.5 text-xs font-medium font-mono uppercase tracking-wider rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeTab === "social" ? "bg-amber-500/10 text-amber-400 border border-amber-500/15" : "text-gray-400 hover:text-white"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Social Post</span>
          </button>
        </div>
      </div>

      {/* Grid rendering list */}
      <div className="grid grid-cols-1 gap-8">
        {(activeTab === "all" || activeTab === "billboard") && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BillboardMockup data={data.billboard} productName={productName} />
          </motion.div>
        )}

        {(activeTab === "all" || activeTab === "newspaper") && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <NewspaperMockup data={data.newspaper} productName={productName} />
          </motion.div>
        )}

        {(activeTab === "all" || activeTab === "social") && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SocialPostMockup data={data.socialPost} productName={productName} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

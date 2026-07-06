import React, { useState } from "react";
import { Sparkles, Library, Layers, Target, Palette } from "lucide-react";
import { motion } from "motion/react";

interface ProductFormProps {
  onSubmit: (data: {
    productName: string;
    productDesc: string;
    targetAudience: string;
    coreColors: string;
  }) => void;
  isLoading: boolean;
}

const PRESETS = [
  {
    name: "Solas Coffee Dripper",
    desc: "A handcrafted terracotta ceramic coffee dripper with subtle raw beige speckles and a dual-loop geometric cork base.",
    audience: "Minimalist home coffee brewers and specialty coffee enthusiasts",
    style: "Warm earth tones, raw textured clay, organic sandstone canvas"
  },
  {
    name: "Zenith Glass Pen",
    desc: "A futuristic architectural retracting-nib glass-rod writing pen made of frosted cobalt glass and dark brushed titanium alloy.",
    audience: "Creative executives, calligraphers, and industrial designers",
    style: "Frosted cobalt blue, matte dark titanium graphite gray, structural shadows"
  },
  {
    name: "Aura Sandstone Diffuser",
    desc: "A spherical scent diffuser carved from solid blocks of porous red sandstone, showcasing desert canyon strata lines.",
    audience: "Wellness lifestyle advocates, interior architects, and sensory artists",
    style: "Deep brick red, warm terracotta sand, raw rock architecture"
  }
];

export default function ProductForm({ onSubmit, isLoading }: ProductFormProps) {
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [coreColors, setCoreColors] = useState("");

  const handleApplyPreset = (preset: typeof PRESETS[0]) => {
    setProductName(preset.name);
    setProductDesc(preset.desc);
    setTargetAudience(preset.audience);
    setCoreColors(preset.style);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim() || !productDesc.trim()) return;
    onSubmit({ productName, productDesc, targetAudience, coreColors });
  };

  return (
    <div className="bg-[#111827]/60 border border-gray-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl relative overflow-hidden">
      {/* Decorative gradient sphere inside */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
          <Library className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-display font-medium text-white">Create Brand Identity</h2>
          <p className="text-xs text-gray-400">Define your product and pick an aesthetic direction</p>
        </div>
      </div>

      {/* Preset Badges */}
      <div className="mb-8">
        <label className="block text-[11px] uppercase font-mono tracking-wider text-gray-400 mb-2.5">
          Select From Expert Preset Ideas
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="px-3.5 py-2 text-xs text-slate-300 bg-gray-900 border border-slate-800 hover:border-amber-500/40 hover:bg-slate-800/50 rounded-lg transition-all duration-200 cursor-pointer text-left flex items-start space-x-1.5"
            >
              <span>✨</span>
              <span>{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs uppercase font-mono tracking-wider text-gray-300 mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            Product Name *
          </label>
          <input
            type="text"
            required
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="e.g., Solas Ceramic Dripper"
            className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-all"
          />
        </div>

        <div>
          <label className="block text-xs uppercase font-mono tracking-wider text-gray-300 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            Product Physical Description *
          </label>
          <textarea
            required
            rows={3}
            value={productDesc}
            onChange={(e) => setProductDesc(e.target.value)}
            placeholder="Describe its materials, colors, texture, shape, details. Focus strictly on physical features for the best consistency."
            className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-all resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs uppercase font-mono tracking-wider text-gray-300 mb-2 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-indigo-400" />
              Target Audience (Optional)
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g., Professional architects, bakers..."
              className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-mono tracking-wider text-gray-300 mb-2 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-indigo-400" />
              Aesthetics & Colors (Optional)
            </label>
            <input
              type="text"
              value={coreColors}
              onChange={(e) => setCoreColors(e.target.value)}
              placeholder="e.g., Raw granite sand, charcoal sand"
              className="w-full px-4 py-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-all"
            />
          </div>
        </div>

        {/* Info box strictly no humans */}
        <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start space-x-3 text-xs text-amber-300/95 leading-relaxed">
          <span className="text-sm">💡</span>
          <p>
            <strong>Strict Human-Free Directive:</strong> Under this brand mandate, people/hands are strictly forbidden to visualize pure product integrity. All generated canvases will display zero human figures.
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading || !productName.trim() || !productDesc.trim()}
          className="w-full relative flex items-center justify-center space-x-2 py-4 px-6 bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 text-[#0b0f19] font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 transition-all duration-300 cursor-pointer shadow-lg shadow-amber-500/10 font-mono tracking-wider text-xs uppercase"
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-[#0b0f19] border-t-transparent rounded-full animate-spin" />
              <span>Synthesizing Brand Canvas...</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#0b0f19]" />
              <span>Imagine Brand Universe</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

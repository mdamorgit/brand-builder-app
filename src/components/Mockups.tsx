import { useState } from "react";
import { Copy, Check, ExternalLink, Calendar, Heart, Bookmark, MessageSquare, ChevronRight, Share, Info } from "lucide-react";
import { BrandMediumData } from "../types";
import { motion } from "motion/react";

interface MockupProps {
  data: BrandMediumData;
  productName: string;
}

export function BillboardMockup({ data, productName }: MockupProps) {
  const [copied, setCopied] = useState(false);

  const copyPrompt = () => {
    navigator.clipboard.writeText(data.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#111827]/30 border border-gray-850 rounded-2xl overflow-hidden shadow-xl hover:border-gray-700/50 transition-all duration-300">
      {/* Mockup Frame Header */}
      <div className="px-5 py-4 border-b border-gray-800 bg-[#0f172a]/40 flex justify-between items-center">
        <div className="flex items-center space-x-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <span className="font-mono text-xs text-gray-300 tracking-wider uppercase">Billboard Medium [16:9 Aspect]</span>
        </div>
        <button
          onClick={copyPrompt}
          className="flex items-center space-x-1 px-2.5 py-1 text-[10px] uppercase font-mono bg-gray-900 border border-gray-850 hover:bg-gray-800 rounded text-gray-400 cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? "Copied Prompt" : "Copy Prompt"}</span>
        </button>
      </div>

      {/* Actual Simulated Billboard Mockup */}
      <div className="p-6 bg-gray-950/80 flex flex-col items-center">
        {/* Outer Steel structure wrapping */}
        <div className="relative w-full max-w-4xl bg-gray-900 rounded-lg p-2 pb-0 shadow-2xl border border-gray-800">
          <div className="relative aspect-video w-full rounded overflow-hidden bg-gray-950 flex items-center justify-center">
            {data.image ? (
              <img
                src={data.image}
                alt={`${productName} Billboard`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-gray-600 font-mono text-xs text-center p-8">No image compiled</div>
            )}

            {/* Overlap Gradient & Billboard Text Overlay to demonstrate branding integration */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 flex flex-col justify-end">
              <span className="font-sans text-[9px] uppercase tracking-widest text-amber-400 font-bold">
                {productName}
              </span>
              <h3 className="font-display font-bold text-white text-[14px] md:text-[22px] leading-tight max-w-[80%] uppercase tracking-tight drop-shadow">
                {data.headline}
              </h3>
              <p className="font-sans text-[9px] md:text-[11px] text-gray-300 italic opacity-90 drop-shadow">
                {data.subtext}
              </p>
            </div>
          </div>
          {/* Billboard steel pole simulator */}
          <div className="flex justify-center -mt-0.5">
            <div className="w-4 h-12 bg-[#2d3748] border-x border-[#1a202c]" />
          </div>
          {/* Base concrete pad */}
          <div className="flex justify-center -mt-0.5">
            <div className="w-16 h-3 bg-gray-800 rounded-t" />
          </div>
        </div>
      </div>

      {/* Meta Specs & Copy Details */}
      <div className="p-5 border-t border-gray-850 bg-gray-900/10 space-y-4">
        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-amber-500 mb-1">Layout Aesthetic</h4>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">{data.aesthetic}</p>
        </div>
        <div className="pt-3 border-t border-gray-850">
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">Image Prompt Seed</h4>
          <p className="text-[11px] text-gray-400 font-mono bg-gray-950 p-2.5 rounded border border-gray-850/60 break-words leading-normal max-h-24 overflow-y-auto">
            {data.prompt}
          </p>
        </div>
      </div>
    </div>
  );
}

export function NewspaperMockup({ data, productName }: MockupProps) {
  const [copied, setCopied] = useState(false);

  const copyPrompt = () => {
    navigator.clipboard.writeText(data.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#111827]/30 border border-gray-850 rounded-2xl overflow-hidden shadow-xl hover:border-gray-700/50 transition-all duration-300">
      {/* Mockup Frame Header */}
      <div className="px-5 py-4 border-b border-b-gray-800 bg-[#0f172a]/40 flex justify-between items-center">
        <div className="flex items-center space-x-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-400" />
          <span className="font-mono text-xs text-gray-300 tracking-wider uppercase">Newspaper print [3:4 Vertical]</span>
        </div>
        <button
          onClick={copyPrompt}
          className="flex items-center space-x-1 px-2.5 py-1 text-[10px] uppercase font-mono bg-gray-900 border border-gray-850 hover:bg-gray-800 rounded text-gray-400 cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? "Copy Prompt" : "Copy Prompt"}</span>
        </button>
      </div>

      {/* Simulated Newsprint Block */}
      <div className="p-6 bg-[#eae4d5] text-[#1b1917] flex justify-center selection:bg-amber-300 selection:text-black">
        <div className="w-full max-w-md bg-[#faf8f5] p-5 shadow-2xl border border-[#d6cfb3] text-stone-900 space-y-4">
          
          {/* Newspaper Masthead Simulation */}
          <div className="text-center border-b-4 border-stone-800 pb-2.5">
            <h2 className="font-editorial italic font-bold text-lg tracking-widest text-[#292524] uppercase">
              The Daily Chronicle
            </h2>
            <div className="flex justify-between text-[8px] font-mono text-stone-600 border-t border-stone-300 pt-1 px-1">
              <span>Section B // Advertisment</span>
              <span>June 21, 2026</span>
              <span>Special Edition</span>
            </div>
          </div>

          <div className="space-y-3">
            {/* Headline with serif typographic scale */}
            <h3 className="font-editorial font-bold text-center text-xl tracking-tight leading-none text-stone-950 uppercase pt-2">
              {data.headline}
            </h3>

            {/* Simulated Newspaper Column Layout */}
            <div className="text-center font-sans tracking-tight leading-snug italic text-[11px] text-stone-700 max-w-xs mx-auto">
              "{data.subtext}"
            </div>

            {/* Vintage Clipped Image */}
            <div className="relative aspect-[3/4] w-full bg-[#dfd7bf] border-2 border-stone-850 p-1">
              {data.image ? (
                <img
                  src={data.image}
                  alt={`${productName} Newspaper Print`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter grayscale sepia-[20%] contrast-[130%]"
                />
              ) : (
                <div className="text-stone-600 font-mono text-xs text-center p-8">No image compiled</div>
              )}
              {/* Paper overlay pattern */}
              <div className="absolute inset-0 bg-stone-900/5 mix-blend-multiply pointer-events-none" />
            </div>

            {/* Small editorial notes at bottom */}
            <div className="grid grid-cols-2 gap-4 text-[7.5px] font-serif leading-snug border-t border-stone-300 pt-2 text-stone-600">
              <p className="indent-2">
                A masterpiece of form and ultimate structural integrity. Meticulously tested to satisfy demands of modern utility. Clean geometries make this product a classic addition to standard environments. Available at authorized retailers starting tomorrow.
              </p>
              <p className="indent-2">
                Designed primarily for minimal footprint, showcasing excellent craftsmanship. No human labor was compromised in framing these absolute silhouettes. Experience pure aesthetic balance beyond traditional boundaries.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Meta Specs & Copy Details */}
      <div className="p-5 border-t border-gray-850 bg-gray-900/10 space-y-4">
        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-amber-500 mb-1">Layout Aesthetic</h4>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">{data.aesthetic}</p>
        </div>
        <div className="pt-3 border-t border-gray-850">
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">Image Prompt Seed</h4>
          <p className="text-[11px] text-gray-400 font-mono bg-gray-950 p-2.5 rounded border border-gray-850/60 break-words leading-normal max-h-24 overflow-y-auto">
            {data.prompt}
          </p>
        </div>
      </div>
    </div>
  );
}

export function SocialPostMockup({ data, productName }: MockupProps) {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const copyPrompt = () => {
    navigator.clipboard.writeText(data.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#111827]/30 border border-gray-850 rounded-2xl overflow-hidden shadow-xl hover:border-gray-700/50 transition-all duration-300">
      {/* Mockup Frame Header */}
      <div className="px-5 py-4 border-b border-gray-850 bg-[#0f172a]/40 flex justify-between items-center">
        <div className="flex items-center space-x-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-violet-400" />
          <span className="font-mono text-xs text-gray-300 tracking-wider uppercase">Social Grid [1:1 Square]</span>
        </div>
        <button
          onClick={copyPrompt}
          className="flex items-center space-x-1 px-2.5 py-1 text-[10px] uppercase font-mono bg-gray-900 border border-gray-850 hover:bg-gray-800 rounded text-gray-400 cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? "Copy Prompt" : "Copy Prompt"}</span>
        </button>
      </div>

      {/* Simulated Social Post Block */}
      <div className="p-6 bg-slate-950 flex justify-center">
        <div className="w-full max-w-sm bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
          
          {/* Post Header */}
          <div className="px-4 py-3 flex justify-between items-center bg-gray-900">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-400 to-rose-600 flex items-center justify-center p-[2px]">
                <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center text-[10px] font-bold text-white uppercase">
                  {productName.substring(0, 2)}
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-white tracking-tight leading-none">{productName.toLowerCase().replace(/\s+/g, '')}</span>
                <span className="text-[9px] text-gray-400 font-mono mt-0.5">Sponsored</span>
              </div>
            </div>
            <button className="text-gray-400 hover:text-white">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Core 1:1 image post */}
          <div className="relative aspect-square w-full bg-gray-950 flex items-center justify-center">
            {data.image ? (
              <img
                src={data.image}
                alt={`${productName} Social Post`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-gray-600 font-mono text-xs text-center p-8">No image compiled</div>
            )}
          </div>

          {/* Interaction Bar */}
          <div className="px-4 py-2 bg-gray-900 border-t border-gray-800 flex justify-between items-center text-gray-300">
            <div className="flex space-x-3.5">
              <button onClick={() => setLiked(!liked)} className="hover:text-rose-500 transition-colors">
                <Heart className={`w-5 h-5 ${liked ? "fill-rose-500 text-rose-500" : ""}`} />
              </button>
              <button className="hover:text-white transition-colors">
                <MessageSquare className="w-5 h-5" />
              </button>
              <button className="hover:text-amber-400 transition-colors">
                <Share className="w-5 h-5" />
              </button>
            </div>
            <button onClick={() => setSaved(!saved)} className="hover:text-amber-400 transition-colors">
              <Bookmark className={`w-5 h-5 ${saved ? "fill-amber-400 text-amber-400" : ""}`} />
            </button>
          </div>

          {/* Captions Block */}
          <div className="px-4 pt-1 pb-4 bg-gray-900 text-xs text-gray-200 space-y-1">
            <p className="font-mono text-[9px] text-amber-400 uppercase tracking-widest">{data.headline}</p>
            <p className="leading-relaxed">
              <span className="font-semibold text-white mr-1.5">{productName.toLowerCase().replace(/\s+/g, '')}</span>
              {data.subtext}
            </p>
            <div className="text-[10px] text-gray-500 font-mono pt-1">
              View all 24 comments
            </div>
          </div>
        </div>
      </div>

      {/* Meta Specs & Copy Details */}
      <div className="p-5 border-t border-gray-850 bg-gray-900/10 space-y-4">
        <div>
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-amber-500 mb-1">Layout Aesthetic</h4>
          <p className="text-xs text-gray-300 font-sans leading-relaxed">{data.aesthetic}</p>
        </div>
        <div className="pt-3 border-t border-gray-850">
          <h4 className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1">Image Prompt Seed</h4>
          <p className="text-[11px] text-gray-400 font-mono bg-gray-950 p-2.5 rounded border border-gray-850/60 break-words leading-normal max-h-24 overflow-y-auto">
            {data.prompt}
          </p>
        </div>
      </div>
    </div>
  );
}

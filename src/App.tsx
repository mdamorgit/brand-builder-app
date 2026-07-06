import { useState } from "react";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import BrandBoard from "./components/BrandBoard";
import { BrandData } from "./types";
import { Sparkles, HelpCircle, Compass, Info, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState<string>("");
  const [brandData, setBrandData] = useState<BrandData | null>(null);
  const [productName, setProductName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const startLoadingSimulation = () => {
    const phases = [
      "Consulting virtual brand strategists...",
      "Analyzing product physical geometries...",
      "Enforcing strict human-free layout constraints...",
      "Creating billboards, newspaper sheets, and instagrids...",
      "Synthesizing visuals with the Nano-Banana engine (gemini-2.5-flash-image)...",
      "Assembling global brand book board..."
    ];
    let index = 0;
    setLoadingPhase(phases[0]);
    const interval = setInterval(() => {
      index++;
      if (index < phases.length) {
        setLoadingPhase(phases[index]);
      } else {
        clearInterval(interval);
      }
    }, 4500);
    return interval;
  };

  const handleCreateBrand = async (formData: {
    productName: string;
    productDesc: string;
    targetAudience: string;
    coreColors: string;
  }) => {
    setIsLoading(true);
    setError(null);
    setProductName(formData.productName);
    const intervalId = startLoadingSimulation();

    try {
      const response = await fetch("/api/brand/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      clearInterval(intervalId);

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to generate brand assets. Please try again.");
      }

      setBrandData(result.brandInfo);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected network error occurred.");
    } finally {
      setIsLoading(false);
      setLoadingPhase("");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-12 py-8 md:py-12 space-y-12">
        {/* Intro Banner */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white uppercase sm:normal-case">
            The Brand Builder
          </h1>
          <p className="text-sm md:text-base text-gray-400 font-sans leading-relaxed">
            Describe any product's characteristics and watch as the Nano-Banana engine generates consistent marketing campaigns across billboards, printed newspapers, and social grids—crafted cleanly, minimally, and strictly free of humans.
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="max-w-3xl mx-auto p-4 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl flex items-start space-x-3 text-sm leading-relaxed">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">Generation Paused</p>
              <p>{error}</p>
              <p className="text-xs text-rose-400/80">
                Ensure your API secrets are properly registered in <strong>Settings &gt; Secrets</strong> inside the Google AI Studio sidebar, or accept the paid-tier model flow terms if prompted.
              </p>
            </div>
          </div>
        )}

        {/* Core Layout split: Form & Render output */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Product Form */}
          <div className="lg:col-span-5">
            <ProductForm onSubmit={handleCreateBrand} isLoading={isLoading} />
          </div>

          {/* Right Block: Empty State or Results */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="bg-[#111827]/40 border border-gray-800 rounded-2xl p-8 text-center min-h-[400px] flex flex-col items-center justify-center space-y-6 backdrop-blur-sm shadow-xl"
                >
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
                    <Sparkles className="w-6 h-6 text-amber-400 absolute inset-0 m-auto animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-display font-medium text-white">Generating Brand DNA</h3>
                    <p className="text-xs font-mono text-amber-400 animate-pulse">{loadingPhase}</p>
                    <p className="text-[11px] text-gray-500 max-w-sm mx-auto leading-relaxed">
                      Nano-Banana is rendering 3 distinct custom aspect-ratio shots in parallel. This may take up to 20-30 seconds depending on complex detail synthesis.
                    </p>
                  </div>
                </motion.div>
              ) : brandData ? (
                <motion.div
                  key="assets"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-6"
                >
                  <BrandBoard data={brandData} productName={productName} />
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-[#111827]/20 border border-gray-800/60 rounded-2xl p-8 md:p-12 text-center min-h-[440px] flex flex-col items-center justify-center space-y-6"
                >
                  <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 shadow-inner">
                    <Compass className="w-6 h-6 text-indigo-400/80" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h3 className="text-lg font-display text-white font-medium">No Brand Generated Yet</h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Fill out the product traits on the left or select one of our curated expert seeds to immediately imagine a clean visual asset suite for your business.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left w-full max-w-lg pt-4 border-t border-gray-850">
                    <div className="space-y-1 bg-[#111827]/30 p-3 rounded-lg border border-gray-900">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-500">1. Slogan Copy</span>
                      <p className="text-[11px] text-gray-400 leading-normal">Tailored copy headlines matching target audience tone.</p>
                    </div>
                    <div className="space-y-1 bg-[#111827]/30 p-3 rounded-lg border border-gray-900">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-500">2. Layout Specs</span>
                      <p className="text-[11px] text-gray-400 leading-normal">Palette color selections and unique visual specs automatically extracted.</p>
                    </div>
                    <div className="space-y-1 bg-[#111827]/30 p-3 rounded-lg border border-gray-900">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-500">3. Human-Free</span>
                      <p className="text-[11px] text-gray-400 leading-normal">Pure geometrical and environmental focus on the product.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-900 bg-gray-950/80 py-6 px-12 text-center text-xs text-gray-500 font-mono mt-20">
        <p>© 2026 Brand Builder. Powered by standard GenAI Nano-Banana model image pipelines.</p>
      </footer>
    </div>
  );
}

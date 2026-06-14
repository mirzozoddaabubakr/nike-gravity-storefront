"use client";

import { motion, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import MagneticButton from "@/components/MagneticButton";
import { useCart } from "@/hooks/useCart";
import VideoSequenceScrubber from "@/components/VideoSequenceScrubber";
import UniverseCanvas from "@/components/UniverseCanvas";
import GlassPanel from "@/components/GlassPanel";
import { withBasePath } from "@/lib/site";

const ROOM_THEMES: Record<string, { title: string, price: string, upper: string, midsole: string, env: string }> = {
  "prod_x1": { title: "Model X-1", price: "$240.00", upper: "Reactive Polymer Mesh", midsole: "Segmented Foam", env: "City" },
  "prod_l1": { title: "Lumina Core", price: "$320.00", upper: "Luminescent Knit", midsole: "Capacitor Unit", env: "Studio" },
  "prod_c1": { title: "Core Lite", price: "$160.00", upper: "Lifestyle Weave", midsole: "EVA Blend", env: "Dawn" },
  "prod_c2": { title: "Core Pro", price: "$190.00", upper: "Competition Mesh", midsole: "Carbon Plate", env: "Sunset" },
  "prod_a1": { title: "Zero-G Socks", price: "$40.00", upper: "Compressive Knit", midsole: "N/A", env: "Warehouse" },
  "prod_x2": { title: "Model X-2 Concept", price: "$280.00", upper: "Translucent Icy Layer", midsole: "Proto-Foam", env: "Apartment" },
  "default": { title: "Concept Silhouette", price: "$280.00", upper: "Unknown", midsole: "Unknown", env: "Void" }
};

export default function ProductDetailClient({ id }: { id: string }) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const { addToCart, isAdding } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("US 10");

  const themeConfig = ROOM_THEMES[id] || ROOM_THEMES["default"];

  return (
    <main ref={containerRef} className="relative w-full min-h-[300vh] bg-background text-foreground">

      <UniverseCanvas />

      <div className="flex flex-col lg:flex-row w-full h-full max-w-[1800px] mx-auto relative z-10">

        <div className="w-full lg:w-1/2 h-[60vh] lg:h-screen sticky top-0 flex items-center justify-center p-6 lg:p-16 z-10">
            <div className="w-full max-w-[800px] flex items-center justify-center filter drop-shadow-[0_0_80px_rgba(var(--accent-rgb),0.1)]">
              <VideoSequenceScrubber
                scrollYProgress={scrollYProgress}
                videoSrc={withBasePath(`/videos/sequences/${id}.mp4`)}
              />
            </div>

            <div className="absolute top-12 left-12 hidden lg:flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-black uppercase tracking-[0.4em] text-accent">Structural Analysis</span>
                <div className="w-32 h-[1px] bg-accent/30 relative">
                  <motion.div
                    animate={{ left: ["0%", "100%", "0%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 w-8 h-[1px] bg-accent shadow-[0_0_10px_rgba(var(--accent-rgb),1)]"
                  />
                </div>
              </div>
              <div className="text-[10px] font-mono text-foreground/20">STATUS: INITIALIZING...</div>
            </div>

            <div className="absolute bottom-12 left-12 hidden lg:flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/40">Unit Synchronized</span>
              </div>
              <div className="text-[10px] font-mono text-foreground/20">COORD: 40.7128° N, 74.0060° W</div>
              <div className="text-[8px] font-mono text-foreground/10 mt-2">ENCRYPTION: AES-256 QUANTUM</div>
            </div>

            <div className="absolute top-12 right-12 hidden lg:flex flex-col items-end gap-2 text-right">
              <span className="text-[8px] font-black uppercase tracking-[0.4em] text-foreground/20">Loadout Ver.</span>
              <span className="text-[10px] font-mono text-foreground/40">QL-2026-X1</span>
            </div>
        </div>

        <div className="w-full lg:w-1/2 pt-[15vh] lg:pt-[25vh] pb-[30vh] px-6 lg:px-24 flex flex-col gap-32 z-20">

          <section className="min-h-[70vh] flex flex-col justify-center">
            <div className="pb-16 border-b border-white/10">
              <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Quantum Loadout</span>
              <AnimatedTextReveal text={themeConfig.title} className="text-7xl md:text-[8rem] font-black uppercase tracking-tighter mb-4 leading-[0.8]" />
              <div className="flex items-center gap-6 mt-8">
                <span className="text-4xl font-black">{themeConfig.price}</span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] font-black uppercase tracking-widest text-white/40">In Stock</span>
              </div>

              <div className="w-full flex flex-col gap-12 mt-20">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="font-black text-xs tracking-[0.2em] uppercase text-white/40">Select Calibration (Size)</h4>
                    <button className="text-[10px] font-black text-accent hover:underline underline-offset-8 uppercase tracking-widest">Sizing Charts +</button>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {['US 8', 'US 9', 'US 10', 'US 11'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-5 rounded-xl font-black uppercase text-xs tracking-widest transition-all duration-300 border ${
                          selectedSize === size
                            ? 'bg-accent text-accent-foreground border-accent shadow-[0_0_30px_rgba(var(--accent-rgb),0.3)]'
                            : 'bg-white/5 border-white/5 text-white/60 hover:border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <MagneticButton className="w-full">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => addToCart(`${id}-${selectedSize}`)}
                    disabled={isAdding}
                    className="w-full py-8 bg-white text-black rounded-2xl font-black uppercase tracking-[0.3em] text-sm disabled:opacity-50 hover:bg-accent hover:shadow-[0_0_50px_rgba(var(--accent-rgb),0.5)] transition-all"
                  >
                    {isAdding ? 'Syncing...' : `Initialize Sequence`}
                  </motion.button>
                </MagneticButton>
              </div>
            </div>
          </section>

          <section className="flex flex-col justify-center">
             <GlassPanel className="p-12 border-white/10 bg-white/[0.01] hover:border-accent/20 transition-all duration-700 relative overflow-hidden group/spec">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent group-hover/spec:via-accent/60 transition-all duration-700" />
                <h3 className="text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-10 block">Hardware Specs</h3>
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-12 leading-tight">Quantum Shielding.</h2>
                <div className="w-full">
                   <ul className="space-y-8 font-black uppercase tracking-widest text-sm">
                     <li className="flex justify-between border-b border-white/5 pb-6">
                       <span className="text-white/30">Chassis</span>
                       <span className="text-right text-white/80">{themeConfig.upper}</span>
                     </li>
                     <li className="flex justify-between border-b border-white/5 pb-6">
                       <span className="text-white/30">Capacitor</span>
                       <span className="text-right text-white/80">{themeConfig.midsole}</span>
                     </li>
                     <li className="flex justify-between">
                       <span className="text-white/30">Optics</span>
                       <span className="text-accent">{themeConfig.env} Reactive</span>
                     </li>
                   </ul>
                </div>
             </GlassPanel>
          </section>

          <section className="flex flex-col justify-center mb-32">
             <div className="max-w-xl">
               <h3 className="text-foreground/20 text-[10px] font-black uppercase tracking-[0.3em] mb-8">Engineering Philosophy</h3>
               <p className="text-2xl md:text-3xl font-bold text-foreground/60 leading-tight">
                  We built the <span className="text-foreground">Model X-1</span> to be an extension of the nervous system. The kinetic footprint becomes invisible when the geometry is perfect.
               </p>
               <div className="w-20 h-1 bg-accent mt-12" />
             </div>
          </section>

        </div>
      </div>
    </main>
  );
}

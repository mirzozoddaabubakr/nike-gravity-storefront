"use client";

import { motion, useScroll } from "framer-motion";
import { useRef, useState, use } from "react";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import MagneticButton from "@/components/MagneticButton";
import { useCart } from "@/hooks/useCart";
import ImageSequenceScrubber from "@/components/ImageSequenceScrubber";

// Dynamic Themes
const ROOM_THEMES: Record<string, { title: string, price: string, upper: string, midsole: string, env: string }> = {
  "prod_x1": { title: "Model X-1", price: "$240.00 USD", upper: "Reactive Polymer Mesh", midsole: "Segmented Foam", env: "City" }, 
  "prod_l1": { title: "Lumina Core", price: "$320.00 USD", upper: "Luminescent Knit", midsole: "Capacitor Unit", env: "Studio" }, 
  "prod_c1": { title: "Core Lite", price: "$160.00 USD", upper: "Lifestyle Weave", midsole: "EVA Blend", env: "Dawn" }, 
  "prod_c2": { title: "Core Pro", price: "$190.00 USD", upper: "Competition Mesh", midsole: "Carbon Plate", env: "Sunset" }, 
  "prod_a1": { title: "Zero-G Socks", price: "$40.00 USD", upper: "Compressive Knit", midsole: "N/A", env: "Warehouse" }, 
  "prod_x2": { title: "Model X-2 Concept", price: "$280.00 USD", upper: "Translucent Icy Layer", midsole: "Proto-Foam", env: "Apartment" },
  "default": { title: "Concept Silhouette", price: "$280.00 USD", upper: "Unknown", midsole: "Unknown", env: "Void" }
};

const getSequencePath = (id: string, frameNum: string) => {
  switch(id) {
    case "prod_c1": return `/animation_frames_1/Product_animation_reveals_202603222033 (1)_${frameNum}.jpg`;
    case "prod_x1": return `/animation_frames_2/Product_animation_reveals_202603222039 (1)_${frameNum}.jpg`;
    case "prod_l1": return `/animation_frames_3/Product_animation_reveals_202603222059_${frameNum}.jpg`;
    case "prod_c2": return `/animation_frames/Product_animation_reveals_202603222033_${frameNum}.jpg`;
    case "prod_x2": return `/animation_frames_x2/Product_animation_reveals_202603222039 (2)_${frameNum}.jpg`;
    case "prod_a1": return `/animation_frames_socks/Product_animation_reveals_202603222039_${frameNum}.jpg`;
    default: return `/animation_frames/Product_animation_reveals_202603222033_${frameNum}.jpg`;
  }
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const { addToCart, isAdding } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("US 10");

  const themeConfig = ROOM_THEMES[resolvedParams.id] || ROOM_THEMES["default"];

  return (
    <main ref={containerRef} className="relative w-full min-h-[300vh] bg-background font-sans selection:bg-accent selection:text-white">
      <div className="flex flex-col lg:flex-row w-full h-full max-w-[1800px] mx-auto">
        
        {/* LEFT COLUMN: UNIVERSAL FRAME SCRUBBER */}
        <div className="w-full lg:w-1/2 h-[60vh] lg:h-screen sticky top-0 flex items-center justify-center p-6 lg:p-16 z-10 lg:pl-16">
            <div className="w-full max-w-[800px] flex items-center justify-center">
              <ImageSequenceScrubber 
                scrollYProgress={scrollYProgress}
                frameCount={80}
                imagePathBuilder={(frame) => `/images/sequences/${resolvedParams.id}/${frame}.webp`}
              />
            </div>
        </div>

        {/* RIGHT COLUMN: SCROLLING STORYTELLING & COMMERCE */}
        <div className="w-full lg:w-1/2 pt-[10vh] lg:pt-[25vh] pb-[30vh] px-6 lg:px-24 flex flex-col gap-24 lg:gap-32 z-20">
          
          <section className="min-h-[70vh] flex flex-col justify-center">
            <div className="bg-background border-b-8 border-foreground pb-12">
              <h1 className="text-sm font-black uppercase tracking-widest text-[#86868b] mb-4">Performance Series</h1>
              <AnimatedTextReveal text={themeConfig.title} className="text-6xl md:text-[6rem] font-black uppercase tracking-tighter mb-4 leading-none" />
              <AnimatedTextReveal text={themeConfig.price} className="text-3xl font-bold mb-12" delay={0.1} />
              
              <div className="w-full flex flex-col gap-8 mt-12">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-black text-sm tracking-widest uppercase">Select Size</h4>
                    <button className="text-xs font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest">Size Guide</button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {['US 8', 'US 9', 'US 10', 'US 11'].map((size) => (
                      <button 
                        key={size} 
                        onClick={() => setSelectedSize(size)}
                        className={`py-4 font-black uppercase text-sm transition-all duration-300 border-2 ${
                          selectedSize === size 
                            ? 'border-foreground bg-foreground text-background scale-[0.98]' 
                            : 'border-border text-foreground hover:border-foreground bg-background hover:bg-secondary'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                
                <MagneticButton className="w-full">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addToCart(`${resolvedParams.id}-${selectedSize}`)} 
                    disabled={isAdding}
                    className="w-full py-6 bg-accent text-white font-black uppercase tracking-widest text-lg disabled:opacity-50 hover:bg-accent/90 transition-colors shadow-2xl shadow-accent/20"
                  >
                    {isAdding ? 'Adding To Bag...' : `Add to Bag`}
                  </motion.button>
                </MagneticButton>
              </div>
            </div>
          </section>

          <section className="flex flex-col justify-center">
             <div className="bg-foreground text-background p-8 md:p-12">
               <h3 className="text-sm font-black uppercase tracking-widest text-[#86868b] mb-6">Construction</h3>
               <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 max-w-lg leading-tight">Engineered Enclosure.</h2>
               <p className="text-xl text-background/80 leading-relaxed max-w-lg mb-10 font-bold">
                  Each silhouette exists in its own structural containment architecture.
               </p>
               <div className="max-w-lg w-full">
                  <ul className="space-y-6 font-bold text-lg">
                    <li className="flex justify-between border-b border-[#333] pb-4"><span className="text-[#86868b]">Upper</span><span className="text-right w-1/2">{themeConfig.upper}</span></li>
                    <li className="flex justify-between border-b border-[#333] pb-4"><span className="text-[#86868b]">Midsole</span><span className="text-right w-1/2">{themeConfig.midsole}</span></li>
                    <li className="flex justify-between"><span className="text-[#86868b]">Environment</span><span className="capitalize text-accent">{themeConfig.env} Optics</span></li>
                  </ul>
               </div>
             </div>
          </section>

           <section className="flex flex-col justify-center mb-32">
             <div className="border-[4px] border-foreground p-8 md:p-12">
               <h3 className="text-sm font-black uppercase tracking-widest text-[#86868b] mb-6">Geometry</h3>
               <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 max-w-lg leading-tight">Sculpted Containment.</h2>
               <p className="text-xl text-foreground/80 leading-relaxed max-w-lg font-bold">
                  We engineered unique physical enclosures for every model. The kinetic footprint becomes visible before it hits the track.
               </p>
             </div>
          </section>

        </div>
      </div>
    </main>
  );
}

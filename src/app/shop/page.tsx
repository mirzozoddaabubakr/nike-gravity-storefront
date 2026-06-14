"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import Image from "next/image";
import Link from "next/link";
import UniverseCanvas from "@/components/UniverseCanvas";
import GlassPanel from "@/components/GlassPanel";

const CATEGORIES = ["All", "Performance", "Lifestyle", "Limited Edition"];

const PRODUCTS = [
  { id: "prod_x1", name: "Model X-1", price: "240.00", category: "Performance", img: "/images/model_x1.png" },
  { id: "prod_l1", name: "Lumina Core", price: "320.00", category: "Limited Edition", img: "/images/lumina_core.png" },
  { id: "prod_c1", name: "Core Lite", price: "160.00", category: "Lifestyle", img: "/images/core_lite.png" },
  { id: "prod_c2", name: "Core Pro", price: "190.00", category: "Performance", img: "/images/core_pro.webp" },
  { id: "prod_a1", name: "Zero-G Socks", price: "40.00", category: "Lifestyle", img: "/images/zero_g_socks.webp" },
  { id: "prod_x2", name: "Model X-2 Concept", price: "280.00", category: "Limited Edition", img: "/images/model_x2.webp" },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredProducts = PRODUCTS.filter(p => activeCategory === "All" || p.category === activeCategory);

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden pb-48">
      <UniverseCanvas />
      
      <div className="relative z-10 pt-40 px-6 md:px-12 max-w-[1700px] mx-auto">
        
        {/* Header & Filter */}
        <section className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-32 border-b border-white/5 pb-16">
          <div className="flex flex-col gap-4">
             <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em]">Unit Selection</span>
             <AnimatedTextReveal text="FOUNDRY." className="text-[12vw] font-black tracking-tighter leading-[0.8]" />
          </div>
          
          <GlassPanel className="p-2 rounded-2xl border-white/5 bg-white/5 flex gap-2 backdrop-blur-3xl">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${
                  activeCategory === cat 
                    ? 'bg-accent text-accent-foreground shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)]' 
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </GlassPanel>
        </section>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, filter: "blur(20px)", scale: 0.95 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0, filter: "blur(20px)", scale: 0.95 }}
                transition={{ 
                  duration: 0.8, 
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className="group relative"
              >
                <Link href={`/product/${product.id}`}>
                  <GlassPanel className="relative aspect-[4/5] p-10 flex flex-col justify-between border-white/5 bg-white/[0.02] hover:border-accent/30 transition-all duration-700 overflow-hidden">
                    
                    {/* HUD Scan Line */}
                    <motion.div 
                      animate={{ top: ["0%", "100%", "0%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 w-full h-[1px] bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" 
                    />

                    <div className="relative z-10 flex flex-col gap-2">
                       <span className="text-accent text-[8px] font-black uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-all duration-500">Available Unit</span>
                       <h3 className="text-3xl font-black uppercase tracking-tighter text-white">{product.name}</h3>
                       <span className="text-xs font-mono text-white/30 tracking-widest uppercase">{product.category}</span>
                    </div>

                    <div className="relative w-full h-full flex items-center justify-center p-12">
                       <div className="absolute inset-0 bg-accent opacity-0 group-hover:opacity-[0.03] blur-[100px] transition-opacity duration-700" />
                       <motion.div 
                         whileHover={{ scale: 1.15, rotate: -5 }}
                         className="relative w-full h-full"
                       >
                         <Image 
                           src={product.img} 
                           alt={product.name} 
                           fill 
                           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                           className="object-contain filter drop-shadow-[0_40px_100px_rgba(0,0,0,0.8)]"
                         />
                       </motion.div>
                    </div>

                    <div className="relative z-10 flex justify-between items-end">
                       <span className="text-2xl font-black text-white transition-all group-hover:text-accent">${product.price}</span>
                       <button className="px-6 py-2 border border-white/10 rounded-full text-[8px] font-black uppercase tracking-widest text-white/40 group-hover:border-accent group-hover:text-accent transition-all">
                          Initialize
                       </button>
                    </div>

                  </GlassPanel>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}

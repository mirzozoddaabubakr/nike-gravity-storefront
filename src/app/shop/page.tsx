"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";

const CATEGORIES = ["All", "Running", "Lifestyle", "Limited", "Accessories"];

const MOCK_PRODUCTS = [
  { id: "prod_x1", name: "Model X-1", price: "$240", tag: "Running", image: "/images/model_x1.webp" },
  { id: "prod_l1", name: "Lumina Core", price: "$320", tag: "Limited", image: "/images/lumina_core.webp" },
  { id: "prod_c1", name: "Core Lite", price: "$160", tag: "Lifestyle", image: "/images/core_lite.webp" },
  { id: "prod_c2", name: "Core Pro", price: "$190", tag: "Running", image: "/images/core_pro.webp" },
  { id: "prod_a1", name: "Zero-G Socks", price: "$40",  tag: "Accessories", image: "/images/zero_g_socks.webp" },
  { id: "prod_x2", name: "Model X-2 Concept", price: "$280", tag: "Limited", image: "/images/model_x2.webp" },
];

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts = MOCK_PRODUCTS.filter(
    (p) => activeFilter === "All" || p.tag === activeFilter
  );

  return (
    <main className="min-h-screen pt-40 px-6 lg:px-16 max-w-[1800px] mx-auto pb-48 font-sans selection:bg-accent selection:text-white">
      
      {/* 1. Shop Header & Minimal Filters */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12 relative z-20 border-b-[4px] border-foreground pb-12">
        <div>
          <AnimatedTextReveal 
            text="The Division." 
            className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter mb-6 block leading-none" 
          />
          <p className="text-2xl font-bold max-w-md uppercase tracking-wide">
            Performance hardware.
          </p>
        </div>
        
        {/* Solid Sharp Filter Bar */}
        <div className="sticky top-24 z-30">
          <div className="flex gap-2 overflow-x-auto max-w-full md:max-w-max hide-scrollbar">
            {CATEGORIES.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-8 py-3 font-black uppercase text-sm transition-all duration-300 border-2 ${
                  activeFilter === cat 
                    ? 'border-foreground bg-foreground text-background scale-[0.98]' 
                    : 'border-border text-foreground hover:border-foreground bg-background hover:bg-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Structured Product Grid (Athletic) */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, i) => (
            <motion.div 
              layout 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 300, damping: 30, delay: i * 0.05 }}
              key={product.id} 
              className="group relative flex flex-col bg-secondary/50 dark:bg-secondary/20 p-8 border-[4px] border-transparent hover:border-foreground transition-colors duration-300"
            >
              {/* Image-First Sharp Card */}
              <Link href={`/product/${product.id}`} className="block relative w-full aspect-square md:aspect-[4/5] overflow-hidden mb-6 cursor-pointer">
                 <motion.div className="w-full h-full relative" whileHover={{ scale: 1.08 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
                   <Image 
                     src={product.image}
                     alt={product.name}
                     fill
                     className="object-contain object-center drop-shadow-xl"
                     sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                   />
                 </motion.div>
              </Link>
              
              {/* Aggressive Metadata */}
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="bg-foreground text-background px-3 py-1 text-[0.65rem] font-black uppercase tracking-widest self-start mb-3">
                    {product.tag}
                  </span>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="text-3xl font-black uppercase tracking-tighter text-foreground group-hover:text-accent transition-colors">{product.name}</h3>
                  </Link>
                </div>
                
                <span className="text-2xl font-black text-foreground">
                  {product.price}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </main>
  );
}

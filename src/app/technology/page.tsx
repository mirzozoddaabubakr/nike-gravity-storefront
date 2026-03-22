"use client";

import { motion } from "framer-motion";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import Image from "next/image";

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans pt-40 pb-48">
      {/* 1. Header Area */}
      <section className="px-6 lg:px-16 max-w-[1800px] mx-auto mb-32 flex flex-col items-center text-center">
        <h1 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8">Engineering & Materials</h1>
        <AnimatedTextReveal 
          text="The Anatomy of Motion." 
          className="text-5xl md:text-[6rem] font-bold tracking-tighter leading-none mb-8" 
        />
        <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl font-medium">
          Every component exists to eliminate resistance. No decorative overlays, no excess weight. Pure kinetic efficiency.
        </p>
      </section>

      {/* 2. Core Material Diagram */}
      <section className="px-6 lg:px-16 max-w-[1800px] mx-auto flex flex-col lg:flex-row gap-16 items-center mb-40">
        <div className="w-full lg:w-1/2 flex flex-col gap-12 order-2 lg:order-1">
          <div>
            <h3 className="text-3xl font-bold tracking-tight mb-4">Reactive Polymer Mesh</h3>
            <p className="text-lg text-muted-foreground font-medium leading-relaxed">
              Woven from continuous strands of high-tensile polymer, the upper adapts dynamically to the foot's thermal expansion during peak exertion. Strategic laser perforations reduce thermal load by 18% compared to standard meshes constraints.
            </p>
          </div>
          <div className="h-[1px] w-full bg-border" />
          <div>
            <h3 className="text-3xl font-bold tracking-tight mb-4">Kinetic Capacitor Midsole</h3>
            <p className="text-lg text-muted-foreground font-medium leading-relaxed">
              We discarded standard EVA foams. Our segmented mid-layer architecture acts as a mechanical spring, compressing under heel strike and rebounding violently at toe-off, delivering 88% overall energy return.
            </p>
          </div>
        </div>
        
        <div className="w-full lg:w-1/2 aspect-square relative bg-secondary rounded-[2rem] overflow-hidden order-1 lg:order-2 border border-border/40">
           {/* Grounded Material Action Shot instead of abstract space */}
           <Image 
             src="/images/macro_material.webp"
             alt="Close up of Reactive Polymer Mesh and Midsole"
             fill
             className="object-cover"
           />
           {/* HUD / Diagram Overlay Lines */}
           <div className="absolute top-1/4 left-[10%] w-32 md:w-48 h-[1px] bg-white mix-blend-difference" />
           <div className="absolute top-1/4 left-[10%] -translate-y-[150%] text-xs font-bold uppercase tracking-widest text-white mix-blend-difference">Tensile Mesh</div>
           
           <div className="absolute bottom-1/3 right-[10%] w-32 md:w-48 h-[1px] bg-white mix-blend-difference" />
           <div className="absolute bottom-1/3 right-[10%] -translate-y-[150%] text-xs font-bold uppercase tracking-widest text-white mix-blend-difference">Capacitor Unit</div>
        </div>
      </section>
      
      {/* 3. Structural Specs List */}
      <section className="px-6 lg:px-16 max-w-[1800px] mx-auto flex flex-col items-center mb-24">
         <div className="w-full max-w-4xl bg-secondary rounded-[2rem] p-8 md:p-16 border border-border/40">
            <h2 className="text-3xl font-bold tracking-tight mb-10 text-center">Technical Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 text-lg font-medium">
              <div className="flex flex-col gap-2 border-b border-border/50 pb-4">
                 <span className="text-sm text-muted-foreground">Geometry</span>
                 <span>8mm Offset (24mm Forefoot, 32mm Heel)</span>
              </div>
              <div className="flex flex-col gap-2 border-b border-border/50 pb-4">
                 <span className="text-sm text-muted-foreground">Weight</span>
                 <span>195g (US Men's 9)</span>
              </div>
              <div className="flex flex-col gap-2 border-b border-border/50 pb-4 md:border-b-0 md:pb-0">
                 <span className="text-sm text-muted-foreground">Traction</span>
                 <span>Micro-carbon rubber (Strategic zones)</span>
              </div>
              <div className="flex flex-col gap-2">
                 <span className="text-sm text-muted-foreground">Lacing</span>
                 <span>Asymmetrical lockdown array</span>
              </div>
            </div>
         </div>
      </section>

    </main>
  );
}

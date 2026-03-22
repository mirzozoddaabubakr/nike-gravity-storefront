"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import MagneticButton from "@/components/MagneticButton";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

// Aggressive parallax sweeps
  const heroScale = useTransform(scrollYProgress, [0, 0.4], [1, 1.15]);
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, 150]);

  return (
    <main ref={containerRef} className="relative w-full bg-background flex flex-col font-sans selection:bg-accent selection:text-white">
      
      {/* 1. ATHLETIC CAMPAIGN HERO (Full Bleed, High Intensity) */}
      <section className="relative h-[100svh] w-full overflow-hidden bg-black flex flex-col justify-end pb-12 lg:pb-24 px-6 lg:px-16 text-white pt-32">
        <motion.div style={{ scale: heroScale, y: heroY }} className="absolute inset-0 z-0">
           <Image 
              src="/images/core_pro.webp"
              alt="Model X-1 Performance Footwear"
              fill
              className="object-cover object-center lg:object-top"
              priority
           />
           {/* Aggressive gradient to ensure brutalist text legibility */}
           <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/60 to-transparent" />
           <div className="absolute inset-0 bg-black/20" /> {/* Slight global dim */}
        </motion.div>
        
        <div className="relative z-10 w-full max-w-[1800px] mx-auto flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.1 }}
          >
            <h1 className="text-[14vw] lg:text-[11vw] font-black uppercase tracking-tighter leading-[0.8] drop-shadow-2xl">
              Defy<br/>Gravity.
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4"
          >
            <MagneticButton>
              <Link href="/shop" className="inline-flex items-center justify-center bg-white text-black px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm transition-transform hover:scale-105 active:scale-95">
                Shop The Core Series
              </Link>
            </MagneticButton>
            <p className="text-xl md:text-2xl font-semibold max-w-sm leading-tight text-white/90">
              Maximum kinetic return. Zero excess weight.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. STRUCTURAL STATEMENT (Sharp Contrast Blocks) */}
      <section className="relative min-h-[60vh] w-full bg-background text-foreground py-32 px-6 lg:px-16 flex flex-col justify-center border-b-[8px] border-black dark:border-white">
        <div className="max-w-[1800px] mx-auto w-full flex flex-col lg:flex-row gap-16 items-start">
          <div className="w-full lg:w-2/3">
             <h2 className="text-sm font-black uppercase tracking-widest text-[#86868b] mb-8">Performance Architecture</h2>
             <AnimatedTextReveal text="WE DID NOT INVENT MOVEMENT." className="text-6xl md:text-[7rem] font-black uppercase tracking-tighter leading-[0.85] block" />
             <AnimatedTextReveal text="WE PERFECTED IT." className="text-6xl md:text-[7rem] font-black uppercase tracking-tighter leading-[0.85] text-accent block mt-4" delay={0.15} />
          </div>
          <div className="w-full lg:w-1/3 flex flex-col gap-8 lg:mt-32">
             <p className="text-2xl font-bold leading-snug">
                The asymmetrical chassis acts as a kinetic capacitor. It does not simply absorb impact—it weaponizes it.
             </p>
             <Link href="/technology" className="text-lg font-black uppercase tracking-widest hover:text-accent transition-colors underline-offset-8 decoration-4 hover:underline self-start">
               Explore The Physics +
             </Link>
          </div>
        </div>
      </section>

      {/* 3. AGGRESSIVE PRODUCT GRID TEASER */}
      <section className="relative w-full py-32 bg-secondary/30">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-16">
          <div className="flex justify-between items-end mb-16">
             <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">The Drop.</h2>
             <Link href="/shop" className="hidden border-2 border-foreground rounded-full px-6 py-3 font-bold uppercase tracking-widest text-sm hover:bg-foreground hover:text-background transition-colors md:inline-flex">
                View Entire Collection
             </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Massive Hero Card */}
            <Link href="/product/prod_x1" className="group relative w-full aspect-square md:aspect-[4/3] bg-[#f2f2f2] dark:bg-[#111] overflow-hidden flex flex-col justify-between p-8 md:p-12 hover:shadow-2xl transition-shadow duration-500">
              <div className="relative z-10 flex justify-between items-start">
                <span className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-black uppercase tracking-widest">Running</span>
                <span className="text-2xl font-black">$240</span>
              </div>
              
              <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                <motion.div 
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="w-full h-full relative z-0"
                >
                  <Image 
                     src="/images/model_x1.webp"
                     alt="Model X-1"
                     fill
                     sizes="(max-width: 768px) 100vw, 50vw"
                     className="object-contain p-12 drop-shadow-2xl"
                  />
                </motion.div>
              </div>

              <div className="relative z-10 mt-auto">
                <h3 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter">Model X-1</h3>
              </div>
            </Link>

            {/* Stacked Cards */}
            <div className="flex flex-col gap-8 lg:gap-12">
              <Link href="/product/prod_c2" className="group relative w-full h-[50%] bg-[#eaeaea] dark:bg-[#1a1a1a] overflow-hidden flex flex-col justify-end p-8 md:p-12 hover:shadow-2xl transition-shadow duration-500">
                <div className="absolute top-8 left-8 right-8 z-10 flex justify-between items-start">
                  <span className="bg-accent text-white px-4 py-2 text-xs font-black uppercase tracking-widest">Competition</span>
                  <span className="text-2xl font-black">$190</span>
                </div>
                <motion.div className="absolute inset-0 w-full h-full" whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
                  <Image src="/images/core_pro.webp" alt="Core Pro" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-bottom opacity-90 group-hover:opacity-100 transition-opacity" />
                </motion.div>
                <div className="relative z-10 mt-auto">
                  <h3 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white drop-shadow-lg">Core Pro</h3>
                </div>
              </Link>
              
              <Link href="/product/prod_l1" className="group relative w-full h-[50%] bg-black text-white overflow-hidden flex flex-col justify-end p-8 md:p-12 hover:shadow-2xl transition-shadow duration-500">
                <div className="absolute top-8 left-8 right-8 z-10 flex justify-between items-start">
                  <span className="bg-white text-black px-4 py-2 text-xs font-black uppercase tracking-widest">Limited</span>
                  <span className="text-2xl font-black">$320</span>
                </div>
                <motion.div className="absolute inset-0 w-full h-full" whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
                  <Image src="/images/lumina_core.webp" alt="Lumina Core" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-center opacity-80 group-hover:opacity-100 transition-opacity" />
                </motion.div>
                <div className="relative z-10 mt-auto">
                  <h3 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter drop-shadow-lg">Lumina</h3>
                </div>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CLOSING CAMPAIGN SHOT */}
      <section className="relative min-h-[80vh] w-full flex items-center justify-center overflow-hidden bg-black text-white">
        <motion.div
           initial={{ scale: 1.2 }}
           whileInView={{ scale: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           viewport={{ once: true }}
           className="absolute inset-0 w-full h-full opacity-60"
        >
          <Image src="/images/macro_material.webp" alt="Material" fill className="object-cover" />
        </motion.div>
        
        <div className="relative z-10 flex flex-col items-center text-center px-6">
           <h2 className="text-6xl md:text-[9rem] font-black uppercase tracking-tighter leading-[0.85] mb-8">
             Engineered<br/>Obsession.
           </h2>
           <MagneticButton>
              <Link href="/technology" className="bg-accent text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-lg hover:scale-105 transition-transform shadow-2xl shadow-accent/50">
                Inside The Lab
              </Link>
           </MagneticButton>
        </div>
      </section>

    </main>
  );
}

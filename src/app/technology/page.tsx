"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import Image from "next/image";
import VelocityScroll from "@/components/VelocityScroll";
import UniverseCanvas from "@/components/UniverseCanvas";
import GlassPanel from "@/components/GlassPanel";
export default function TechnologyPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const blueprintY = useTransform(scrollYProgress, [0, 0.5], [0, 200]);
  const blueprintRotate = useTransform(scrollYProgress, [0, 0.5], [0, -10]);

  return (
    <main ref={containerRef} className="relative min-h-[300vh] bg-background text-foreground overflow-hidden">
      <UniverseCanvas />
      <section className="sticky top-0 h-screen flex flex-col items-center justify-center z-10 p-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-8 block relative z-10">Mathematics of Motion</span>
        <AnimatedTextReveal text="THE ANATOMY." className="text-[12vw] font-black tracking-tighter leading-[0.8] mb-12 relative z-10" />
      </section>

      <div className="relative z-20 flex flex-col gap-[30vh] pb-[50vh]">
        <section className="px-6 lg:px-24 flex flex-col lg:flex-row gap-24 items-center max-w-[1800px] mx-auto">
          <div className="w-full lg:w-1/2">
             <GlassPanel className="p-12 md:p-20 border-white/10 backdrop-blur-[40px] relative overflow-hidden group">
                <h3 className="text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-10 block">01 / Chassis</h3>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12 leading-none">Tensile Weave.</h2>
                <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-medium">Constructed from strands of proprietary high-tensile polymer, the upper adapts dynamically to the foot’s thermal expansion.</p>
             </GlassPanel>
          </div>
          <div className="w-full lg:w-1/2 relative aspect-square">
             <motion.div style={{ y: blueprintY, rotate: blueprintRotate }} className="w-full h-full rounded-[4rem] overflow-hidden border border-white/5 bg-accent/5 flex items-center justify-center">
                <Image src="/images/macro_material.webp" alt="Anatomy" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-80" />
             </motion.div>
          </div>
        </section>
        
        <section className="px-6 lg:px-24 flex flex-col lg:flex-row-reverse gap-24 items-center max-w-[1800px] mx-auto">
          <div className="w-full lg:w-1/2">
             <GlassPanel className="p-12 md:p-20 border-white/10 backdrop-blur-[40px] relative">
                <h3 className="text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-10 block">02 / Midsole</h3>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12 leading-none">Force Conversion.</h2>
                <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-medium">
                   We discarded standard EVA foams. Our segmented mid-layer architecture acts as a mechanical spring, delivering 88% overall energy return.
                </p>
                <div className="mt-12 w-full h-2 bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: 0 }}
                     whileInView={{ width: "88%" }}
                     transition={{ duration: 2, ease: "easeOut" }}
                     className="h-full bg-accent"
                   />
                </div>
                <div className="mt-4 flex justify-between font-mono text-[10px] uppercase text-white/20">
                   <span>Input Loss: 12%</span>
                   <span>Conversion Yield: 88%</span>
                </div>
             </GlassPanel>
          </div>
          <div className="w-full lg:w-1/2 relative aspect-square flex items-center justify-center">
             <div className="w-[80%] h-[80%] bg-white/5 rounded-full blur-[80px] animate-pulse" />
             <div className="absolute text-accent text-9xl font-black tracking-tighter opacity-20">SPRNG</div>
          </div>
        </section>

        <VelocityScroll text="REACTIVE POLYMER MESH / KINETIC CAPACITOR / THERMAL SCAN / " />
      </div>
    </main>
  );
}

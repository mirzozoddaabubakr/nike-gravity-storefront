"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import Image from "next/image";
import VelocityScroll from "@/components/VelocityScroll";
import UniverseCanvas from "@/components/UniverseCanvas";
import GlassPanel from "@/components/GlassPanel";

export default function AboutPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const zoom1 = useTransform(scrollYProgress, [0, 0.2], [1, 1.5]);
  const opacity1 = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const yScroll = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <main ref={containerRef} className="relative min-h-[400vh] bg-background text-foreground overflow-hidden">
      <UniverseCanvas />
      <section className="sticky top-0 h-screen flex flex-col items-center justify-center z-10 p-6">
        <motion.div style={{ scale: zoom1, opacity: opacity1 }} className="text-center">
            <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-8 block">Project 2026</span>
            <AnimatedTextReveal text="ORIGINS." className="text-[15vw] font-black tracking-tighter leading-[0.8] mb-12" />
            <div className="w-[1px] h-32 bg-accent/30 mx-auto" />
        </motion.div>
      </section>

      <div className="relative z-20 flex flex-col gap-[30vh]">
        <section className="px-6 lg:px-24 flex flex-col lg:flex-row gap-24 items-center max-w-[1800px] mx-auto">
          <div className="w-full lg:w-1/2">
             <GlassPanel className="p-12 md:p-20 border-white/10 backdrop-blur-[40px]">
                <h3 className="text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-10 block">Chapter 01</h3>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12 leading-none">We didn't just make a shoe.</h2>
                <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-medium">We engineered a bio-mechanical interface. The design process began with a math problem: How do we convert vertical impact into horizontal momentum without loss?</p>
             </GlassPanel>
          </div>
          <div className="w-full lg:w-1/2 aspect-[4/5] relative rounded-[3rem] overflow-hidden border border-white/5">
            <motion.div style={{ y: yScroll }} className="absolute inset-0 h-[200%] w-full">
              <Image src="/images/about/biomechanics.png" alt="Architecture" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </motion.div>
          </div>
        </section>

        <VelocityScroll text="THE CHASSIS / THE CORE / THE VOID / 2026" />

        <section className="px-6 lg:px-24 flex flex-col lg:flex-row-reverse gap-24 items-center max-w-[1800px] mx-auto">
           <div className="w-full lg:w-1/2">
             <GlassPanel className="p-12 md:p-20 border-white/10 backdrop-blur-[40px]">
                <h3 className="text-accent text-[10px] font-black uppercase tracking-[0.3em] mb-10 block">Chapter 02</h3>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12 leading-none">Aerospace DNA.</h2>
                <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-medium">By utilizing carbon-fiber weaves reserved for formula-grade suspension, we created a chassis that holds its form under 3,000 Newtons of pressure.</p>
             </GlassPanel>
          </div>
          <div className="w-full lg:w-1/2 aspect-[4/5] relative rounded-[3rem] overflow-hidden border border-white/5">
             <Image src="/images/about/blueprints.png" alt="Blueprints" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </section>
      </div>
    </main>
  );
}

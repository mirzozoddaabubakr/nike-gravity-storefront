"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import MagneticButton from "@/components/MagneticButton";
import Link from "next/link";
import Image from "next/image";
import UniverseCanvas from "@/components/UniverseCanvas";
import GlassPanel from "@/components/GlassPanel";
import VelocityScroll from "@/components/VelocityScroll";
import { withBasePath } from "@/lib/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef(null);
  const heroTextRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    if (!heroTextRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".char", {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power4.out",
        delay: 0.5,
      });
    }, heroTextRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="relative w-full bg-background flex flex-col overflow-hidden">
      <section className="relative h-[110svh] w-full flex flex-col items-center justify-center pt-32 pb-20">
        <UniverseCanvas />
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 w-full max-w-[1800px] mx-auto px-6 lg:px-16 flex flex-col items-center text-center pointer-events-none"
        >
          <div ref={heroTextRef} className="overflow-hidden">
            <h1 className="text-[16vw] lg:text-[14vw] font-black uppercase tracking-tighter leading-[0.75] mb-4 text-white">
              <span className="char inline-block">D</span>
              <span className="char inline-block">E</span>
              <span className="char inline-block">F</span>
              <span className="char inline-block">Y</span>
              <br/>
              <span className="char inline-block text-accent">P</span>
              <span className="char inline-block text-accent">H</span>
              <span className="char inline-block text-accent">Y</span>
              <span className="char inline-block text-accent">S</span>
              <span className="char inline-block text-accent">I</span>
              <span className="char inline-block text-accent">C</span>
              <span className="char inline-block text-accent">S</span>
            </h1>
          </div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1 }} className="flex flex-col items-center gap-8">
            <p className="text-lg md:text-xl font-medium max-w-lg text-white/60 tracking-widest uppercase">Engineered for the unreasonable. <br/> Maximum return. Zero gravity felt.</p>
            <div className="pointer-events-auto">
              <MagneticButton>
                <Link href="/shop" className="bg-accent text-accent-foreground px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-sm hover:scale-110 active:scale-95 transition-transform shadow-[0_0_40px_rgba(var(--accent-rgb),0.3)]">Enter The Shop</Link>
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <VelocityScroll text="QUANTUM PERFORMANCE / DEFY GRAVITY / RADIATION UNIT / " />

      <section className="relative w-full py-40 px-6 lg:px-16 bg-background">
        <div className="max-w-[1800px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 flex flex-col justify-center gap-10">
               <h2 className="text-sm font-black uppercase tracking-[0.3em] text-accent">Kinetic Capacity</h2>
               <AnimatedTextReveal text="WE DO NOT ABSORB IMPACT. WE WEAPONIZE IT." className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] text-white" />
               <p className="text-xl md:text-2xl text-white/40 max-w-2xl leading-relaxed">The asymmetrical carbon chassis acts as a quantum capacitor. It stores latent kinetic energy at the point of compression and releases it with 98% efficiency.</p>
               <Link href="/technology" className="group flex items-center gap-4 text-white font-black uppercase tracking-widest text-xs">
                 <span>Explore Physics</span>
                 <div className="w-12 h-[1px] bg-white/20 group-hover:w-20 group-hover:bg-accent transition-all duration-500" />
               </Link>
            </div>
            <div className="lg:col-span-4 grid grid-cols-1 gap-6">
              <GlassPanel className="p-10 flex flex-col justify-between aspect-square lg:aspect-auto">
                <span className="text-7xl font-black text-accent tracking-tighter">0.3</span>
                <h3 className="text-xs font-black uppercase tracking-widest">Gravity Constant</h3>
              </GlassPanel>
              <GlassPanel className="p-10 flex flex-col justify-between aspect-square lg:aspect-auto">
                <span className="text-7xl font-black text-white tracking-tighter">98%</span>
                <h3 className="text-xs font-black uppercase tracking-widest">Energy Return</h3>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[100vh] w-full flex items-center justify-center overflow-hidden bg-black text-white px-6">
        <video src={withBasePath("/videos/sequences/prod_l1.mp4")} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        <div className="relative z-10 flex flex-col items-center text-center">
           <h2 className="text-[12vw] md:text-[10vw] font-black uppercase tracking-tighter leading-[0.8] mb-12">ENGINEERED<br/>FOR THE<br/><span className="text-accent underline decoration-4 underline-offset-[20px]">VOID.</span></h2>
           <MagneticButton>
              <Link href="/technology" className="bg-white text-black px-16 py-8 rounded-full font-black uppercase tracking-[0.3em] text-lg hover:scale-110 transition-transform shadow-[0_0_100px_rgba(255,255,255,0.2)]">Inside The Lab</Link>
           </MagneticButton>
        </div>
      </section>
    </main>
  );
}

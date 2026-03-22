"use client";

import { motion } from "framer-motion";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-40 px-6 md:px-12 max-w-[1400px] mx-auto pb-48">
      <section className="mb-32">
        <AnimatedTextReveal text="Redefining" className="text-6xl md:text-[8rem] font-bold tracking-tighter block leading-none" />
        <AnimatedTextReveal text="the fundamental" className="text-6xl md:text-[8rem] font-bold tracking-tighter block leading-none text-muted-foreground" delay={0.1}/>
        <AnimatedTextReveal text="nature of movement." className="text-6xl md:text-[8rem] font-bold tracking-tighter block leading-none" delay={0.2}/>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-sm font-bold uppercase tracking-widest text-accent mb-6 block">Our Philosophy</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter leading-tight">We didn't just want to make another shoe.</h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-6 font-medium">
            We wanted to manipulate how the human body interacts with the ground. By combining aerospace-grade materials with an obsessive attention to optical glass flow aesthetics, we created something entirely new.
          </p>
          <p className="text-xl text-muted-foreground leading-relaxed font-medium">
            Every layer, from the structural core to the outer polymer mesh, serves a mechanical purpose. Nothing is decorative. Everything is kinetic.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="aspect-[4/5] bg-secondary rounded-[3rem] overflow-hidden relative shadow-2xl"
        >
           <Image
             src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=1600&auto=format&fit=crop"
             alt="Sneaker design process"
             fill
             className="object-cover hover:scale-105 transition-transform duration-[2000ms] ease-out"
             sizes="(max-width: 768px) 100vw, 50vw"
             priority
           />
           <div className="absolute inset-0 bg-background/10 mix-blend-overlay pointer-events-none" />
        </motion.div>
      </div>
    </main>
  );
}

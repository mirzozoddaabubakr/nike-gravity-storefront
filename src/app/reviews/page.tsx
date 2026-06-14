"use client";

import { motion } from "framer-motion";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import GlassPanel from "@/components/GlassPanel";
import UniverseCanvas from "@/components/UniverseCanvas";
import VelocityScroll from "@/components/VelocityScroll";

const REVIEWS = [
  { text: "The zero-gravity foam completely changed how I train. It's like running on clouds but with explosive return.", author: "Runner's World", offset: "mt-0 lg:mt-24", tag: "AUTH: RW-99" },
  { text: "A masterclass in industrial design and biomechanics. The architecture is pure kinetic art.", author: "Hypebeast", offset: "mt-0", tag: "AUTH: HB-74" },
  { text: "I've never felt an upper so breathable yet so locked in. The optical glass flow aesthetic is just a bonus.", author: "Verified Buyer", offset: "mt-0 lg:mt-12", tag: "AUTH: VB-88" },
  { text: "Defies the laws of physics. The transition from heel to toe is impossibly smooth.", author: "Wired", offset: "mt-0 lg:mt-32", tag: "AUTH: WR-42" },
  { text: "I was skeptical of the aerospace claims until I put them on. I instantly PR'd my 10k.", author: "Verified Buyer", offset: "mt-0 lg:-mt-12", tag: "AUTH: VB-12" },
  { text: "The most beautiful performance footwear ever created. It belongs in a museum.", author: "Vogue", offset: "mt-0 lg:mt-16", tag: "AUTH: VG-33" },
];

export default function ReviewsPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden pb-48">
      <UniverseCanvas />
      
      <div className="relative z-10 pt-40 px-6 md:px-12 max-w-[1700px] mx-auto">
        <div className="flex flex-col items-center text-center mb-40">
           <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-8 block">Global Feedback</span>
           <AnimatedTextReveal text="THE SYNC." className="text-[12vw] font-black tracking-tighter leading-[0.8]" />
           <div className="w-[1px] h-32 bg-accent/30 mt-12" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 items-start">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: (i % 3) * 0.1 
              }}
              whileHover={{ 
                y: -15, 
                rotateZ: (i % 2 === 0 ? 2 : -2),
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              className={`${review.offset} relative group`}
            >
              <GlassPanel intensity="high" className="p-12 border-white/10 backdrop-blur-[50px] transition-all duration-700 hover:border-accent/40 hover:shadow-[0_20px_60px_rgba(var(--accent-rgb),0.15)] overflow-hidden">
                <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-accent/20 group-hover:text-accent/60 transition-colors">
                  {review.tag}
                </div>
                
                <div className="flex gap-1 text-accent mb-10" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, j) => (
                    <motion.span 
                      key={j}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2, delay: j * 0.2, repeat: Infinity }}
                    >★</motion.span>
                  ))}
                </div>
                
                <p className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-12 leading-[0.9] text-white/90">
                  "{review.text}"
                </p>
                
                <div className="flex items-center justify-between">
                   <p className="text-[10px] text-accent font-black uppercase tracking-widest flex items-center gap-3">
                      <span className="w-8 h-[1px] bg-accent inline-block" />
                      {review.author}
                   </p>
                   <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_rgba(var(--accent-rgb),1)]" />
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-64 relative z-10 w-full overflow-hidden">
         <VelocityScroll text="VERIFIED PERFORMANCE / QUANTUM SYNC / WORLD WIDE RELAY / " />
      </div>
    </main>
  );
}

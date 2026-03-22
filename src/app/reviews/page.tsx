"use client";

import { motion } from "framer-motion";
import AnimatedTextReveal from "@/components/AnimatedTextReveal";
import GlassPanel from "@/components/GlassPanel";

const REVIEWS = [
  { text: "The zero-gravity foam completely changed how I train. It's like running on clouds but with explosive return.", author: "Runner's World", offset: "mt-0 lg:mt-24" },
  { text: "A masterclass in industrial design and biomechanics.", author: "Hypebeast", offset: "mt-0" },
  { text: "I've never felt an upper so breathable yet so locked in. The optical glass flow aesthetic is just a bonus.", author: "Verified Buyer", offset: "mt-0 lg:mt-12" },
  { text: "Defies the laws of physics. The transition from heel to toe is impossibly smooth.", author: "Wired", offset: "mt-0 lg:mt-32" },
  { text: "I was skeptical of the aerospace claims until I put them on. I instantly PR'd my 10k.", author: "Verified Buyer", offset: "mt-0 lg:-mt-12" },
  { text: "The most beautiful performance footwear ever created. It belongs in a museum.", author: "Vogue", offset: "mt-0 lg:mt-16" },
];

export default function ReviewsPage() {
  return (
    <main className="min-h-screen pt-40 px-6 md:px-12 max-w-[1600px] mx-auto pb-48">
      <div className="text-center mb-32">
        <AnimatedTextReveal text="Social Proof." className="text-6xl md:text-[8rem] font-bold tracking-tighter leading-none" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className={review.offset}
          >
            <GlassPanel intensity="medium" className="p-10 hover:border-accent transition-colors duration-500 shadow-sm border border-border/60">
              <div className="flex gap-1 text-accent mb-6" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="text-xl md:text-2xl font-medium mb-8 leading-snug">"{review.text}"</p>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-3">
                 <span className="w-4 h-[2px] bg-accent inline-block rounded-full" />
                 {review.author}
              </p>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </main>
  );
}

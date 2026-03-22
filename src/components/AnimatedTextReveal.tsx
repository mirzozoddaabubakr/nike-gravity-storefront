"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "./GlassPanel";

interface AnimatedTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function AnimatedTextReveal({ text, className, delay = 0 }: AnimatedTextRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        y: 20, 
        filter: "blur(10px)" 
      }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: shouldReduceMotion ? 0 : 0.8, 
        delay: shouldReduceMotion ? 0 : delay, 
        ease: [0.16, 1, 0.3, 1] 
      }}
      className={cn("inline-block", className)}
    >
      {text}
    </motion.div>
  );
}

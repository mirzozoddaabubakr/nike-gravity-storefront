"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue
} from "framer-motion";
// Custom wrap function to handle coordinate looping without external dependencies
const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

import { useTheme } from "./ThemeProvider";
interface VelocityScrollProps {
  text: string;
  default_velocity?: number;
}

function ParallaxText({ text, baseVelocity = 100 }: { text: string; baseVelocity: number }) {
  const { theme } = useTheme();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef<number>(1);
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  const accentColor = theme === "dark" ? "#CBFB5E" : "#FF3131";
  const glowShadow = theme === "dark" 
    ? `0 0 20px rgba(203, 251, 94, 0.4)` 
    : `0 0 40px rgba(255, 49, 49, 0.6)`;

  return (
    <div className="parallax flex whitespace-nowrap flex-nowrap overflow-hidden py-4 select-none">
      <motion.div 
        className="scroller flex whitespace-nowrap flex-nowrap font-black uppercase tracking-tighter text-[10vw] md:text-[8vw]" 
        style={{ x }}
      >
        {[...Array(5)].map((_, i) => (
          <span 
            key={i} 
            className="block mr-12 transition-colors duration-500"
            style={{ 
              color: theme === "dark" ? "transparent" : "#FF3131",
              WebkitTextStroke: theme === "dark" ? `2px ${accentColor}` : "none",
              textShadow: theme === "dark" ? "none" : glowShadow,
              opacity: theme === "dark" ? 0.3 : 1
            }}
          >
            {text} 
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function VelocityScroll({ text, default_velocity = 2 }: VelocityScrollProps) {
  return (
    <section className="relative w-full py-10 overflow-hidden bg-transparent z-10">
      <div className="flex flex-col gap-0 border-y border-white/5 backdrop-blur-[2px]">
        <ParallaxText text={text} baseVelocity={default_velocity} />
        <ParallaxText text={text} baseVelocity={-default_velocity} />
      </div>
    </section>
  );
}

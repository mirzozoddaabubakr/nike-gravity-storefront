"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { withBasePath } from "@/lib/site";

const ASSETS_TO_PRELOAD = [
  "/images/core_pro.webp",
  "/images/model_x1.webp",
  "/images/lumina_core.webp",
  "/images/core_lite.webp",
  "/images/zero_g_socks.webp",
  "/images/model_x2.webp",
  "/images/macro_material.webp",
  "/videos/sequences/prod_x1.mp4",
  "/videos/sequences/prod_l1.mp4",
  "/videos/sequences/prod_c1.mp4",
  "/videos/sequences/prod_c2.mp4",
  "/videos/sequences/prod_a1.mp4",
  "/videos/sequences/prod_x2.mp4",
].map(withBasePath);

export default function GlobalPreloader({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let completedCount = 0;
    const byteTracker: Record<string, { loaded: number, total: number }> = {};
    
    // Immediate synthetic momentum to show life
    setProgress(12);

    // Safety timeout in case of completely frozen connections
    const timeout = setTimeout(() => {
      setProgress(100);
      setIsReady(true);
    }, 15000); 

    // Fallback interval to ensure smooth movement if onprogress is slow
    const fallbackInterval = setInterval(() => {
      setProgress(prev => {
        if (prev < 90) return prev + 0.5;
        return prev;
      });
    }, 200);

    ASSETS_TO_PRELOAD.forEach(url => {
      byteTracker[url] = { loaded: 0, total: 2000000 }; 
      
      const req = new XMLHttpRequest();
      req.open("GET", url, true);
      req.responseType = "blob";

      req.onprogress = (e) => {
        if (e.lengthComputable) {
          byteTracker[url].total = e.total;
          byteTracker[url].loaded = e.loaded;
          
          let sumTotal = 0;
          let sumLoaded = 0;
          for (const key in byteTracker) {
             sumTotal += byteTracker[key].total || 2000000;
             sumLoaded += byteTracker[key].loaded || 0;
          }
          const calculatedProgress = Math.max(12, Math.min(99, Math.round((sumLoaded / sumTotal) * 100)));
          setProgress(calculatedProgress);
        }
      };

      req.onload = () => {
        if (byteTracker[url]) byteTracker[url].loaded = byteTracker[url].total;
        
        completedCount++;
        if (completedCount === ASSETS_TO_PRELOAD.length) {
          clearInterval(fallbackInterval);
          setProgress(100);
          clearTimeout(timeout);
          setTimeout(() => setIsReady(true), 600);
        }
      };
      
      req.onerror = () => {
        completedCount++;
        if (completedCount === ASSETS_TO_PRELOAD.length) {
          clearInterval(fallbackInterval);
          setProgress(100);
          clearTimeout(timeout);
          setTimeout(() => setIsReady(true), 600);
        }
      };

      req.send();
    });

    return () => {
      clearTimeout(timeout);
      clearInterval(fallbackInterval);
    };
  }, []);

  if (!mounted) {
    return (
      <div className="h-screen overflow-hidden bg-[#050505]">
        {children}
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {!isReady && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="fixed inset-0 z-[99999] bg-[#050505] text-[#fbfbfd] flex flex-col items-center justify-center p-6 backdrop-blur-3xl"
          >
            <div className="flex flex-col items-center max-w-sm w-full">
              {/* Spinning 3D Shoe Loop */}
              <div className="w-64 h-64 mb-16 mix-blend-screen overflow-hidden rounded-full border border-white/5 bg-white/[0.02] shadow-[0_0_100px_rgba(var(--accent-rgb),0.1)]">
                <video 
                  src={withBasePath("/videos/sequences/prod_x1.mp4")}
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover scale-[1.1] opacity-90"
                />
              </div>
              
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden mb-6">
                 <motion.div 
                   className="h-full bg-accent shadow-[0_0_20px_rgba(var(--accent-rgb),0.8)]"
                   initial={{ width: "0%" }}
                   animate={{ width: `${progress}%` }}
                   transition={{ ease: "linear", duration: 0.2 }}
                 />
              </div>
              <div className="flex justify-between w-full text-[10px] font-black uppercase tracking-[0.4em] text-white/40">
                <span className="animate-pulse">Quantum Syncing...</span>
                <span>{Math.round(progress)}%</span>
              </div>
            </div>

            {/* Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_center,rgba(var(--accent-rgb),0.1)_0%,transparent_70%)]" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className={isReady ? "h-auto overflow-visible" : "h-screen overflow-hidden pointer-events-none"}>
        {children}
      </div>
    </>
  );
}


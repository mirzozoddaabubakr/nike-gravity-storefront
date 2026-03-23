"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
];

export default function GlobalPreloader({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let completedCount = 0;
    const byteTracker: Record<string, { loaded: number, total: number }> = {};
    
    // Safety timeout in case of completely frozen connections
    const timeout = setTimeout(() => {
      setProgress(100);
      setIsReady(true);
    }, 15000); 

    ASSETS_TO_PRELOAD.forEach(url => {
      byteTracker[url] = { loaded: 0, total: 2000000 }; // 2MB arbitrary placeholder until Content-Length returns
      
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
          // Prevent hitting 100% before the onload events fully flush
          const calculatedProgress = Math.min(99, Math.round((sumLoaded / sumTotal) * 100));
          setProgress(calculatedProgress);
        }
      };

      req.onload = () => {
        // Enforce max bytes on completion in case progress events skipped
        if (byteTracker[url]) byteTracker[url].loaded = byteTracker[url].total;
        
        completedCount++;
        if (completedCount === ASSETS_TO_PRELOAD.length) {
          setProgress(100);
          clearTimeout(timeout);
          setTimeout(() => setIsReady(true), 600); // Wait slightly at 100% for smooth UX release
        }
      };
      
      req.onerror = () => {
        // If a single asset fails (e.g. adblocker, cache misfire), we shouldn't permanently lock the user out.
        completedCount++;
        if (completedCount === ASSETS_TO_PRELOAD.length) {
          setProgress(100);
          clearTimeout(timeout);
          setTimeout(() => setIsReady(true), 600);
        }
      };

      req.send();
    });

    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <AnimatePresence>
        {!isReady && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[99999] bg-background text-foreground flex flex-col items-center justify-center p-6 backdrop-blur-md"
          >
            <div className="flex flex-col items-center max-w-sm w-full">
              {/* Spinning 3D Shoe Loop */}
              <div className="w-48 h-48 mb-12 mix-blend-screen opacity-80" style={{ perspective: "1000px" }}>
                <video 
                  src="/videos/sequences/prod_x1.mp4" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover scale-[1.2] opacity-80"
                />
              </div>
              
              <div className="w-full h-1 bg-[#222] rounded-full overflow-hidden mb-4">
                 <motion.div 
                   className="h-full bg-accent"
                   initial={{ width: "0%" }}
                   animate={{ width: `${progress}%` }}
                   transition={{ ease: "linear", duration: 0.1 }}
                 />
              </div>
              <div className="flex justify-between w-full text-xs font-black uppercase tracking-[0.2em] text-[#86868b]">
                <span>System Boot</span>
                <span>[{progress}%]</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* We keep the children mounted but hide DOM overflow/scrolling during the block phase */}
      <div className={isReady ? "h-auto overflow-visible" : "h-screen overflow-hidden pointer-events-none"}>
        {children}
      </div>
    </>
  );
}

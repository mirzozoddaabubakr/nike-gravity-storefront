"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue } from "framer-motion";

interface Props {
  scrollYProgress: MotionValue<number>;
  frameCount: number;
  imagePathBuilder: (frameNumStr: string) => string;
}

export default function ImageSequenceScrubber({ scrollYProgress, frameCount, imagePathBuilder }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Preload images into memory for zero-latency scrolling
  useEffect(() => {
    let mounted = true;
    const loadedImages: HTMLImageElement[] = [];

    // 1. Instantly load ONLY the first frame to establish LCP.
    const firstImg = new window.Image();
    firstImg.src = imagePathBuilder("000");
    firstImg.onload = () => {
      if (mounted && canvasRef.current && firstImg.naturalWidth > 0) {
         const ctx = canvasRef.current.getContext("2d");
         if (ctx) ctx.drawImage(firstImg, 0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    };
    loadedImages[0] = firstImg;
    
    // 2. Aggressively DEFER all subsequent frames to avoid blocking React Hydration and TTI
    const deferPreload = setTimeout(() => {
      for (let i = 1; i < frameCount; i++) {
        const img = new window.Image();
        const frameNum = i.toString().padStart(3, '0');
        img.src = imagePathBuilder(frameNum);
        loadedImages[i] = img;
      }
      if (mounted) setImages([...loadedImages]);
    }, 800);

    return () => { 
      mounted = false; 
      clearTimeout(deferPreload);
    };
  }, [frameCount, imagePathBuilder]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((v) => {
      if (images.length === frameCount && canvasRef.current) {
        const ctx = canvasRef.current.getContext("2d");
        const idx = Math.min(frameCount - 1, Math.max(0, Math.floor(v * (frameCount - 1))));
        if (ctx && images[idx] && images[idx].complete && images[idx].naturalWidth > 0) {
          ctx.drawImage(images[idx], 0, 0, canvasRef.current.width, canvasRef.current.height);
        }
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, images, frameCount]);

  return (
    <div className="w-full aspect-square relative bg-[#111] rounded-[2.5rem] overflow-hidden shadow-2xl">
        <canvas 
        ref={canvasRef} 
        width={1080} 
        height={1920} 
        className="w-full h-full object-cover" 
        />
        {/* Subtle vignette to blend into dark backgrounds seamlessly */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-transparent" />
    </div>
  );
}

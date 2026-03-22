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

    for (let i = 0; i < frameCount; i++) {
      const img = new window.Image();
      const frameNum = i.toString().padStart(3, '0');
      img.src = imagePathBuilder(frameNum);
      
      // Draw first frame immediately to preempt scroll actions
      if (i === 0) {
        img.onload = () => {
          if (mounted && canvasRef.current && img.naturalWidth > 0) {
             const ctx = canvasRef.current.getContext("2d");
             if (ctx) ctx.drawImage(img, 0, 0, canvasRef.current.width, canvasRef.current.height);
          }
        };
      }
      loadedImages.push(img);
    }
    setImages(loadedImages);
    return () => { mounted = false; };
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

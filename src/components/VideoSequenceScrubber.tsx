"use client";

import { useEffect, useRef } from "react";
import { MotionValue } from "framer-motion";

interface Props {
  scrollYProgress: MotionValue<number>;
  videoSrc: string;
}

export default function VideoSequenceScrubber({ scrollYProgress, videoSrc }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let duration = 0;
    const handleLoadedMetadata = () => {
      duration = video.duration;
      // Pre-render the first frame instantly to avoid black flashes
      video.currentTime = 0;
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
    }

    const unsubscribe = scrollYProgress.onChange((v) => {
      if (duration > 0 && video) {
        // High-performance hardware scrubbing
        // The -g 1 (intra-frame) mp4 encoding prevents Webkit seeking lag
        video.currentTime = v * duration;
      }
    });

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      unsubscribe();
    };
  }, [scrollYProgress]);

  return (
    <div className="w-full aspect-square relative bg-[#111] rounded-[2.5rem] overflow-hidden shadow-2xl">
      <video
        ref={videoRef}
        src={videoSrc}
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover"
      />
      {/* Subtle vignette to blend into dark backgrounds seamlessly */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-transparent" />
    </div>
  );
}

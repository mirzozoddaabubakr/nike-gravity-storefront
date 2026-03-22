"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function ScrollingUniverse() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Slow rotation for the cinematic universe feel
      groupRef.current.rotation.y -= delta * 0.05;
      groupRef.current.rotation.x -= delta * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 
        Stars component from drei creates a beautiful out-of-the-box starfield.
        We configure it to be dense and deep.
      */}
      <Stars 
        radius={100} 
        depth={50} 
        count={7000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={1} 
      />
    </group>
  );
}

export default function UniverseCanvas() {
  return (
    <div className="absolute inset-0 z-0 bg-black pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <fog attach="fog" args={["#000000", 10, 50]} />
        <ScrollingUniverse />
        {/* Optional: if you want the user to interact, uncomment below and change pointer-events-none */}
        {/* <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} /> */}
      </Canvas>
      {/* Subtle overlay gradient to blend the edges into the content */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black z-10" />
    </div>
  );
}

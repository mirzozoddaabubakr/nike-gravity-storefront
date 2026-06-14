"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";
import { useScroll, useVelocity } from "framer-motion";

function ScrollingUniverse() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      
      // Complex orbital motion
      groupRef.current.rotation.y = t * 0.03 + mouse.x * 0.05;
      groupRef.current.rotation.x = Math.sin(t * 0.08) * 0.03 + mouse.y * 0.05;
      
      // Floating effect
      groupRef.current.position.y = Math.sin(t * 0.4) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <Stars 
        radius={100} 
        depth={50} 
        count={2000} 
        factor={3} 
        saturation={0} 
        fade 
        speed={0.8} 
      />
    </group>
  );
}

function GravitationalFabric() {
  const { theme } = useTheme();
  const accentColor = theme === "dark" ? "#CBFB5E" : "#FF3131";
  
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  
  // Memoize the color object to prevent unnecessary recreation
  const colorObj = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  // Vertex shader deforms the grid plane on time, mouse position (gravity well) and scroll velocity (ripples)
  const vertexShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uScrollVelocity;
    varying float vElevation;
    varying float vDistToMouse;

    void main() {
      vec3 pos = position;
      
      // Base wave formula - space-time fluctuations
      float wave = sin(pos.x * 0.12 + uTime * 0.9) * cos(pos.y * 0.12 + uTime * 0.9) * 0.7;
      
      // Scroll velocity causes gravitational waves - fast ripples propagate through space
      wave += sin(pos.x * 0.35 - uTime * 3.0) * cos(pos.y * 0.35 - uTime * 3.0) * (uScrollVelocity * 1.8);
      
      // Mouse gravity well deformation
      float dist = distance(pos.xy, uMouse);
      vDistToMouse = dist;
      
      float wellRadius = 11.0;
      if (dist < wellRadius) {
        float force = 1.0 - (dist / wellRadius);
        // Depress the fabric vertically to form a gravity dip
        wave -= force * force * 3.2;
      }
      
      // Apply the deformation vertically in local space (z axis of the plane geometry)
      pos.z += wave;
      
      vec4 modelPosition = modelMatrix * vec4(pos, 1.0);
      vec4 viewPosition = viewMatrix * modelPosition;
      vec4 projectionPosition = projectionMatrix * viewPosition;
      gl_Position = projectionPosition;
      
      // Point size attenuation with distance and scaling with scroll speed
      float baseSize = 15.0;
      gl_PointSize = (baseSize / -viewPosition.z) * (1.0 + uScrollVelocity * 1.2);
      
      // Expand points slightly near the gravity well center
      if (dist < wellRadius) {
        gl_PointSize *= (1.0 + (1.0 - (dist / wellRadius)) * 0.35);
      }
      
      vElevation = wave;
    }
  `;

  // Fragment shader renders Circular points with a soft glowing edge and white highlights near the gravity well
  const fragmentShader = `
    uniform vec3 uColor;
    varying float vElevation;
    varying float vDistToMouse;

    void main() {
      // Create a smooth round circular node
      float distToCenter = distance(gl_PointCoord, vec2(0.5));
      if (distToCenter > 0.5) {
        discard;
      }
      
      // Soft radial glow falloff
      float strength = 1.0 - (distToCenter * 2.0);
      strength = pow(strength, 1.6);
      
      vec3 finalColor = uColor;
      
      // Heat/energy glow concentration at the gravity well center
      if (vDistToMouse < 11.0) {
        float glowFactor = (1.0 - (vDistToMouse / 11.0)) * 0.55;
        finalColor = mix(uColor, vec3(1.0, 1.0, 1.0), glowFactor);
      }
      
      // Slightly alter brightness of points according to their current wave height
      finalColor += vec3(vElevation * 0.03);
      
      gl_FragColor = vec4(finalColor, strength * 0.85);
    }
  `;

  // Update uniforms dynamically in R3F render loop
  useFrame((state) => {
    if (materialRef.current) {
      const uniforms = materialRef.current.uniforms;
      uniforms.uTime.value = state.clock.getElapsedTime();
      
      // Normalize and ease the scroll velocity
      const rawVelocity = Math.abs(scrollVelocity.get());
      const normalizedVel = Math.min(2.0, rawVelocity / 800);
      uniforms.uScrollVelocity.value += (normalizedVel - uniforms.uScrollVelocity.value) * 0.06;
      
      // Smoothly lerp mouse target to prevent jumpy movement when entering/leaving screen
      const targetMouseX = state.pointer.x * 22;
      const targetMouseY = state.pointer.y * 22;
      
      uniforms.uMouse.value.x += (targetMouseX - uniforms.uMouse.value.x) * 0.08;
      uniforms.uMouse.value.y += (targetMouseY - uniforms.uMouse.value.y) * 0.08;
    }
  });

  // Dynamically update material color when active theme changes
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uColor.value.copy(colorObj);
    }
  }, [colorObj]);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uScrollVelocity: { value: 0 },
    uColor: { value: colorObj }
  }), [colorObj]);

  return (
    // Rotated 90 degrees around X to sit as the ground, lowered in screen space
    <points rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.0, 0]}>
      {/* 50x50 size mesh with 90x90 segment resolution for dense, organic fluid wave grid */}
      <planeGeometry args={[50, 50, 90, 90]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function UniverseCanvas() {
  const { theme } = useTheme();
  const bgColor = theme === "dark" ? "#050505" : "#000000";

  return (
    <div className={`absolute inset-0 z-0 bg-[#000000] pointer-events-none transition-colors duration-1000`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <fog attach="fog" args={[bgColor, 1.5, 15]} />
        <ScrollingUniverse />
        <GravitationalFabric />
        <ambientLight intensity={0.5} />
      </Canvas>
      {/* Dynamic overlay vignette gradient to blend edges seamlessly into page layouts */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-transparent to-[#000000] z-10 pointer-events-none" />
    </div>
  );
}

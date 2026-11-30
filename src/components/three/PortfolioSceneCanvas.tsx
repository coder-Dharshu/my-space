"use client";

import React, { useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { VolumetricAtmosphere } from "./VolumetricAtmosphere";
import { LivingBook } from "./LivingBook";
import { SpatialWorldCorridor } from "./SpatialWorldCorridor";

interface PortfolioSceneCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  onBookClick?: () => void;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function CameraAndLightsRig({
  scrollProgressRef,
  pointerRef,
  isMobile,
  isPortrait,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
  isPortrait: boolean;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const dampedScrollRef = useRef(0);
  const cameraLightRef = useRef<THREE.PointLight>(null);
  const lookTargetRef = useRef(new THREE.Vector3(0, 0, 0));

  // Widen FOV slightly on narrow portrait screens so 3D spread & corridor monoliths frame cleanly
  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      // Portrait phones: wider FOV so the book is fully visible in upper half
      const targetFov = isPortrait ? 58 : 44;
      if (camera.fov !== targetFov) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }
  }, [camera, isPortrait]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const raw = scrollProgressRef.current;
    dampedScrollRef.current = THREE.MathUtils.damp(
      dampedScrollRef.current,
      raw,
      4.5,
      dt
    );
    const p = dampedScrollRef.current;

    // Act timelines
    const act2T = smoothstep(0.18, 0.42, p); // Approaching open book
    const diveT = smoothstep(0.50, 1.00, p); // Diving through pages into Z-corridor

    // Base Z positions responsive to mobile/portrait vs desktop
    // Portrait: pull camera back more so book in upper half is fully in frame
    const zClosed = isPortrait ? 7.4 : isMobile ? 7.0 : 6.1;
    const zOpen = isPortrait ? 5.8 : isMobile ? 5.4 : 4.05;
    const zCorridorEnd = isMobile ? -33.2 : -33.8;

    let targetZ = THREE.MathUtils.lerp(zClosed, zOpen, act2T);
    targetZ = THREE.MathUtils.lerp(targetZ, zCorridorEnd, diveT);

    // Smooth sinusoidal S-curve camera weave inside Act III spatial corridor
    const weaveAmpX = reducedMotion ? 0 : isMobile ? 0.24 : 0.45;
    const weaveAmpY = reducedMotion ? 0 : 0.14;
    const weaveX = Math.sin(diveT * Math.PI * 2.0) * weaveAmpX;
    const weaveY = Math.sin(diveT * Math.PI * 3.0) * weaveAmpY;

    const parallaxX = reducedMotion ? 0 : pointerRef.current.x * (0.28 - diveT * 0.08);
    const parallaxY = reducedMotion ? 0 : pointerRef.current.y * 0.16;

    const targetX = parallaxX + weaveX;
    const targetY = THREE.MathUtils.lerp(0.14, 0.04, act2T) + parallaxY + weaveY;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 5, dt);
    camera.position.z = targetZ;

    // Look ahead along -Z, subtly anticipating the weave path
    const lookAheadZ = targetZ - 6.8;
    lookTargetRef.current.set(
      parallaxX * 0.25 + weaveX * 0.35,
      parallaxY * 0.25 + weaveY * 0.35,
      lookAheadZ
    );
    camera.lookAt(lookTargetRef.current);

    if (cameraLightRef.current) {
      cameraLightRef.current.position.set(
        camera.position.x + 1.2,
        camera.position.y + 1.0,
        camera.position.z - 1.5
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.42} color="#CBD5E1" />
      <hemisphereLight args={["#22D3EE", "#060913", 0.55]} />

      {/* Warm Amber / Ivory Key Light illuminating the 3D book & open spread */}
      <directionalLight
        position={[4.5, 5.2, 6.5]}
        intensity={2.15}
        color="#FFF7ED"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0005}
      />

      {/* Bioluminescent Cyan Rim Light */}
      <pointLight position={[-4.5, 2.2, 2.5]} intensity={14} distance={16} color="#22D3EE" />
      {/* Warm Amber Spine & Trim Accent Light */}
      <pointLight position={[3.2, -1.5, 3.8]} intensity={10} distance={14} color="#F59E0B" />
      {/* Emerald Depth Light in Spatial Corridor */}
      <pointLight position={[0, 1.5, -18]} intensity={24} distance={28} color="#10B981" />
      {/* Beacon Light at Corridor Finale */}
      <pointLight position={[0, 0, -39.5]} intensity={32} distance={24} color="#22D3EE" />

      {/* Dynamic Traveler Point Light moving with camera */}
      <pointLight ref={cameraLightRef} intensity={9} distance={18} color="#38BDF8" />
    </>
  );
}

function SceneContent({
  scrollProgressRef,
  pointerRef,
  reducedMotion,
  onBookClick,
}: PortfolioSceneCanvasProps) {
  const { size } = useThree();
  const isMobile = size.width < 768;
  const isPortrait = size.width / Math.max(1, size.height) < 0.85;

  return (
    <>
      <color attach="background" args={["#060913"]} />
      <fogExp2 attach="fog" args={["#070B18", 0.036]} />

      <CameraAndLightsRig
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        isMobile={isMobile}
        isPortrait={isPortrait}
        reducedMotion={reducedMotion}
      />

      <VolumetricAtmosphere
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />

      <LivingBook
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        isMobile={isMobile}
        isPortrait={isPortrait}
        reducedMotion={reducedMotion}
        onBookClick={onBookClick}
      />

      <SpatialWorldCorridor
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

export function PortfolioSceneCanvas(props: PortfolioSceneCanvasProps) {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 60% 35%, rgba(34,211,238,0.16), transparent 45%), radial-gradient(circle at 25% 75%, rgba(245,158,11,0.12), transparent 50%), linear-gradient(180deg, #060913 0%, #0D1528 100%)",
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={[1, 2]}
        shadows
        camera={{ position: [0, 0.14, 6.1], fov: 44, near: 0.1, far: 85 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <SceneContent {...props} />
      </Canvas>
    </div>
  );
}

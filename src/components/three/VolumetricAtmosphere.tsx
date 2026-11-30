"use client";

import React, { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  createMistTexture,
  createGlowParticleTexture,
  createLightConeTexture,
} from "./textures";

interface MistPlaneConfig {
  x: number;
  y: number;
  z: number;
  scaleX: number;
  scaleY: number;
  color: string;
  opacity: number;
  speedX: number;
  speedY: number;
  speedRot: number;
  phase: number;
}

interface VolumetricAtmosphereProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function VolumetricAtmosphere({
  scrollProgressRef,
  reducedMotion,
}: VolumetricAtmosphereProps) {
  const mistGroupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const haloParticlesRef = useRef<THREE.Points>(null);
  const conesGroupRef = useRef<THREE.Group>(null);

  const mistTexture = useMemo(() => createMistTexture(), []);
  const glowTexture = useMemo(() => createGlowParticleTexture(), []);
  const lightConeTexture = useMemo(() => createLightConeTexture(), []);

  // 18 calm, spacious volumetric mist/cloud ribbons across depth
  const mistPlanes: MistPlaneConfig[] = useMemo(() => {
    const colors = ["#164E63", "#0E7490", "#065F46", "#1E293B", "#78350F"];
    const configs: MistPlaneConfig[] = [];
    for (let i = 0; i < 18; i++) {
      const t = i / 17;
      const seedA = Math.abs(Math.sin(i * 19.31 + 1.7) * 43758.54) % 1;
      const seedB = Math.abs(Math.cos(i * 37.91 + 2.3) * 19341.12) % 1;
      const seedC = Math.abs(Math.sin(i * 73.13 + 0.9) * 31921.67) % 1;

      const z = 1.5 - t * 44.5;
      const spreadX = i < 4 ? 4.6 : 6.4;
      const spreadY = i < 4 ? 2.4 : 3.4;

      const sideSign = i % 2 === 0 ? 1 : -1;
      const x = sideSign * (1.45 + seedA * spreadX);
      const y = (seedB - 0.5) * spreadY * 1.8;

      configs.push({
        x,
        y,
        z,
        scaleX: 5.8 + seedC * 4.8,
        scaleY: 3.4 + seedA * 2.8,
        color: colors[i % colors.length],
        opacity: 0.11 + (i % 3) * 0.035,
        speedX: 0.08 + (i % 4) * 0.025,
        speedY: 0.06 + (i % 3) * 0.02,
        speedRot: (seedC - 0.5) * 0.02,
        phase: i * 0.9,
      });
    }
    return configs;
  }, []);

  const mistGeometry = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  const mistMaterials = useMemo(
    () =>
      mistPlanes.map(
        (cfg) =>
          new THREE.MeshBasicMaterial({
            map: mistTexture,
            color: new THREE.Color(cfg.color),
            transparent: true,
            opacity: cfg.opacity,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
          })
      ),
    [mistPlanes, mistTexture]
  );

  // Subtle volumetric light cones
  const coneGeo = useMemo(() => new THREE.ConeGeometry(2.8, 9.0, 20, 1, true), []);
  const coneSpecs = useMemo(
    () => [
      { pos: [1.4, 4.0, 0.2] as [number, number, number], rot: [0, 0, -0.2] as [number, number, number], color: "#22D3EE", opacity: 0.10 },
      { pos: [-2.4, 4.2, -14.0] as [number, number, number], rot: [0.06, 0, 0.24] as [number, number, number], color: "#10B981", opacity: 0.09 },
      { pos: [2.2, 4.2, -25.0] as [number, number, number], rot: [-0.04, 0, -0.22] as [number, number, number], color: "#F59E0B", opacity: 0.09 },
      { pos: [0.0, 4.5, -38.5] as [number, number, number], rot: [0.04, 0, 0] as [number, number, number], color: "#22D3EE", opacity: 0.12 },
    ],
    []
  );
  const coneMaterials = useMemo(
    () =>
      coneSpecs.map(
        (c) =>
          new THREE.MeshBasicMaterial({
            map: lightConeTexture,
            color: new THREE.Color(c.color),
            transparent: true,
            opacity: c.opacity,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          })
      ),
    [coneSpecs, lightConeTexture]
  );

  // Balanced, uncluttered glowing depth motes & subtle halos
  const { particleGeo, particleMat, haloGeo, haloMat } = useMemo(() => {
    const cyan = new THREE.Color("#22D3EE");
    const emerald = new THREE.Color("#10B981");
    const amber = new THREE.Color("#F59E0B");
    const ivory = new THREE.Color("#F5F0E6");

    const buildCloud = (count: number, size: number, opacity: number) => {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const s1 = Math.abs(Math.sin(i * 12.9898 + count) * 43758.5453) % 1;
        const s2 = Math.abs(Math.sin(i * 78.233 + count) * 29431.231) % 1;
        const s3 = Math.abs(Math.cos(i * 45.164 + count) * 19453.812) % 1;

        positions[i * 3] = (s1 - 0.5) * 22;
        positions[i * 3 + 1] = (s2 - 0.5) * 12;
        positions[i * 3 + 2] = 4.5 - s3 * 52;

        const roll = i % 10;
        const c = roll < 5 ? cyan : roll < 8 ? emerald : roll === 8 ? amber : ivory;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: glowTexture,
        vertexColors: true,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });
      return { geo, mat };
    };

    const fine = buildCloud(560, 0.11, 0.72);
    const halos = buildCloud(90, 0.32, 0.20);

    return {
      particleGeo: fine.geo,
      particleMat: fine.mat,
      haloGeo: halos.geo,
      haloMat: halos.mat,
    };
  }, [glowTexture]);

  useEffect(() => {
    return () => {
      mistTexture.dispose();
      glowTexture.dispose();
      lightConeTexture.dispose();
      mistGeometry.dispose();
      mistMaterials.forEach((m) => m.dispose());
      coneGeo.dispose();
      coneMaterials.forEach((m) => m.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
    };
  }, [
    mistTexture,
    glowTexture,
    lightConeTexture,
    mistGeometry,
    mistMaterials,
    coneGeo,
    coneMaterials,
    particleGeo,
    particleMat,
    haloGeo,
    haloMat,
  ]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const progress = scrollProgressRef.current;

    if (mistGroupRef.current) {
      const children = mistGroupRef.current.children;
      for (let i = 0; i < children.length; i++) {
        const mesh = children[i] as THREE.Mesh;
        const cfg = mistPlanes[i];
        mesh.position.x = cfg.x + Math.sin(t * cfg.speedX + cfg.phase) * 0.42;
        mesh.position.y = cfg.y + Math.cos(t * cfg.speedY + cfg.phase) * 0.18;
        mesh.rotation.z += cfg.speedRot * delta;
      }
    }

    if (conesGroupRef.current) {
      conesGroupRef.current.children.forEach((cone, idx) => {
        cone.rotation.z = coneSpecs[idx].rot[2] + Math.sin(t * 0.18 + idx) * 0.03;
      });
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.z = t * 0.008 + progress * 0.14;
    }

    if (haloParticlesRef.current) {
      haloParticlesRef.current.rotation.z = -t * 0.005 - progress * 0.08;
    }
  });

  return (
    <group>
      <group ref={conesGroupRef}>
        {coneSpecs.map((spec, idx) => (
          <mesh
            key={idx}
            geometry={coneGeo}
            material={coneMaterials[idx]}
            position={spec.pos}
            rotation={spec.rot}
          />
        ))}
      </group>

      <group ref={mistGroupRef}>
        {mistPlanes.map((cfg, idx) => (
          <mesh
            key={idx}
            geometry={mistGeometry}
            material={mistMaterials[idx]}
            position={[cfg.x, cfg.y, cfg.z]}
            scale={[cfg.scaleX, cfg.scaleY, 1]}
          />
        ))}
      </group>

      <points ref={particlesRef} geometry={particleGeo} material={particleMat} />
      <points ref={haloParticlesRef} geometry={haloGeo} material={haloMat} />
    </group>
  );
}

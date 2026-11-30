"use client";

import React, { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface SpatialWorldCorridorProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

interface NeuralClusterSpec {
  center: [number, number, number];
  radius: number;
  nodeCount: number;
  accentColor: string;
  speed: number;
}

interface MonolithSpec {
  position: [number, number, number];
  rotation: [number, number, number];
  accent: "cyan" | "amber" | "emerald";
}

export function SpatialWorldCorridor({
  scrollProgressRef,
  pointerRef,
  reducedMotion,
}: SpatialWorldCorridorProps) {
  const clustersGroupRef = useRef<THREE.Group>(null);
  const monolithsGroupRef = useRef<THREE.Group>(null);
  const beaconGroupRef = useRef<THREE.Group>(null);
  const ringsGroupRef = useRef<THREE.Group>(null);
  const wireframeGroupRef = useRef<THREE.Group>(null);

  const clusterSpecs: NeuralClusterSpec[] = useMemo(
    () => [
      { center: [-3.2, 1.1, -10.5], radius: 1.45, nodeCount: 14, accentColor: "#22D3EE", speed: 0.22 },
      { center: [3.4, -0.8, -16.5], radius: 1.55, nodeCount: 14, accentColor: "#10B981", speed: -0.18 },
      { center: [-3.4, -0.7, -23.5], radius: 1.65, nodeCount: 16, accentColor: "#F59E0B", speed: 0.16 },
      { center: [3.2, 1.0, -30.0], radius: 1.5, nodeCount: 14, accentColor: "#22D3EE", speed: -0.20 },
    ],
    []
  );

  const monolithSpecs: MonolithSpec[] = useMemo(
    () => [
      { position: [-4.2, -0.2, -12.5], rotation: [0, 0.34, 0.03], accent: "cyan" },
      { position: [4.2, 0.25, -18.0], rotation: [0, -0.36, -0.02], accent: "emerald" },
      { position: [-4.3, 0.15, -24.5], rotation: [0, 0.32, 0.02], accent: "amber" },
      { position: [4.1, -0.2, -31.0], rotation: [0, -0.34, -0.03], accent: "cyan" },
    ],
    []
  );

  // Shared geometries & materials
  const resources = useMemo(() => {
    const nodeSphereGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const monolithGeo = new THREE.BoxGeometry(1.7, 2.6, 0.12);
    const monolithFrameGeo = new THREE.BoxGeometry(1.78, 2.68, 0.06);
    const tunnelRingGeo = new THREE.TorusGeometry(4.4, 0.014, 12, 84);

    // Wireframe architectural accents — icosahedra & octahedra drifting in corridor
    const icoGeoSrc = new THREE.IcosahedronGeometry(1.0, 0);
    const icoEdgesGeo = new THREE.EdgesGeometry(icoGeoSrc);
    icoGeoSrc.dispose();

    const octaGeoSrc = new THREE.OctahedronGeometry(0.9, 0);
    const octaEdgesGeo = new THREE.EdgesGeometry(octaGeoSrc);
    octaGeoSrc.dispose();

    const tetraGeoSrc = new THREE.TetrahedronGeometry(0.8, 0);
    const tetraEdgesGeo = new THREE.EdgesGeometry(tetraGeoSrc);
    tetraGeoSrc.dispose();

    const obsidianSlabMat = new THREE.MeshStandardMaterial({
      color: "#091022",
      roughness: 0.28,
      metalness: 0.65,
      transparent: true,
      opacity: 0.88,
    });

    const cyanMat = new THREE.MeshBasicMaterial({
      color: "#22D3EE",
      transparent: true,
      opacity: 0.82,
    });
    const emeraldMat = new THREE.MeshBasicMaterial({
      color: "#10B981",
      transparent: true,
      opacity: 0.82,
    });
    const amberMat = new THREE.MeshBasicMaterial({
      color: "#F59E0B",
      transparent: true,
      opacity: 0.85,
    });

    const ringCyanMat = new THREE.MeshBasicMaterial({
      color: "#22D3EE",
      transparent: true,
      opacity: 0.16,
    });
    const ringAmberMat = new THREE.MeshBasicMaterial({
      color: "#F59E0B",
      transparent: true,
      opacity: 0.14,
    });

    // Wireframe line materials for architectural accents
    const wireCyanMat = new THREE.LineBasicMaterial({
      color: "#22D3EE",
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
    });
    const wireAmberMat = new THREE.LineBasicMaterial({
      color: "#F59E0B",
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
    });
    const wireEmeraldMat = new THREE.LineBasicMaterial({
      color: "#10B981",
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    });

    // Build neural node coordinates + connecting edges for each cluster
    const clusters = clusterSpecs.map((spec, cIdx) => {
      const nodes: [number, number, number][] = [];
      for (let i = 0; i < spec.nodeCount; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / spec.nodeCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i + cIdx * 1.1;
        const r = spec.radius * (0.65 + 0.35 * Math.sin(i * 2.1));
        nodes.push([
          Math.sin(phi) * Math.cos(theta) * r,
          Math.sin(phi) * Math.sin(theta) * r,
          Math.cos(phi) * r,
        ]);
      }

      const linePositions: number[] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i][0] - nodes[j][0];
          const dy = nodes[i][1] - nodes[j][1];
          const dz = nodes[i][2] - nodes[j][2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < spec.radius * 1.15) {
            linePositions.push(...nodes[i], ...nodes[j]);
          }
        }
      }

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(linePositions, 3)
      );
      const lineMat = new THREE.LineBasicMaterial({
        color: spec.accentColor,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
      });
      const nodeMat = new THREE.MeshBasicMaterial({
        color: spec.accentColor,
      });

      return { spec, nodes, lineGeo, lineMat, nodeMat };
    });

    // Contact Beacon Concentric Rings
    const beaconRing1Geo = new THREE.TorusGeometry(2.6, 0.022, 16, 96);
    const beaconRing2Geo = new THREE.TorusGeometry(2.1, 0.018, 16, 96);
    const beaconRing3Geo = new THREE.TorusGeometry(1.55, 0.015, 16, 80);

    return {
      nodeSphereGeo,
      monolithGeo,
      monolithFrameGeo,
      tunnelRingGeo,
      icoEdgesGeo,
      octaEdgesGeo,
      tetraEdgesGeo,
      obsidianSlabMat,
      cyanMat,
      emeraldMat,
      amberMat,
      ringCyanMat,
      ringAmberMat,
      wireCyanMat,
      wireAmberMat,
      wireEmeraldMat,
      clusters,
      beaconRing1Geo,
      beaconRing2Geo,
      beaconRing3Geo,
    };
  }, [clusterSpecs]);

  useEffect(() => {
    return () => {
      resources.nodeSphereGeo.dispose();
      resources.monolithGeo.dispose();
      resources.monolithFrameGeo.dispose();
      resources.tunnelRingGeo.dispose();
      resources.icoEdgesGeo.dispose();
      resources.octaEdgesGeo.dispose();
      resources.tetraEdgesGeo.dispose();
      resources.obsidianSlabMat.dispose();
      resources.cyanMat.dispose();
      resources.emeraldMat.dispose();
      resources.amberMat.dispose();
      resources.ringCyanMat.dispose();
      resources.ringAmberMat.dispose();
      resources.wireCyanMat.dispose();
      resources.wireAmberMat.dispose();
      resources.wireEmeraldMat.dispose();
      resources.beaconRing1Geo.dispose();
      resources.beaconRing2Geo.dispose();
      resources.beaconRing3Geo.dispose();
      resources.clusters.forEach((c) => {
        c.lineGeo.dispose();
        c.lineMat.dispose();
        c.nodeMat.dispose();
      });
    };
  }, [resources]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (clustersGroupRef.current) {
      clustersGroupRef.current.children.forEach((group, idx) => {
        const spec = clusterSpecs[idx];
        group.rotation.y += spec.speed * dt;
        group.rotation.x = Math.sin(t * 0.25 + idx) * 0.16;
      });
    }

    if (monolithsGroupRef.current) {
      monolithsGroupRef.current.children.forEach((monolith, idx) => {
        const base = monolithSpecs[idx];
        monolith.position.y = base.position[1] + Math.sin(t * 0.65 + idx * 1.4) * 0.12;
        monolith.rotation.y = base.rotation[1] + px * 0.06;
        monolith.rotation.x = base.rotation[0] - py * 0.04;
      });
    }

    if (ringsGroupRef.current) {
      ringsGroupRef.current.children.forEach((ring, idx) => {
        ring.rotation.z = t * (idx % 2 === 0 ? 0.05 : -0.04);
      });
    }

    if (wireframeGroupRef.current) {
      wireframeGroupRef.current.children.forEach((wire, idx) => {
        wire.rotation.x += (idx % 2 === 0 ? 0.004 : -0.003) * (1 + idx * 0.1);
        wire.rotation.y += (idx % 3 === 0 ? 0.005 : -0.004) * (1 + idx * 0.08);
      });
    }

    if (beaconGroupRef.current) {
      const [r1, r2, r3] = beaconGroupRef.current.children;
      if (r1) r1.rotation.z = t * 0.12;
      if (r2) {
        r2.rotation.x = Math.sin(t * 0.35) * 0.35;
        r2.rotation.y = t * 0.18;
      }
      if (r3) {
        r3.rotation.y = -t * 0.24;
        r3.rotation.x = Math.cos(t * 0.3) * 0.28;
      }
      beaconGroupRef.current.rotation.y = px * 0.12;
      beaconGroupRef.current.rotation.x = -py * 0.08;
    }
  });

  const tunnelZPositions = useMemo(() => [-8.5, -14.5, -20.5, -26.5, -32.5, -37.5], []);

  const getAccentMat = (accent: MonolithSpec["accent"]) => {
    if (accent === "amber") return resources.amberMat;
    if (accent === "emerald") return resources.emeraldMat;
    return resources.cyanMat;
  };

  return (
    <group>
      {/* Subtle Spatial Corridor Depth Rings */}
      <group ref={ringsGroupRef}>
        {tunnelZPositions.map((zPos, i) => (
          <mesh
            key={zPos}
            position={[0, 0, zPos]}
            geometry={resources.tunnelRingGeo}
            material={i % 2 === 0 ? resources.ringCyanMat : resources.ringAmberMat}
          />
        ))}
      </group>

      {/* Wireframe Geometric Accents — floating icosahedra/octahedra drifting in corridor depth */}
      <group ref={wireframeGroupRef}>
        <lineSegments
          geometry={resources.icoEdgesGeo}
          material={resources.wireCyanMat}
          position={[2.8, 1.4, -11.5]}
          rotation={[0.4, 0.6, 0.2]}
          scale={1.6}
        />
        <lineSegments
          geometry={resources.octaEdgesGeo}
          material={resources.wireAmberMat}
          position={[-3.2, -0.8, -17.5]}
          rotation={[-0.3, 1.1, 0.4]}
          scale={1.8}
        />
        <lineSegments
          geometry={resources.icoEdgesGeo}
          material={resources.wireEmeraldMat}
          position={[3.0, 0.6, -22.5]}
          rotation={[0.8, 0.3, -0.5]}
          scale={1.5}
        />
        <lineSegments
          geometry={resources.tetraEdgesGeo}
          material={resources.wireCyanMat}
          position={[-2.6, 1.2, -28.0]}
          rotation={[1.2, 0.8, 0.3]}
          scale={2.0}
        />
        <lineSegments
          geometry={resources.octaEdgesGeo}
          material={resources.wireAmberMat}
          position={[2.4, -1.0, -34.0]}
          rotation={[-0.6, 1.4, -0.4]}
          scale={1.6}
        />
      </group>

      {/* Neural / Vector Node Constellations */}
      <group ref={clustersGroupRef}>
        {resources.clusters.map((cluster, idx) => (
          <group key={idx} position={cluster.spec.center}>
            <lineSegments geometry={cluster.lineGeo} material={cluster.lineMat} />
            {cluster.nodes.map((nodePos, nIdx) => (
              <mesh
                key={nIdx}
                position={nodePos}
                geometry={resources.nodeSphereGeo}
                material={cluster.nodeMat}
              />
            ))}
          </group>
        ))}
      </group>

      {/* Floating 3D Architectural Monolith Slabs */}
      <group ref={monolithsGroupRef}>
        {monolithSpecs.map((spec, idx) => (
          <group key={idx} position={spec.position} rotation={spec.rotation}>
            <mesh geometry={resources.monolithGeo} material={resources.obsidianSlabMat} />
            <mesh
              position={[0, 0, -0.02]}
              geometry={resources.monolithFrameGeo}
              material={getAccentMat(spec.accent)}
            />
          </group>
        ))}
      </group>

      {/* Contact & Hire Me Luminous Astrolabe Beacon (Corridor Finale) */}
      <group ref={beaconGroupRef} position={[0, 0, -39.5]}>
        <mesh geometry={resources.beaconRing1Geo} material={resources.cyanMat} />
        <mesh geometry={resources.beaconRing2Geo} material={resources.amberMat} />
        <mesh geometry={resources.beaconRing3Geo} material={resources.emeraldMat} />
      </group>
    </group>
  );
}

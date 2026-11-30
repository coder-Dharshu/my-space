"use client";

import React, { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  createBookCoverTexture,
  createSpineTexture,
  createPageTexture,
  createPageEdgeTexture,
} from "./textures";

interface LivingBookProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
  isPortrait?: boolean;
  reducedMotion: boolean;
  onBookClick?: () => void;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

const PAGE_W = 2.08;
const PAGE_H = 2.88;
const PAGE_BLOCK_D = 0.256;
const COVER_W = 2.24;
const COVER_H = 3.06;
const COVER_T = 0.068;
const SPINE_W = 0.36; // Back cover inner at -0.146, Front cover inner at +0.146
const HALF_W = COVER_W / 2; // 1.12 -> spine axis sits at x = -HALF_W inside bookPoseRef

/**
 * Curved paper sheet anchored at spine edge (x = 0 .. +width)
 * for authentic open-spread gutter curvature.
 */
function createCurvedPageGeometry(
  width: number,
  height: number,
  archHeight: number
): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(width, height, 24, 8);
  geo.translate(width / 2, 0, 0);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const u = Math.abs(x) / width;
    const zCurve = Math.sin(Math.pow(u, 0.72) * Math.PI) * archHeight;
    pos.setZ(i, zCurve);
  }
  geo.computeVertexNormals();
  return geo;
}

export function LivingBook({
  scrollProgressRef,
  pointerRef,
  isMobile,
  isPortrait = false,
  reducedMotion,
  onBookClick,
}: LivingBookProps) {
  const bookRootRef = useRef<THREE.Group>(null);
  const bookPoseRef = useRef<THREE.Group>(null);
  const frontCoverPivotRef = useRef<THREE.Group>(null);
  const leftSpreadPivotRef = useRef<THREE.Group>(null);
  const rightPageMeshRef = useRef<THREE.Mesh>(null);
  const spineFilamentRef = useRef<THREE.Mesh>(null);
  const turn1PivotRef = useRef<THREE.Group>(null);
  const turn2PivotRef = useRef<THREE.Group>(null);
  const portalGlowRef = useRef<THREE.Mesh>(null);
  const orbitalGroupRef = useRef<THREE.Group>(null);
  const orbitalRing1Ref = useRef<THREE.Group>(null);
  const orbitalRing2Ref = useRef<THREE.Group>(null);
  const hoverStateRef = useRef(0);

  // Textures
  const coverTexture = useMemo(() => createBookCoverTexture(), []);
  const spineTexture = useMemo(() => createSpineTexture(), []);
  const leftPageTexture = useMemo(() => createPageTexture("left"), []);
  const rightPageTexture = useMemo(() => createPageTexture("right"), []);
  const pageEdgeTexture = useMemo(() => createPageEdgeTexture(), []);

  // Geometries
  const rightPageGeo = useMemo(() => createCurvedPageGeometry(PAGE_W, PAGE_H, 0.095), []);
  const leftPageGeo = useMemo(() => createCurvedPageGeometry(PAGE_W, PAGE_H, -0.095), []);

  const turn1Geo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, 14, 4);
    geo.translate(PAGE_W / 2, 0, 0);
    return geo;
  }, []);

  const turn2Geo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, 14, 4);
    geo.translate(PAGE_W / 2, 0, 0);
    return geo;
  }, []);

  const turnBaseX = useMemo(() => {
    const pos = turn1Geo.attributes.position as THREE.BufferAttribute;
    const arr = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      arr[i] = pos.getX(i);
    }
    return arr;
  }, [turn1Geo]);

  // Materials
  const materials = useMemo(() => {
    const darkLeather = new THREE.MeshStandardMaterial({
      color: "#091021",
      roughness: 0.56,
      metalness: 0.22,
    });
    const coverFront = new THREE.MeshStandardMaterial({
      map: coverTexture,
      roughness: 0.40,
      metalness: 0.26,
    });
    const spineMat = new THREE.MeshStandardMaterial({
      map: spineTexture,
      roughness: 0.44,
      metalness: 0.32,
    });
    const goldTrim = new THREE.MeshStandardMaterial({
      color: "#F59E0B",
      roughness: 0.24,
      metalness: 0.88,
      emissive: "#92400E",
      emissiveIntensity: 0.22,
    });
    const cyanFilament = new THREE.MeshBasicMaterial({
      color: "#22D3EE",
      transparent: true,
      opacity: 0.8,
    });
    const pageEdgeMat = new THREE.MeshStandardMaterial({
      map: pageEdgeTexture,
      color: "#EDE5D5",
      roughness: 0.88,
      metalness: 0.02,
    });
    const leftPageMat = new THREE.MeshStandardMaterial({
      map: leftPageTexture,
      roughness: 0.84,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const rightPageMat = new THREE.MeshStandardMaterial({
      map: rightPageTexture,
      roughness: 0.84,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const portalMat = new THREE.MeshBasicMaterial({
      color: "#22D3EE",
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const holoCyanRing = new THREE.MeshBasicMaterial({
      color: "#22D3EE",
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const holoAmberRing = new THREE.MeshBasicMaterial({
      color: "#F59E0B",
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const holoNodeMat = new THREE.MeshBasicMaterial({
      color: "#22D3EE",
      transparent: true,
      opacity: 0.88,
    });
    const holoAmberNodeMat = new THREE.MeshBasicMaterial({
      color: "#F59E0B",
      transparent: true,
      opacity: 0.9,
    });

    return {
      darkLeather,
      coverFront,
      spineMat,
      goldTrim,
      cyanFilament,
      pageEdgeMat,
      leftPageMat,
      rightPageMat,
      portalMat,
      holoCyanRing,
      holoAmberRing,
      holoNodeMat,
      holoAmberNodeMat,
    };
  }, [coverTexture, spineTexture, leftPageTexture, rightPageTexture, pageEdgeTexture]);

  useEffect(() => {
    return () => {
      coverTexture.dispose();
      spineTexture.dispose();
      leftPageTexture.dispose();
      rightPageTexture.dispose();
      pageEdgeTexture.dispose();
      rightPageGeo.dispose();
      leftPageGeo.dispose();
      turn1Geo.dispose();
      turn2Geo.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [
    coverTexture,
    spineTexture,
    leftPageTexture,
    rightPageTexture,
    pageEdgeTexture,
    rightPageGeo,
    leftPageGeo,
    turn1Geo,
    turn2Geo,
    materials,
  ]);

  const dampedProgressRef = useRef(0);
  const introProgressRef = useRef(reducedMotion ? 1 : 0);

  const deformTurningPage = (geo: THREE.PlaneGeometry, progress: number, amplitude: number) => {
    const curl = Math.sin(progress * Math.PI) * amplitude;
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const origX = turnBaseX[i];
      const u = origX / PAGE_W;
      pos.setZ(i, Math.sin(u * Math.PI) * curl);
    }
    pos.needsUpdate = true;
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const rawProgress = scrollProgressRef.current;
    dampedProgressRef.current = THREE.MathUtils.damp(
      dampedProgressRef.current,
      rawProgress,
      4.5,
      dt
    );
    introProgressRef.current = THREE.MathUtils.damp(
      introProgressRef.current,
      1,
      3.2,
      dt
    );
    const p = dampedProgressRef.current;
    const intro = introProgressRef.current;

    const openT = smoothstep(0.15, 0.38, p);
    const diveT = smoothstep(0.50, 0.72, p);

    // 1. Floating bob, smooth entry glide & responsive mouse tilt on book root
    if (bookRootRef.current) {
      const floatAmt = reducedMotion ? 0 : (1 - diveT) * 0.055;
      bookRootRef.current.position.y = Math.sin(t * 1.05) * floatAmt;
      bookRootRef.current.position.z = (1 - intro) * -1.4;

      const hoverBoost = 1 + hoverStateRef.current * 0.35;
      const tiltStrength = reducedMotion ? 0 : (1 - diveT * 0.85) * 0.12 * hoverBoost;
      const targetRotX = -pointerRef.current.y * tiltStrength * 0.55;
      const targetRotY = pointerRef.current.x * tiltStrength + (1 - intro) * -0.45;
      bookRootRef.current.rotation.x = THREE.MathUtils.damp(
        bookRootRef.current.rotation.x,
        targetRotX,
        4.5,
        dt
      );
      bookRootRef.current.rotation.y = THREE.MathUtils.damp(
        bookRootRef.current.rotation.y,
        targetRotY,
        4.5,
        dt
      );
    }

    // 2. Book Pose: Act I heroic 3/4 view -> Act II centered open spread -> Act III dive
    if (bookPoseRef.current) {
      const closedX = isMobile ? 0 : 1.54;
      const openX = HALF_W; // Aligns spine (-HALF_W) cleanly at x = 0
      // Portrait: float book in upper viewport center; card lives in bottom 42vh
      const closedY = isPortrait ? 0.55 : isMobile ? 0.42 : 0.0;
      const openY = isPortrait ? 0.18 : -0.02;

      bookPoseRef.current.position.x = THREE.MathUtils.lerp(closedX, openX, openT);
      bookPoseRef.current.position.y = THREE.MathUtils.lerp(closedY, openY, openT);

      bookPoseRef.current.rotation.y = THREE.MathUtils.lerp(-0.38, 0.0, openT);
      bookPoseRef.current.rotation.x = THREE.MathUtils.lerp(0.08, 0.04, openT);
      bookPoseRef.current.rotation.z = THREE.MathUtils.lerp(-0.04, 0.0, openT);

      // Portrait: slightly smaller to fit clearly in upper ~55vh above identity card
      const baseScale = isPortrait ? 0.52 : isMobile ? 0.68 : 0.96;
      const openScale = isPortrait ? 0.52 : isMobile ? 0.64 : 1.02;
      const s = THREE.MathUtils.lerp(baseScale, openScale, openT) * (1 + diveT * 0.35);
      bookPoseRef.current.scale.setScalar(s);
    }

    // 3. Hinged Front Cover (0 -> -0.90*PI swings outward toward viewer and left)
    if (frontCoverPivotRef.current) {
      frontCoverPivotRef.current.rotation.y = -Math.PI * (0.90 * openT + 0.07 * diveT);
    }

    // 4. Right Open Curved Page (STRICTLY hidden while closed so zero white bleed can happen!)
    if (rightPageMeshRef.current) {
      rightPageMeshRef.current.visible = openT > 0.035;
      rightPageMeshRef.current.scale.z = smoothstep(0.04, 0.36, openT);
    }

    // 5. Spine Luminescent Filament (only inside open spread gutter)
    if (spineFilamentRef.current) {
      spineFilamentRef.current.visible = openT > 0.06;
    }

    // 6. Left Resting Open Page Stack
    if (leftSpreadPivotRef.current) {
      leftSpreadPivotRef.current.rotation.y = -Math.PI * (0.875 * openT + 0.06 * diveT);
      leftSpreadPivotRef.current.visible = openT > 0.04;
    }

    // 7. Two Staggered Dynamic Turning Pages with real-time vertex curl
    const turn1T = smoothstep(0.18, 0.38, p);
    if (turn1PivotRef.current) {
      const visible1 = turn1T > 0.01 && turn1T < 0.99;
      turn1PivotRef.current.visible = visible1;
      if (visible1) {
        turn1PivotRef.current.rotation.y = -Math.PI * 0.865 * turn1T;
        deformTurningPage(turn1Geo, turn1T, 0.44);
      }
    }

    const turn2T = smoothstep(0.24, 0.44, p);
    if (turn2PivotRef.current) {
      const visible2 = turn2T > 0.01 && turn2T < 0.99;
      turn2PivotRef.current.visible = visible2;
      if (visible2) {
        turn2PivotRef.current.rotation.y = -Math.PI * 0.87 * turn2T;
        deformTurningPage(turn2Geo, turn2T, 0.36);
      }
    }

    // 8. Holographic Neural Node Orbital Rings around the Closed Book (Act I)
    if (orbitalGroupRef.current) {
      const orbitFade = 1 - smoothstep(0.10, 0.28, p);
      orbitalGroupRef.current.visible = orbitFade > 0.02;
      if (orbitalGroupRef.current.visible) {
        materials.holoCyanRing.opacity = orbitFade * (0.44 + hoverStateRef.current * 0.25);
        materials.holoAmberRing.opacity = orbitFade * (0.34 + hoverStateRef.current * 0.22);
        materials.holoNodeMat.opacity = orbitFade * 0.88;
        materials.holoAmberNodeMat.opacity = orbitFade * 0.9;
        orbitalGroupRef.current.scale.setScalar(1 + (1 - orbitFade) * 0.35);

        if (!reducedMotion) {
          if (orbitalRing1Ref.current) {
            orbitalRing1Ref.current.rotation.z = t * 0.24;
          }
          if (orbitalRing2Ref.current) {
            orbitalRing2Ref.current.rotation.z = -t * 0.19;
          }
        }
      }
    }

    // 9. Portal Glow inside Spine Gutter during Act II -> III Dive
    if (portalGlowRef.current) {
      const portalIntensity = smoothstep(0.45, 0.60, p) * (1 - smoothstep(0.75, 0.88, p));
      materials.portalMat.opacity = portalIntensity * 0.56;
      portalGlowRef.current.scale.set(
        0.5 + portalIntensity * 1.45,
        1 + portalIntensity * 0.4,
        1
      );
    }

    // 10. Gold trim hover glow
    materials.goldTrim.emissiveIntensity = THREE.MathUtils.damp(
      materials.goldTrim.emissiveIntensity,
      0.22 + hoverStateRef.current * 0.55,
      8,
      dt
    );
  });

  const coverGroupMaterials = useMemo(
    () => [
      materials.darkLeather,
      materials.darkLeather,
      materials.darkLeather,
      materials.darkLeather,
      materials.coverFront,
      materials.darkLeather,
    ],
    [materials]
  );

  // Corner guard anchors for front cover (sleek L-brackets at fore-edge corners)
  const cornerAnchors: [number, number, number][] = useMemo(
    () => [
      [COVER_W - 0.01, COVER_H / 2 - 0.01, -1],
      [COVER_W - 0.01, -COVER_H / 2 + 0.01, 1],
    ],
    []
  );

  // Raised metallic spine rib Y-positions
  const spineRibYs = useMemo(() => [-1.18, -0.78, 0.78, 1.18], []);

  return (
    <group ref={bookRootRef}>
      <group
        ref={bookPoseRef}
        onClick={(e) => {
          if (scrollProgressRef.current < 0.22 && onBookClick) {
            e.stopPropagation();
            onBookClick();
          }
        }}
        onPointerOver={(e) => {
          if (scrollProgressRef.current < 0.22) {
            e.stopPropagation();
            hoverStateRef.current = 1;
            document.body.style.cursor = "pointer";
          }
        }}
        onPointerOut={() => {
          hoverStateRef.current = 0;
          document.body.style.cursor = "auto";
        }}
      >
        {/* HOLOGRAPHIC NEURAL ORBITAL RINGS AROUND BOOK (Act I) */}
        <group ref={orbitalGroupRef} position={[0, 0, 0]}>
          <group rotation={[0.52, -0.22, 0.34]}>
            <group ref={orbitalRing1Ref}>
              <mesh material={materials.holoCyanRing}>
                <torusGeometry args={[2.08, 0.011, 12, 96]} />
              </mesh>
              <mesh position={[2.08, 0, 0]} material={materials.holoNodeMat}>
                <sphereGeometry args={[0.045, 12, 12]} />
              </mesh>
              <mesh position={[-2.08, 0, 0]} material={materials.holoNodeMat}>
                <sphereGeometry args={[0.038, 12, 12]} />
              </mesh>
            </group>
          </group>

          <group rotation={[-0.45, 0.32, -0.28]}>
            <group ref={orbitalRing2Ref}>
              <mesh material={materials.holoAmberRing}>
                <torusGeometry args={[2.32, 0.009, 12, 96]} />
              </mesh>
              <mesh position={[0, 2.32, 0]} material={materials.holoAmberNodeMat}>
                <sphereGeometry args={[0.042, 12, 12]} />
              </mesh>
              <mesh position={[0, -2.32, 0]} material={materials.holoAmberNodeMat}>
                <sphereGeometry args={[0.036, 12, 12]} />
              </mesh>
            </group>
          </group>
        </group>

        {/* BACK COVER (Static base centered at x = 0, z = -SPINE_W / 2 = -0.18) */}
        <mesh
          position={[0, 0, -SPINE_W / 2]}
          material={materials.darkLeather}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[COVER_W, COVER_H, COVER_T]} />
        </mesh>

        {/* GOLD TRIM ON BACK COVER FORE-EDGE */}
        <mesh position={[HALF_W - 0.015, 0, -SPINE_W / 2]} material={materials.goldTrim}>
          <boxGeometry args={[0.032, COVER_H + 0.008, COVER_T + 0.01]} />
        </mesh>

        {/* RECESSED WARM IVORY PAPER BLOCK WITH STACKED PAGE-EDGE RIDGING
            Strictly z = -0.128 .. +0.128, x = -1.06 .. +1.02 (never pokes through covers!) */}
        <mesh
          position={[-0.02, 0, 0]}
          material={materials.pageEdgeMat}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[PAGE_W, PAGE_H, PAGE_BLOCK_D]} />
        </mesh>

        {/* RIGHT OPEN CURVED PAGE (Hidden while closed; rises gracefully as cover opens) */}
        <mesh
          ref={rightPageMeshRef}
          position={[-HALF_W + 0.06, 0, 0.132]}
          geometry={rightPageGeo}
          material={materials.rightPageMat}
          receiveShadow
          visible={false}
        />

        {/* SCULPTED ROUNDED SPINE WITH RAISED METALLIC GOLD RIBS */}
        <group position={[-HALF_W - COVER_T * 0.35, 0, 0]}>
          <mesh
            rotation={[0, -Math.PI / 2, 0]}
            material={materials.spineMat}
            castShadow
          >
            <boxGeometry args={[SPINE_W + COVER_T * 0.42, COVER_H, COVER_T * 1.1]} />
          </mesh>

          {/* Raised Metallic Gold Spine Bands */}
          {spineRibYs.map((ry) => (
            <mesh key={ry} position={[-COVER_T * 0.45, ry, 0]} material={materials.goldTrim}>
              <boxGeometry args={[0.025, 0.036, SPINE_W + COVER_T * 0.65]} />
            </mesh>
          ))}
        </group>

        {/* CYAN LUMINESCENT SPINE SEAM FILAMENT (Visible inside open spread) */}
        <mesh
          ref={spineFilamentRef}
          position={[-HALF_W + 0.06, 0, 0.135]}
          material={materials.cyanFilament}
          visible={false}
        >
          <boxGeometry args={[0.018, PAGE_H * 0.94, 0.018]} />
        </mesh>

        {/* PORTAL GLOW BEAM INSIDE SPINE GUTTER (Act II -> III Dive) */}
        <mesh
          ref={portalGlowRef}
          position={[-HALF_W + 0.05, 0, 0.16]}
          material={materials.portalMat}
        >
          <planeGeometry args={[1.6, PAGE_H * 1.3]} />
        </mesh>

        {/* LEFT RESTING OPEN PAGE STACK */}
        <group
          ref={leftSpreadPivotRef}
          position={[-HALF_W + 0.06, 0, 0.132]}
          visible={false}
        >
          <mesh
            geometry={leftPageGeo}
            material={materials.leftPageMat}
            receiveShadow
          />
          <mesh
            position={[PAGE_W / 2, 0, -0.052]}
            material={materials.pageEdgeMat}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[PAGE_W, PAGE_H, 0.092]} />
          </mesh>
        </group>

        {/* TWO STAGGERED DYNAMIC CURLING TURNING PAGES */}
        <group
          ref={turn1PivotRef}
          position={[-HALF_W + 0.065, 0, 0.138]}
          visible={false}
        >
          <mesh
            geometry={turn1Geo}
            material={materials.rightPageMat}
            castShadow
            receiveShadow
          />
        </group>

        <group
          ref={turn2PivotRef}
          position={[-HALF_W + 0.07, 0, 0.140]}
          visible={false}
        >
          <mesh
            geometry={turn2Geo}
            material={materials.leftPageMat}
            castShadow
            receiveShadow
          />
        </group>

        {/* HINGED FRONT COVER (Pivots cleanly at spine x = -HALF_W, z = +SPINE_W/2 = +0.18) */}
        <group
          ref={frontCoverPivotRef}
          position={[-HALF_W, 0, SPINE_W / 2]}
        >
          {/* Main Cover Board (z: +0.146 .. +0.214) */}
          <mesh
            position={[HALF_W, 0, 0]}
            material={coverGroupMaterials}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[COVER_W, COVER_H, COVER_T]} />
          </mesh>

          {/* Subtle Raised Gold Fore-Edge Trim Rail */}
          <mesh position={[COVER_W - 0.015, 0, 0.008]} material={materials.goldTrim}>
            <boxGeometry args={[0.032, COVER_H + 0.008, COVER_T + 0.012]} />
          </mesh>

          {/* Beveled Metallic L-Bracket Corner Guards on Front Fore-Edge */}
          {cornerAnchors.map(([cx, cy, dirY], idx) => (
            <group key={idx} position={[cx, cy, COVER_T / 2 + 0.004]}>
              <mesh position={[-0.09, 0, 0]} material={materials.goldTrim}>
                <boxGeometry args={[0.18, 0.026, 0.012]} />
              </mesh>
              <mesh position={[0, dirY * 0.09, 0]} material={materials.goldTrim}>
                <boxGeometry args={[0.026, 0.18, 0.012]} />
              </mesh>
            </group>
          ))}

          {/* Top & Bottom Spine Metallic Hinge Clasps */}
          <mesh position={[0.05, COVER_H / 2 - 0.12, COVER_T / 2 + 0.005]} material={materials.goldTrim}>
            <boxGeometry args={[0.11, 0.065, 0.014]} />
          </mesh>
          <mesh position={[0.05, -COVER_H / 2 + 0.12, COVER_T / 2 + 0.005]} material={materials.goldTrim}>
            <boxGeometry args={[0.11, 0.065, 0.014]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

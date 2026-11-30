"use client";

import * as THREE from "three";

/**
 * Generates a unified dark midnight-indigo/charcoal (#091021) hardcover texture
 * with crisp warm amber/gold (#F59E0B) geometric framing, subtle cyan (#22D3EE)
 * orbital accents, and embossed typography for DHARSHAN G.
 */
export function createBookCoverTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 1408;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  // Unified deep midnight-indigo / charcoal composite hardcover base (#091021)
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, "#091021");
  bgGrad.addColorStop(0.5, "#0D1528");
  bgGrad.addColorStop(1, "#070B17");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Fine matte leather / composite micro-grain
  ctx.fillStyle = "rgba(255, 255, 255, 0.016)";
  for (let i = 0; i < 7000; i++) {
    const x = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) * width;
    const y = Math.abs((Math.sin(i * 78.233) * 19341.123) % 1) * height;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle recessed hinge groove along spine left edge (dark indentation, never white!)
  const grooveGrad = ctx.createLinearGradient(0, 0, 74, 0);
  grooveGrad.addColorStop(0, "rgba(2, 4, 10, 0.85)");
  grooveGrad.addColorStop(0.55, "rgba(2, 4, 10, 0.45)");
  grooveGrad.addColorStop(0.72, "rgba(245, 158, 11, 0.22)");
  grooveGrad.addColorStop(0.8, "rgba(2, 4, 10, 0.2)");
  grooveGrad.addColorStop(1, "rgba(9, 16, 33, 0)");
  ctx.fillStyle = grooveGrad;
  ctx.fillRect(0, 0, 74, height);

  // Subtle bioluminescent cyan & emerald glow behind central orbital diagram
  const glowGrad = ctx.createRadialGradient(
    width * 0.53,
    height * 0.43,
    16,
    width * 0.53,
    height * 0.43,
    400
  );
  glowGrad.addColorStop(0, "rgba(34, 211, 238, 0.16)");
  glowGrad.addColorStop(0.5, "rgba(16, 185, 129, 0.06)");
  glowGrad.addColorStop(1, "rgba(9, 16, 33, 0)");
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, width, height);

  // Crisp amber/gold outer and inner geometric border framing
  ctx.strokeStyle = "#F59E0B";
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 58, width - 130, height - 116);

  ctx.strokeStyle = "rgba(245, 158, 11, 0.38)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(88, 74, width - 162, height - 148);

  // Corner cyan telemetry dots inside the gold frame
  const corners: [number, number][] = [
    [108, 94],
    [width - 94, 94],
    [108, height - 94],
    [width - 94, height - 94],
  ];
  corners.forEach(([x, y]) => {
    ctx.fillStyle = "#22D3EE";
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Central geometric orbital & neural vector emblem
  const cx = width * 0.53;
  const cy = height * 0.43;
  ctx.save();
  ctx.translate(cx, cy);

  // Outer cyan telemetry ticks ring
  ctx.strokeStyle = "rgba(34, 211, 238, 0.42)";
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 11]);
  ctx.beginPath();
  ctx.arc(0, 0, 224, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Primary metallic gold ring
  ctx.strokeStyle = "rgba(245, 158, 11, 0.78)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 174, 0, Math.PI * 2);
  ctx.stroke();

  // Inner emerald intelligence orbit
  ctx.strokeStyle = "rgba(16, 185, 129, 0.5)";
  ctx.lineWidth = 1.75;
  ctx.beginPath();
  ctx.arc(0, 0, 118, 0, Math.PI * 2);
  ctx.stroke();

  // Neural constellation filaments & nodes
  const nodes: [number, number][] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    nodes.push([Math.cos(a) * 144, Math.sin(a) * 144]);
  }
  ctx.strokeStyle = "rgba(34, 211, 238, 0.36)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < nodes.length; i++) {
    const [x1, y1] = nodes[i];
    const [x2, y2] = nodes[(i + 3) % nodes.length];
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.fillStyle = i % 2 === 0 ? "#22D3EE" : "#F59E0B";
    ctx.beginPath();
    ctx.arc(x1, y1, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#F5F0E6";
  ctx.beginPath();
  ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Top telemetry tag
  ctx.textAlign = "center";
  ctx.fillStyle = "#22D3EE";
  ctx.font = "600 21px monospace";
  ctx.fillText("LIVING CODEX  ·  EDITION 01", cx, 166);

  // Embossed shadow + crisp foil typography for DHARSHAN G.
  ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
  ctx.font = "900 80px sans-serif";
  ctx.fillText("DHARSHAN G.", cx + 2, height - 324);

  ctx.fillStyle = "#F5F0E6";
  ctx.fillText("DHARSHAN G.", cx, height - 328);

  // Gold metallic rule
  ctx.strokeStyle = "#F59E0B";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - 165, height - 288);
  ctx.lineTo(cx + 165, height - 288);
  ctx.stroke();

  ctx.fillStyle = "#F59E0B";
  ctx.font = "700 25px monospace";
  ctx.fillText("AI/ML & FULL STACK ENGINEER", cx, height - 240);

  ctx.fillStyle = "rgba(203, 213, 225, 0.72)";
  ctx.font = "500 19px monospace";
  ctx.fillText("RAG  ·  AGENTIC SYSTEMS  ·  WEB ARCHITECTURE", cx, height - 196);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Generates an embossed midnight indigo + warm gold banded spine texture.
 */
export function createSpineTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, width, 0);
  grad.addColorStop(0, "#050811");
  grad.addColorStop(0.5, "#0E1730");
  grad.addColorStop(1, "#050811");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Rotated spine lettering
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#F59E0B";
  ctx.font = "800 32px sans-serif";
  ctx.fillText("DHARSHAN G.  ·  AI CODEX", 0, 0);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Generates realistic fine stacked paper-leaf striations for the recessed ivory page edges.
 */
export function createPageEdgeTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#EDE5D5";
  ctx.fillRect(0, 0, width, height);

  // Stacked paper sheet lines along Z thickness
  for (let x = 0; x < width; x += 5) {
    ctx.fillStyle = x % 10 === 0 ? "rgba(120, 100, 75, 0.22)" : "rgba(255, 250, 240, 0.45)";
    ctx.fillRect(x, 0, 2, height);
  }

  // Subtle ambient shadow toward inner cover edges
  const edgeGrad = ctx.createLinearGradient(0, 0, width, 0);
  edgeGrad.addColorStop(0, "rgba(15, 23, 42, 0.25)");
  edgeGrad.addColorStop(0.15, "rgba(15, 23, 42, 0)");
  edgeGrad.addColorStop(0.85, "rgba(15, 23, 42, 0)");
  edgeGrad.addColorStop(1, "rgba(15, 23, 42, 0.25)");
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, width, height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/**
 * Generates warm ivory (#F5F0E6) textured paper pages with subtle illuminated schematics
 * and spine gutter shadows so the 3D spread feels richly tactile.
 */
export function createPageTexture(side: "left" | "right"): THREE.CanvasTexture {
  const width = 1024;
  const height = 1408;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#F5F0E6";
  ctx.fillRect(0, 0, width, height);

  // Subtle parchment grain
  for (let i = 0; i < 4200; i++) {
    const x = Math.abs((Math.sin(i * 41.23) * 23456.78) % 1) * width;
    const y = Math.abs((Math.sin(i * 93.17) * 54321.12) % 1) * height;
    ctx.fillStyle = i % 2 === 0 ? "rgba(180, 162, 130, 0.08)" : "rgba(255, 255, 255, 0.25)";
    ctx.fillRect(x, y, 2, 2);
  }

  // Spine crease shadow
  const gutterX = side === "left" ? width : 0;
  const gutterGrad = ctx.createLinearGradient(
    gutterX,
    0,
    side === "left" ? width - 170 : 170,
    0
  );
  gutterGrad.addColorStop(0, "rgba(15, 23, 42, 0.30)");
  gutterGrad.addColorStop(0.35, "rgba(15, 23, 42, 0.10)");
  gutterGrad.addColorStop(1, "rgba(245, 240, 230, 0)");
  ctx.fillStyle = gutterGrad;
  ctx.fillRect(side === "left" ? width - 170 : 0, 0, 170, height);

  // Delicate architectural margin & schematic motif
  ctx.strokeStyle = "rgba(15, 23, 42, 0.10)";
  ctx.lineWidth = 2;
  ctx.strokeRect(54, 54, width - 108, height - 108);

  ctx.strokeStyle = "rgba(34, 211, 238, 0.12)";
  ctx.lineWidth = 1.5;
  for (let y = 160; y < height - 140; y += 56) {
    ctx.beginPath();
    ctx.moveTo(86, y);
    ctx.lineTo(width - 86, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(217, 119, 6, 0.20)";
  ctx.lineWidth = 2;
  const diagX = side === "left" ? width * 0.48 : width * 0.52;
  const diagY = height * 0.5;
  ctx.beginPath();
  ctx.arc(diagX, diagY, 210, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(15, 23, 42, 0.08)";
  ctx.beginPath();
  ctx.arc(diagX, diagY, 270, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(15, 23, 42, 0.34)";
  ctx.font = "600 18px monospace";
  ctx.textAlign = side === "left" ? "left" : "right";
  ctx.fillText(
    side === "left" ? "FOLIO 01  ·  RAG & RETRIEVAL" : "FOLIO 02  ·  IDP & AGENTIC",
    side === "left" ? 86 : width - 86,
    98
  );

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/**
 * Soft multi-lobe volumetric cloud/mist texture for atmospheric ribbons.
 */
export function createMistTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, size, size);

  const lobes = [
    { x: 0.5, y: 0.5, r: 0.45, a: 0.36 },
    { x: 0.35, y: 0.46, r: 0.35, a: 0.26 },
    { x: 0.66, y: 0.52, r: 0.33, a: 0.25 },
    { x: 0.48, y: 0.36, r: 0.29, a: 0.20 },
    { x: 0.54, y: 0.64, r: 0.28, a: 0.18 },
  ];

  lobes.forEach((lobe) => {
    const cx = lobe.x * size;
    const cy = lobe.y * size;
    const radius = lobe.r * size;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, `rgba(186, 230, 253, ${lobe.a})`);
    grad.addColorStop(0.42, `rgba(34, 211, 238, ${lobe.a * 0.48})`);
    grad.addColorStop(0.75, `rgba(13, 21, 40, ${lobe.a * 0.16})`);
    grad.addColorStop(1, "rgba(6, 9, 19, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Vertical soft light-cone gradient texture for atmospheric volumetric beams.
 */
export function createLightConeTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  const vertGrad = ctx.createLinearGradient(0, 0, 0, height);
  vertGrad.addColorStop(0, "rgba(255, 255, 255, 0.32)");
  vertGrad.addColorStop(0.45, "rgba(34, 211, 238, 0.14)");
  vertGrad.addColorStop(1, "rgba(6, 9, 19, 0)");
  ctx.fillStyle = vertGrad;
  ctx.fillRect(0, 0, width, height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Soft glowing particle sprite texture.
 */
export function createGlowParticleTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.25, "rgba(255, 255, 255, 0.8)");
  grad.addColorStop(0.6, "rgba(255, 255, 255, 0.2)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

"use client";

import React, { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  type: "curiosity" | "lattice";
  connectionRadius: number;
}

export function CuriosityToEngineeringCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    // Mouse coordinates relative to canvas
    const mouse = { x: -1000, y: -1000, active: false };

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      initNodes();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    // Initialize the two contrasting states: Organic Curiosity (left) -> Structured Engineering Lattice (right)
    let nodes: Node[] = [];

    const initNodes = () => {
      nodes = [];
      const isMobile = width < 768;
      const totalCuriosity = isMobile ? 18 : 32;
      const totalLatticeCols = isMobile ? 4 : 6;
      const totalLatticeRows = isMobile ? 3 : 5;

      // 1. Organic Curiosity Particles (Drifting, fluid, curiosity state)
      for (let i = 0; i < totalCuriosity; i++) {
        const x = Math.random() * (width * 0.45);
        const y = Math.random() * height;
        nodes.push({
          x,
          y,
          targetX: x,
          targetY: y,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: Math.random() * 2 + 1.2,
          opacity: Math.random() * 0.4 + 0.25,
          type: "curiosity",
          connectionRadius: 85,
        });
      }

      // 2. Structured Engineering Lattice (Orthogonal, deterministic, engineering state)
      const startX = width * 0.52;
      const latticeWidth = width * 0.42;
      const latticeHeight = height * 0.75;
      const colStep = latticeWidth / (totalLatticeCols - 1);
      const rowStep = latticeHeight / (totalLatticeRows - 1);
      const offsetY = (height - latticeHeight) / 2;

      for (let c = 0; c < totalLatticeCols; c++) {
        for (let r = 0; r < totalLatticeRows; r++) {
          // Slight perspective skew to give architectural depth
          const targetX = startX + c * colStep + (r % 2 === 0 ? 0 : colStep * 0.25);
          const targetY = offsetY + r * rowStep;

          nodes.push({
            x: targetX,
            y: targetY,
            targetX,
            targetY,
            vx: 0,
            vy: 0,
            radius: (c === 0 || c === totalLatticeCols - 1) ? 2.5 : 2.0,
            opacity: 0.55,
            type: "lattice",
            connectionRadius: colStep * 1.35,
          });
        }
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Animation Loop
    let time = 0;
    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle background architectural coordinate grid lines on the right
      ctx.strokeStyle = "rgba(243, 240, 233, 0.025)";
      ctx.lineWidth = 1;
      const gridSpacing = 40;
      for (let x = width * 0.5; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(width * 0.5, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & Render Nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if (node.type === "curiosity") {
          // Fluid organic drift
          node.x += node.vx;
          node.y += node.vy;

          // Boundary bounce within left hemisphere
          if (node.x < 15 || node.x > width * 0.48) node.vx *= -1;
          if (node.y < 15 || node.y > height - 15) node.vy *= -1;

          // Gentle mouse attraction
          if (mouse.active) {
            const dx = mouse.x - node.x;
            const dy = mouse.y - node.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140) {
              node.x += (dx / dist) * 0.8;
              node.y += (dy / dist) * 0.8;
            }
          }
        } else {
          // Structured lattice subtle floating breathing
          const breatheX = Math.sin(time + node.targetY * 0.01) * 2;
          const breatheY = Math.cos(time + node.targetX * 0.01) * 2;

          // Mouse deflection for tactile feedback
          if (mouse.active) {
            const dx = mouse.x - (node.targetX + breatheX);
            const dy = mouse.y - (node.targetY + breatheY);
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              const force = (120 - dist) / 120;
              node.x = node.targetX + breatheX - (dx / dist) * force * 15;
              node.y = node.targetY + breatheY - (dy / dist) * force * 15;
            } else {
              node.x += (node.targetX + breatheX - node.x) * 0.1;
              node.y += (node.targetY + breatheY - node.y) * 0.1;
            }
          } else {
            node.x += (node.targetX + breatheX - node.x) * 0.1;
            node.y += (node.targetY + breatheY - node.y) * 0.1;
          }
        }

        // Render Node Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        if (node.type === "lattice") {
          ctx.fillStyle = `rgba(198, 181, 143, ${node.opacity})`; // Champagne
        } else {
          ctx.fillStyle = `rgba(243, 240, 233, ${node.opacity})`; // Warm Ivory
        }
        ctx.fill();
      }

      // Render Interconnections (The Transformation Vector Lines)
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Connect curiosity to curiosity (organic web)
          if (a.type === "curiosity" && b.type === "curiosity" && dist < a.connectionRadius) {
            const alpha = (1 - dist / a.connectionRadius) * 0.18;
            ctx.strokeStyle = `rgba(166, 155, 135, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }

          // Connect lattice to lattice (rigid orthogonal engineering structures)
          if (a.type === "lattice" && b.type === "lattice" && dist < a.connectionRadius) {
            const alpha = (1 - dist / a.connectionRadius) * 0.28;
            ctx.strokeStyle = `rgba(198, 181, 143, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }

          // Transformative Bridge Lines: Connect curiosity near the center to the lattice!
          if (a.type === "curiosity" && b.type === "lattice" && dist < 110) {
            const pulse = (Math.sin(time * 3 + dist * 0.05) + 1) * 0.5;
            const alpha = (1 - dist / 110) * 0.35 * pulse;
            ctx.strokeStyle = `rgba(198, 181, 143, ${alpha})`;
            ctx.setLineDash([3, 4]); // Dashed bridge line symbolizing conversion
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            ctx.setLineDash([]); // Reset
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-auto overflow-hidden opacity-85 select-none -z-10">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle depth gradients around edges */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-transparent to-[#171717]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#171717]/60 via-transparent to-[#171717] pointer-events-none" />
    </div>
  );
}


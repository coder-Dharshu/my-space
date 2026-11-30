"use client";

import React, { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  stage: "idea" | "intelligence" | "system";
  pulsePhase: number;
}

export function IdeasToIntelligenceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeStage, setActiveStage] = useState<string>("SYSTEM CONVERGENCE");
  const [entropyMetric, setEntropyMetric] = useState<string>("0.142");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const mouse = { x: -2000, y: -2000, isHovered: false };

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.isHovered = true;
    };

    const handleMouseLeave = () => {
      mouse.isHovered = false;
      mouse.x = -2000;
      mouse.y = -2000;
    };

    let particles: Particle[] = [];

    const initParticles = () => {
      particles = [];
      const isMobile = width < 768;

      // 1. IDEAS (Left 30%): Fluid organic, non-linear stochastic drift
      const numIdeaParticles = isMobile ? 16 : 28;
      for (let i = 0; i < numIdeaParticles; i++) {
        const x = Math.random() * (width * 0.32);
        const y = Math.random() * height;
        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          radius: Math.random() * 2 + 1.2,
          color: "rgba(243, 240, 233, 0.7)",
          stage: "idea",
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }

      // 2. INTELLIGENCE (Middle 30%): Semantic vector clustering along geometric curves
      const numIntelParticles = isMobile ? 20 : 36;
      for (let i = 0; i < numIntelParticles; i++) {
        const x = width * 0.33 + Math.random() * (width * 0.33);
        const y = height * 0.15 + Math.random() * (height * 0.7);
        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 2.2 + 1.5,
          color: "rgba(198, 181, 143, 0.85)", // Champagne
          stage: "intelligence",
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }

      // 3. SYSTEMS (Right 35%): Deterministic, orthogonal crystalline grid lattice
      const cols = isMobile ? 4 : 6;
      const rows = isMobile ? 4 : 5;
      const startX = width * 0.68;
      const stepX = (width * 0.28) / (cols - 1);
      const stepY = (height * 0.7) / (rows - 1);
      const startY = height * 0.15;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const gx = startX + c * stepX;
          const gy = startY + r * stepY;
          particles.push({
            x: gx,
            y: gy,
            originX: gx,
            originY: gy,
            vx: 0,
            vy: 0,
            radius: 2,
            color: "rgba(166, 155, 135, 0.9)", // Taupe
            stage: "system",
            pulsePhase: (c + r) * 0.3,
          });
        }
      }
    };

    initParticles();
    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    let time = 0;
    const animate = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle background guide lines connecting the 3 stages
      ctx.strokeStyle = "rgba(243, 240, 233, 0.04)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width * 0.33, 0);
      ctx.lineTo(width * 0.33, height);
      ctx.moveTo(width * 0.67, 0);
      ctx.lineTo(width * 0.67, height);
      ctx.stroke();

      // Render stage labels faintly at the top
      ctx.font = "9px 'IBM Plex Mono', monospace";
      ctx.fillStyle = "rgba(136, 132, 124, 0.45)";
      ctx.fillText("01 / STOCHASTIC IDEAS", width * 0.05, 24);
      ctx.fillText("02 / VECTOR INTELLIGENCE", width * 0.38, 24);
      ctx.fillText("03 / DETERMINISTIC SYSTEMS", width * 0.72, 24);

      // Update and draw particles
      particles.forEach((p, idx) => {
        p.pulsePhase += 0.03;

        // Stage-specific physics
        if (p.stage === "idea") {
          p.x += p.vx + Math.sin(time + p.pulsePhase) * 0.35;
          p.y += p.vy + Math.cos(time + p.pulsePhase) * 0.35;

          // Gentle bounding within left sector
          if (p.x < 10) { p.x = 10; p.vx *= -1; }
          if (p.x > width * 0.34) { p.x = width * 0.34; p.vx *= -1; }
          if (p.y < 20) { p.y = 20; p.vy *= -1; }
          if (p.y > height - 20) { p.y = height - 20; p.vy *= -1; }
        } else if (p.stage === "intelligence") {
          // Clustering towards central attractor node
          const attractorX = width * 0.5 + Math.sin(time * 0.5) * 30;
          const attractorY = height * 0.5 + Math.cos(time * 0.4) * 20;
          const dx = attractorX - p.x;
          const dy = attractorY - p.y;
          p.x += dx * 0.008 + (Math.random() - 0.5) * 0.4;
          p.y += dy * 0.008 + (Math.random() - 0.5) * 0.4;
        } else if (p.stage === "system") {
          // Orthogonal spring return to rigid origin
          const dx = p.originX - p.x;
          const dy = p.originY - p.y;
          p.x += dx * 0.08;
          p.y += dy * 0.08;
        }

        // Mouse deflection interaction
        if (mouse.isHovered) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (dist < 120 && dist > 0) {
            const force = (120 - dist) / 120;
            p.x += (mdx / dist) * force * 14;
            p.y += (mdy / dist) * force * 14;
          }
        }

        // Render Particle Node
        ctx.beginPath();
        const currentRadius = p.radius + Math.sin(p.pulsePhase) * 0.6;
        ctx.arc(p.x, p.y, Math.max(0.8, currentRadius), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Connect particles across boundaries
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

          // Connect ideas to each other
          if (p.stage === "idea" && p2.stage === "idea" && dist < 65) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(243, 240, 233, ${(1 - dist / 65) * 0.15})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }

          // Connect intelligence vectors with champagne threads
          if (p.stage === "intelligence" && p2.stage === "intelligence" && dist < 85) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(198, 181, 143, ${(1 - dist / 85) * 0.28})`;
            ctx.lineWidth = 0.9;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }

          // Connect orthogonal system lattice
          if (p.stage === "system" && p2.stage === "system") {
            const isHorizontalNeighbor = Math.abs(p.y - p2.y) < 5 && dist < (width * 0.3) / 3;
            const isVerticalNeighbor = Math.abs(p.x - p2.x) < 5 && dist < (height * 0.7) / 2.5;

            if (isHorizontalNeighbor || isVerticalNeighbor) {
              ctx.beginPath();
              ctx.strokeStyle = "rgba(166, 155, 135, 0.22)";
              ctx.lineWidth = 1;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }

          // Cross-boundary bridge: Connect Intelligence to System boundary
          if (p.stage === "intelligence" && p2.stage === "system" && dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(198, 181, 143, ${(1 - dist / 110) * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.setLineDash([2, 4]);
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      });

      // Update telemetry reading intermittently
      if (Math.random() < 0.05) {
        setEntropyMetric((0.138 + Math.sin(time) * 0.015).toFixed(3));
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] bg-[#171717]/80 rounded-none border border-border/70 overflow-hidden group select-none">
      {/* Background radial atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(198,181,143,0.04),transparent_70%)] pointer-events-none" />

      {/* Primary Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-crosshair" />

      {/* Live Telemetry Bar */}
      <div className="absolute bottom-0 inset-x-0 px-4 py-2.5 bg-[#171717]/95 border-t border-border/80 flex items-center justify-between text-[10px] font-mono text-text-muted z-10">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-champagne animate-pulse" />
          <span className="tracking-widest uppercase text-text-secondary">
            STATE CONVERGENCE: <span className="text-text-primary">DETERMINISTIC</span>
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>ENTROPY: <span className="text-text-primary">{entropyMetric}</span></span>
          <span>LATENCY: <span className="text-text-primary">&lt; 12ms</span></span>
          <span className="text-accent-champagne">STOCHASTIC → DETERMINISTIC</span>
        </div>
      </div>
    </div>
  );
}


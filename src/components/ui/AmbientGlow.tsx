"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function AmbientGlow() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const springConfig = { damping: 30, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {/* Top ambient luxury light bloom */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-b from-accent-champagne/[0.07] via-accent-champagne/[0.02] to-transparent blur-3xl opacity-75" />

      {/* Gentle interactive cursor glow */}
      <motion.div
        className="hidden md:block absolute w-[450px] h-[450px] rounded-full bg-accent-champagne/[0.04] blur-[100px] -translate-x-1/2 -translate-y-1/2"
        style={{
          left: smoothX,
          top: smoothY,
        }}
      />
    </div>
  );
}


"use client";

import React from "react";
import { IdeasToIntelligenceCanvas } from "@/components/visuals/IdeasToIntelligenceCanvas";

export function Hero() {
  return (
    <section className="min-h-screen bg-[#F3F0E9] pt-20 relative overflow-hidden flex flex-col">
      {/* Subtle grid lines — very faint */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,15,15,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,15,15,0.04)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 flex-1 flex flex-col justify-between w-full">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4 pt-6 sm:pt-8">
          <div>
            <span className="font-mono text-xs text-[#5C5346] uppercase tracking-widest block">
              AI/ML ENGINEER · FULL STACK AI ENGINEER · SOFTWARE ENGINEER
            </span>
          </div>
          <div className="text-left sm:text-right font-mono text-xs text-[#5C5346] leading-relaxed">
            <div className="flex items-center gap-2 sm:justify-end">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 animate-pulse" />
              <span className="text-[#0F0F0F] font-semibold">OPEN FOR ROLES</span>
            </div>
            <div>BENGALURU, INDIA</div>
            <div>AI/ML · SOFTWARE · FULL STACK</div>
          </div>
        </div>

        {/* Main asymmetric hero composition */}
        <div className="my-auto py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: abstract visual element with interactive canvas */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="aspect-[4/5] max-h-[460px] w-full bg-[#171717] relative overflow-hidden shadow-xl">
              <IdeasToIntelligenceCanvas />
            </div>
            <div className="mt-4 font-mono text-xs text-[#5C5346] leading-relaxed">
              <span className="text-[#0F0F0F] font-bold">→</span> BENGALURU, KARNATAKA<br />
              ENGINEERING INTELLIGENT SYSTEMS &amp; FULL STACK APPS<br />
              RAG · AGENTIC AI · NEXT.JS · FASTAPI
            </div>
          </div>

          {/* Right: Massive typography */}
          <div className="lg:col-span-7 relative lg:pl-8 order-1 lg:order-2">
            <div className="lg:text-right">
              <div className="font-mono text-xs text-[#5C5346] mb-2 sm:mb-4">01/</div>
              <h1 className="font-heading font-black text-[#0F0F0F] leading-[0.88] tracking-tightest">
                <span className="block text-[clamp(4.2rem,11vw,135px)]">DHARSHAN</span>
                <span className="block text-[clamp(4.2rem,11vw,135px)] text-[#8A6E45]">G.</span>
              </h1>
              <div className="mt-4 sm:mt-6 font-mono text-xs text-[#5C5346] lg:text-right">
                AI/ML &amp; FULL STACK ENGINEER
              </div>
              <div className="mt-4 flex lg:justify-end">
                <a
                  href="#works"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#0F0F0F] border border-[#0F0F0F] px-5 py-2.5 hover:bg-[#0F0F0F] hover:text-[#F3F0E9] transition-colors"
                >
                  SELECTED WORK ↓
                </a>
              </div>
            </div>

            <p className="mt-8 font-sans text-sm sm:text-base text-[#2C2825] max-w-md lg:ml-auto leading-relaxed">
              Building practical intelligent systems and robust web applications — from retrieval-augmented generation and agentic state machines to modern full-stack architectures.
            </p>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-[rgba(15,15,15,0.12)] py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-[#5C5346]">
          <span>DHARSHAN G — PORTFOLIO</span>
          <div className="flex flex-wrap gap-4 text-[#2C2825]">
            <span>AI/ML ENGINEER</span>
            <span className="text-[#8A7E6E]">/</span>
            <span>SOFTWARE ENGINEER</span>
            <span className="text-[#8A7E6E]">/</span>
            <span>FULL STACK AI ENGINEER</span>
            <span className="text-[#8A7E6E]">/</span>
            <span>FULL STACK DEVELOPER</span>
          </div>
        </div>
      </div>
    </section>
  );
}

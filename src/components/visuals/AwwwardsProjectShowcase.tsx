"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData, Project } from "@/data/projects";
import { ArrowUpRight, ArrowRight, Github, Terminal, Eye, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { RAGPipelineVisual } from "./RAGPipelineVisual";
import { IDPPipelineVisual } from "./IDPPipelineVisual";
import { PramaanAgenticVisual } from "./PramaanAgenticVisual";

interface ShowcaseItem extends Project {
  displayTitle: string;
  categoryTag: string;
  keyMetric: string;
  metricLabel: string;
  highlights: string[];
}

const showcaseProjects: ShowcaseItem[] = [
  {
    ...projectsData[0],
    displayTitle: "End-to-End RAG Document Intelligence",
    categoryTag: "HYBRID RETRIEVAL & CROSS-ENCODER",
    keyMetric: "94.2%",
    metricLabel: "Recall@5 Across Edge Queries",
    highlights: [
      "Dense vector search (Qdrant) fused with BM25 keyword matching via Reciprocal Rank Fusion (k=60)",
      "BGE cross-encoder re-ranking in ONNX runtime, pruning 70% of context window noise",
      "Structure-preserving hierarchical chunking with citation-grounded reference anchors",
    ],
  },
  {
    ...projectsData[1],
    displayTitle: "Intelligent Document Processing Platform",
    categoryTag: "COMPUTER VISION & STRUCTURED OCR",
    keyMetric: "100%",
    metricLabel: "Table Hierarchy & BBox Fidelity",
    highlights: [
      "Decoupled OCR pipeline: digital PDF layer extracted directly, bypassing rasterization latency",
      "OpenCV preprocessing: Otsu adaptive binarization, Hough skew-correction, and contour filtering",
      "Pydantic v2 strict schema enforcement with automated two-pass self-correction loops",
    ],
  },
  {
    ...projectsData[2],
    displayTitle: "PRAMAAN — Agentic AI Legal System",
    categoryTag: "STATEFUL MULTI-AGENT STATE GRAPH",
    keyMetric: "0.0%",
    metricLabel: "Hallucinated Citation Rate",
    highlights: [
      "Cyclic directed graph built on LangGraph with 4 specialized cooperating agent nodes",
      "Adversarial fact-checker cross-referencing cited precedents against canonical court registries",
      "Deterministic state transitions with schema-validated state transfer and human-in-the-loop checkpoints",
    ],
  },
];

export function AwwwardsProjectShowcase() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [showLiveVisual, setShowLiveVisual] = useState(false);
  const activeProject = showcaseProjects[activeProjectIndex];

  return (
    <div id="project-index" className="space-y-8 select-none">
      {/* Editorial Index of Selected Works (Stefan Vitasović Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Project Index (List of Works) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-border/80 font-mono text-xs text-text-muted">
            <span className="text-accent-champagne">[ 02 / SELECTED INDEX ]</span>
            <span>03 PRODUCTION ARCHITECTURES</span>
          </div>

          <div className="space-y-2">
            {showcaseProjects.map((project, idx) => {
              const isSelected = idx === activeProjectIndex;
              const romanIdx = `0${idx + 1}`;

              return (
                <div
                  key={project.slug}
                  onClick={() => {
                    setActiveProjectIndex(idx);
                  }}
                  onMouseEnter={() => {
                    setActiveProjectIndex(idx);
                  }}
                  className={cn(
                    "p-5 transition-all duration-200 cursor-pointer border",
                    isSelected
                      ? "bg-[#282724] border-accent-champagne/40 shadow-sm"
                      : "bg-[#171717] border-border/60 hover:border-border hover:bg-[#20201E]/40"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className={isSelected ? "text-accent-champagne font-bold" : "text-text-muted"}>
                          {romanIdx}
                        </span>
                        <span className="text-border">/</span>
                        <span className="text-text-muted tracking-widest uppercase">
                          {project.categoryTag}
                        </span>
                      </div>

                      <h4
                        className={cn(
                          "font-heading text-lg sm:text-xl font-bold tracking-tight transition-colors",
                          isSelected ? "text-text-primary" : "text-text-secondary"
                        )}
                      >
                        {project.displayTitle}
                      </h4>
                    </div>

                    <div className="shrink-0 mt-1">
                      <span
                        className={cn(
                          "w-6 h-6 flex items-center justify-center font-mono text-xs transition-colors",
                          isSelected
                            ? "text-accent-champagne font-bold"
                            : "text-text-muted"
                        )}
                      >
                        →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Filter Tag Summary */}
          <div className="pt-4 border-t border-border/60 font-mono text-xs text-text-muted flex flex-wrap gap-2">
            <span className="px-2.5 py-1 bg-[#20201E] border border-border/60 text-text-secondary">
              QDRANT HYBRID
            </span>
            <span className="px-2.5 py-1 bg-[#20201E] border border-border/60 text-text-secondary">
              OPENCV OCR
            </span>
            <span className="px-2.5 py-1 bg-[#20201E] border border-border/60 text-text-secondary">
              LANGGRAPH CYCLIC
            </span>
          </div>
        </div>

        {/* Right Column: High-Impact Spotlight Stage */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#20201E]/90 border border-border/80 p-6 sm:p-8 space-y-6 relative shadow-card"
            >
              {/* Top Bar: Title & Primary Metric */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/80 pb-5">
                <div className="space-y-1">
                  <span className="font-mono text-xs uppercase text-accent-champagne tracking-widest block">
                    {activeProject.categoryTag}
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-text-primary tracking-tight">
                    {activeProject.displayTitle}
                  </h3>
                </div>

                <div className="px-4 py-3 bg-[#282724] border border-border text-right shrink-0">
                  <span className="font-heading font-black text-2xl sm:text-3xl text-accent-champagne block">
                    {activeProject.keyMetric}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-text-muted">
                    {activeProject.metricLabel}
                  </span>
                </div>
              </div>

              {/* Tagline Narrative */}
              <p className="font-sans text-base text-text-secondary leading-relaxed">
                {activeProject.tagline}
              </p>

              {/* Live Interactive Visualizer Toggle */}
              <div className="border border-border/70 bg-[#171717]/80 p-3 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
                  <Terminal className="w-3.5 h-3.5 text-accent-champagne" />
                  <span>ARCHITECTURE TELEMETRY &amp; PIPELINE FLOW</span>
                </div>
                <button
                  onClick={() => setShowLiveVisual(!showLiveVisual)}
                  className="font-mono text-xs px-3 py-1 bg-[#282724] border border-border/80 text-text-primary hover:border-accent-champagne transition-colors flex items-center gap-1.5"
                >
                  {showLiveVisual ? (
                    <>
                      <Code2 className="w-3.5 h-3.5 text-accent-champagne" />
                      <span>HIDE PIPELINE</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5 text-accent-champagne" />
                      <span>INSPECT LIVE PIPELINE</span>
                    </>
                  )}
                </button>
              </div>

              {/* On-Demand Interactive Pipeline Visualizer */}
              {showLiveVisual ? (
                <div className="pt-2">
                  {activeProjectIndex === 0 && <RAGPipelineVisual />}
                  {activeProjectIndex === 1 && <IDPPipelineVisual />}
                  {activeProjectIndex === 2 && <PramaanAgenticVisual />}
                </div>
              ) : (
                /* Execution Highlights */
                <div className="space-y-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-text-muted block">
                    // KEY ENGINEERING HIGHLIGHTS
                  </span>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((h, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 font-sans text-sm text-text-secondary leading-relaxed"
                      >
                        <span className="text-accent-champagne mt-0.5 font-mono text-xs">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack Pills & Full Case Study CTA */}
              <div className="pt-5 border-t border-border/80 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5 items-center">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 bg-[#282724] border border-border/70 text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View source code on GitHub"
                      className="p-2.5 border border-border/80 bg-[#171717] text-text-muted hover:text-text-primary hover:border-accent-champagne/60 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}

                  <Link
                    href={`/projects/${activeProject.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold px-5 py-2.5 bg-text-primary text-bg-primary hover:bg-accent-champagne transition-colors shadow-subtle"
                  >
                    <span>DEEP CASE STUDY</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

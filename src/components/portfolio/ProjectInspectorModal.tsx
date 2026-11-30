"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { RAGPipelineVisual } from "@/components/visuals/RAGPipelineVisual";
import { IDPPipelineVisual } from "@/components/visuals/IDPPipelineVisual";
import { PramaanAgenticVisual } from "@/components/visuals/PramaanAgenticVisual";
import { X, Github, ArrowUpRight, Layers, Cpu } from "lucide-react";

interface ProjectInspectorModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectInspectorModal({ project, onClose }: ProjectInspectorModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#040710]/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[88vh] overflow-y-auto glass-monolith rounded-lg p-6 sm:p-10 text-[#F5F0E6] space-y-8 relative"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(34,211,238,0.18)] pb-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="px-2.5 py-0.5 rounded bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30 uppercase font-semibold">
                    {project.category}
                  </span>
                  <span className="text-[#94A3B8]">·</span>
                  <span className="text-[#F59E0B]">{project.period || "2024"}</span>
                </div>
                <h2 className="font-heading font-black text-2xl sm:text-4xl text-[#F5F0E6] tracking-tight">
                  {project.title}
                </h2>
                <p className="font-sans text-sm sm:text-base text-[#CBD5E1] max-w-3xl leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <button
                onClick={onClose}
                aria-label="Close inspector"
                className="p-2 rounded-md border border-[rgba(245,240,230,0.18)] text-[#94A3B8] hover:text-[#F5F0E6] hover:border-[#22D3EE] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Action & Stack Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded bg-[#060913]/80 border border-[rgba(34,211,238,0.2)] text-[#CBD5E1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#060913] border border-[#F59E0B]/45 text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#060913] font-mono text-xs font-semibold transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>SOURCE REPO</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#22D3EE] text-[#060913] hover:bg-[#38BDF8] font-mono text-xs font-bold transition-colors"
                >
                  <span>FULL CASE STUDY</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Problem / Implementation / Decisions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded bg-[#060913]/70 border border-[rgba(245,240,230,0.1)] space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B] font-semibold block">
                  // PROBLEM SOLVED
                </span>
                <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {project.summary.problemSolved}
                </p>
              </div>
              <div className="p-4 rounded bg-[#060913]/70 border border-[rgba(34,211,238,0.2)] space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE] font-semibold block">
                  // ARCHITECTURE BUILT
                </span>
                <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {project.summary.myImplementation}
                </p>
              </div>
              <div className="p-4 rounded bg-[#060913]/70 border border-[rgba(16,185,129,0.25)] space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#10B981] font-semibold block">
                  // KEY DECISION
                </span>
                <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {project.summary.engineeringDecisions}
                </p>
              </div>
            </div>

            {/* Interactive Pipeline Visualizer */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#22D3EE]">
                <Cpu className="w-4 h-4" />
                <span>INTERACTIVE ARCHITECTURE PIPELINE</span>
              </div>
              {project.slug === "end-to-end-rag-document-intelligence" && <RAGPipelineVisual />}
              {project.slug === "intelligent-document-processing-platform" && <IDPPipelineVisual />}
              {project.slug === "pramaan-agentic-ai-legal-assistant" && <PramaanAgenticVisual />}
            </div>

            {/* Workflow Summary */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
                <Layers className="w-4 h-4" />
                <span>SYSTEM WORKFLOW STAGES ({project.caseStudy.systemWorkflow.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {project.caseStudy.systemWorkflow.map((step) => (
                  <div
                    key={step.step}
                    className="p-4 rounded bg-[#060913]/65 border border-[rgba(245,240,230,0.08)] space-y-1.5"
                  >
                    <span className="font-mono text-xs font-bold text-[#22D3EE]">{step.step}</span>
                    <h4 className="font-heading font-bold text-sm text-[#F5F0E6]">{step.title}</h4>
                    <p className="font-sans text-xs text-[#94A3B8] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu, Database, Layers, Sparkles, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface PipelineNode {
  id: string;
  name: string;
  tag: string;
  tech: string;
  description: string;
  detail: string;
}

const ragNodes: PipelineNode[] = [
  {
    id: "parse",
    name: "Structural Parser",
    tag: "Stage 01",
    tech: "PyMuPDF • Markdown Trees",
    description: "Preserves headings and markdown tables as atomic units.",
    detail: "Prevents arbitrary token slicing from fragmenting 20-row relational tables across chunk boundaries.",
  },
  {
    id: "hybrid",
    name: "Hybrid Indexing",
    tag: "Stage 02",
    tech: "Dense Vectors + BM25",
    description: "Dual-stream representation in Qdrant.",
    detail: "Dense embeddings capture conceptual similarity while BM25 preserves exact regulatory codes and acronyms.",
  },
  {
    id: "fusion",
    name: "Rank Fusion (RRF)",
    tag: "Stage 03",
    tech: "Reciprocal Rank Fusion",
    description: "Harmonises dense and sparse ranking pools.",
    detail: "Top-30 candidate pool merged into a unified ranked list before cross-attention scoring.",
  },
  {
    id: "rerank",
    name: "Cross-Encoder",
    tag: "Stage 04",
    tech: "BGE-Reranker-Large",
    description: "Full query-document cross-attention scoring.",
    detail: "Eliminates bi-encoder false positives and filters top 5 high-precision chunks for LLM context.",
  },
  {
    id: "grounded",
    name: "Grounded Generation",
    tag: "Stage 05",
    tech: "Citation Attribution",
    description: "Strict inline [Chunk N] attribution constraints.",
    detail: "Deterministic post-check guarantees all assertions map to verified retrieved text segments.",
  },
];

const docNodes: PipelineNode[] = [
  {
    id: "intake",
    name: "Async Ingestion",
    tag: "Step 01",
    tech: "FastAPI • Redis Queue",
    description: "Non-blocking dispatch with task IDs.",
    detail: "Returns HTTP 202 immediately to prevent HTTP timeouts on large 50+ page document batches.",
  },
  {
    id: "cv",
    name: "CV Preprocessing",
    tag: "Step 02",
    tech: "OpenCV Deskew • Binarization",
    description: "Adaptive thresholding and perspective correction.",
    detail: "Hough transforms correct skewed mobile scans and low-contrast raster artifacts before OCR.",
  },
  {
    id: "hybrid-ocr",
    name: "Hybrid Extraction",
    tag: "Step 03",
    tech: "Digital Layer + Tesseract OCR",
    description: "Routes clean PDFs to bypass OCR overhead.",
    detail: "Extracts digital text layers directly; routes only scanned rasters to OCR with bounding-boxes.",
  },
  {
    id: "pydantic",
    name: "Schema Extraction",
    tag: "Step 04",
    tech: "Pydantic v2 JSON Schema",
    description: "Strict target model data validation.",
    detail: "Guarantees zero mistyped currency fields, malformed dates, or omitted enterprise attributes.",
  },
  {
    id: "correction",
    name: "Self-Correction Loop",
    tag: "Step 05",
    tech: "ValidationError Feedback",
    description: "Two-pass automated error resolution.",
    detail: "Targeted ValidationError tracebacks are injected back to the model for zero-touch schema resolution.",
  },
];

const agentNodes: PipelineNode[] = [
  {
    id: "decompose",
    name: "Query Decomposer",
    tag: "Node 01",
    tech: "Master Orchestrator",
    description: "Generates structured research manifests.",
    detail: "Deconstructs complex multi-domain legal inquiries into jurisdictional sub-tasks with strict boundaries.",
  },
  {
    id: "statutory",
    name: "Statutory Retrieval",
    tag: "Node 02",
    tech: "PostgreSQL + pgvector",
    description: "Filtered semantic search on legal codes.",
    detail: "Captures statute hierarchy, legislative amendment histories, and court hierarchy filters.",
  },
  {
    id: "analyzer",
    name: "Precedent Analyser",
    tag: "Node 03",
    tech: "Ratio Decidendi Extractor",
    description: "Distinguishes binding vs persuasive authority.",
    detail: "Isolates core judicial principles (ratio decidendi) relevant to the given factual matrix.",
  },
  {
    id: "critic",
    name: "Adversarial Verifier",
    tag: "Node 04",
    tech: "Zero-Trust Docket Registry",
    description: "Cross-checks case citations against real dockets.",
    detail: "Strips and flags any hallucinated or fictitious case references before memorandum synthesis.",
  },
  {
    id: "synthesis",
    name: "Memorandum Builder",
    tag: "Node 05",
    tech: "Human Approval Checkpoint",
    description: "Compiles verified legal memoranda.",
    detail: "Enforces human inspection gates prior to final document export and client delivery.",
  },
];

export function InteractiveArchitectureCanvas() {
  const [pipeline, setPipeline] = useState<"rag" | "doc" | "agent">("rag");
  const [activeStep, setActiveStep] = useState<number>(0);

  const pipelines = {
    rag: {
      name: "Hybrid Retrieval & Cross-Encoder Pipeline",
      subtitle: "End-to-End RAG Document Intelligence",
      nodes: ragNodes,
    },
    doc: {
      name: "Asynchronous Document Intelligence & Schema Engine",
      subtitle: "Intelligent Document Processing Platform",
      nodes: docNodes,
    },
    agent: {
      name: "LangGraph Multi-Agent Cyclical State Machine",
      subtitle: "PRAMAAN — Legal Research Assistant",
      nodes: agentNodes,
    },
  };

  const current = pipelines[pipeline];
  const currentNode = current.nodes[activeStep];

  return (
    <div className="relative rounded-sm border border-border/80 bg-bg-secondary/60 backdrop-blur-md p-6 sm:p-10 space-y-8 overflow-hidden shadow-card">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 bg-accent-champagne/[0.05] rounded-full blur-3xl" />

      {/* Header with Switcher Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-border/80 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-accent-champagne animate-pulse" />
            <span className="font-tech text-xs uppercase tracking-label text-accent-champagne font-semibold">
              Live Architecture Walkthrough
            </span>
          </div>
          <h3 className="font-heading font-bold text-xl sm:text-2xl text-text-primary tracking-tight">
            {current.name}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-text-secondary mt-1">
            {current.subtitle}
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center p-1 rounded-sm bg-bg-elevated/80 border border-border/80 self-start lg:self-center">
          <button
            onClick={() => {
              setPipeline("rag");
              setActiveStep(0);
            }}
            className={cn(
              "px-3.5 py-1.5 rounded-sm font-heading text-xs font-semibold transition-all duration-200",
              pipeline === "rag"
                ? "bg-text-primary text-bg-primary shadow-subtle"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            Hybrid RAG
          </button>
          <button
            onClick={() => {
              setPipeline("doc");
              setActiveStep(0);
            }}
            className={cn(
              "px-3.5 py-1.5 rounded-sm font-heading text-xs font-semibold transition-all duration-200",
              pipeline === "doc"
                ? "bg-text-primary text-bg-primary shadow-subtle"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            Doc Intelligence
          </button>
          <button
            onClick={() => {
              setPipeline("agent");
              setActiveStep(0);
            }}
            className={cn(
              "px-3.5 py-1.5 rounded-sm font-heading text-xs font-semibold transition-all duration-200",
              pipeline === "agent"
                ? "bg-text-primary text-bg-primary shadow-subtle"
                : "text-text-muted hover:text-text-primary"
            )}
          >
            Agentic State Graph
          </button>
        </div>
      </div>

      {/* Visual Pipeline Flow (Horizontal Nodes with Animated Signal Connectors) */}
      <div className="overflow-x-auto pb-4 -mx-2 px-2 scrollbar-none">
        <div className="flex items-stretch min-w-[760px] gap-3">
          {current.nodes.map((node, idx) => {
            const isSelected = activeStep === idx;
            return (
              <React.Fragment key={node.id}>
                <motion.button
                  whileHover={{ y: -3 }}
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "flex-1 text-left p-4 rounded-sm border transition-all duration-200 relative group overflow-hidden",
                    isSelected
                      ? "bg-bg-elevated border-accent-champagne/80 shadow-card"
                      : "bg-bg-primary/40 border-border hover:border-border-hover hover:bg-bg-elevated/40"
                  )}
                >
                  {/* Active top accent bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="active-stage-indicator"
                      className="absolute top-0 left-0 right-0 h-0.5 bg-accent-champagne"
                    />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <span className="font-tech text-xs text-accent-champagne font-bold">
                      {node.tag}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-champagne/40 group-hover:bg-accent-champagne transition-colors" />
                  </div>

                  <h4 className="font-heading font-bold text-sm text-text-primary mb-1 leading-snug">
                    {node.name}
                  </h4>

                  <span className="font-tech text-[10px] text-text-muted block line-clamp-1">
                    {node.tech}
                  </span>
                </motion.button>

                {idx < current.nodes.length - 1 && (
                  <div className="flex items-center justify-center text-border shrink-0 px-1 relative">
                    <ArrowRight className="w-4 h-4 text-text-muted/40" />
                    {/* Animated pulse dot */}
                    <motion.div
                      animate={{
                        x: [-6, 6],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.6,
                        delay: idx * 0.3,
                        ease: "easeInOut",
                      }}
                      className="absolute w-1 h-1 rounded-full bg-accent-champagne"
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Inspection Card for Selected Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentNode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="p-6 rounded-sm bg-bg-elevated/80 border border-border flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="font-tech text-xs uppercase tracking-label text-accent-champagne font-semibold">
                {currentNode.tag} Deep-Dive
              </span>
              <span className="text-border">•</span>
              <span className="font-heading font-semibold text-sm text-text-primary">
                {currentNode.name}
              </span>
            </div>

            <p className="font-sans text-sm text-text-secondary leading-relaxed font-normal">
              {currentNode.detail}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-4 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
            <div className="space-y-0.5 text-right font-tech">
              <span className="block text-[10px] uppercase tracking-label text-text-muted">
                Applied Tooling
              </span>
              <span className="text-xs text-text-primary font-medium">
                {currentNode.tech}
              </span>
            </div>
            <div className="w-10 h-10 rounded-sm bg-bg-primary border border-border flex items-center justify-center text-accent-champagne">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}


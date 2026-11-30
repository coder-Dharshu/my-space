"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Layers, Search, Filter, Sparkles, FileText, CheckCircle2, ChevronRight, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface RAGStage {
  id: string;
  step: string;
  name: string;
  type: string;
  metric: string;
  detail: string;
  mechanism: string;
}

const ragStages: RAGStage[] = [
  {
    id: "ingestion",
    step: "01",
    name: "Document Ingestion",
    type: "Structural Parser",
    metric: "100% Boundary Safety",
    detail: "Preserves table cells, bounding coordinates, and document hierarchy rather than splitting raw tokens blindly.",
    mechanism: "PyMuPDF spatial extraction + outline tree serialization.",
  },
  {
    id: "indexing",
    step: "02",
    name: "Dual-Index Generation",
    type: "Dense + Sparse Vectors",
    metric: "384-d + Lexical Inverted",
    detail: "Generates semantic embeddings in Qdrant while simultaneously creating BM25 term frequency indexes.",
    mechanism: "BGE-small-en-v1.5 dense vectors + BM25Okapi sparse posting lists.",
  },
  {
    id: "hybrid",
    step: "03",
    name: "Hybrid Retrieval & RRF",
    type: "Reciprocal Rank Fusion",
    metric: "94.2% Recall@5",
    detail: "Blends dense semantic similarity with sparse exact-match keywords using RRF (k=60), eliminating retrieval blind spots.",
    mechanism: "RRF(d) = sum(1 / (60 + rank_i)) across both index query streams.",
  },
  {
    id: "reranking",
    step: "04",
    name: "Cross-Encoder Re-Ranking",
    type: "ONNX Runtime",
    metric: "70% Context Pruned",
    detail: "Evaluates full token-to-token cross-attention between query and candidate chunks, discarding noise before generation.",
    mechanism: "BGE-reranker-large local inference in 14.8ms average latency.",
  },
  {
    id: "generation",
    step: "05",
    name: "Grounded Generation",
    type: "Deterministic Contract",
    metric: "100% Sourced Citations",
    detail: "Synthesizes final answer constrained strictly to verified re-ranked chunks with mandatory exact-page footnotes.",
    mechanism: "Temperature 0.1 inference with citation anchor verification gates.",
  },
];

export function RAGPipelineVisual() {
  const [activeStageId, setActiveStageId] = useState<string>("hybrid");
  const activeStage = ragStages.find((s) => s.id === activeStageId) || ragStages[2];

  return (
    <SpotlightCard className="p-6 sm:p-8 space-y-6 border border-border/80 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
        <div className="flex items-center gap-2.5">
          <Layers className="w-4 h-4 text-accent-champagne" />
          <h4 className="font-heading font-bold text-base text-text-primary">
            Hybrid RAG Pipeline Execution Flow
          </h4>
        </div>
        <span className="font-tech text-xs text-text-muted">
          Click any stage to inspect transformation mechanics
        </span>
      </div>

      {/* Interactive Horizontal Flow Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {ragStages.map((stage, idx) => {
          const isActive = stage.id === activeStageId;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageId(stage.id)}
              className={cn(
                "p-3 rounded-sm border text-left transition-all duration-150 cursor-pointer flex flex-col justify-between",
                isActive
                  ? "bg-bg-elevated border-accent-champagne/80 shadow-subtle"
                  : "bg-bg-secondary/40 border-border/70 hover:border-border-hover hover:bg-bg-secondary/80"
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn("font-tech text-[10px] font-bold", isActive ? "text-accent-champagne" : "text-text-muted")}>
                  {stage.step}
                </span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent-champagne" />}
              </div>
              <span className={cn("font-heading font-semibold text-xs mt-2 leading-tight", isActive ? "text-text-primary" : "text-text-secondary")}>
                {stage.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="p-5 rounded-sm bg-bg-elevated/70 border border-border/80 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
            <div>
              <span className="font-tech text-[10px] uppercase tracking-label text-accent-champagne font-bold">
                Stage {activeStage.step} • {activeStage.type}
              </span>
              <h5 className="font-heading font-bold text-lg text-text-primary">
                {activeStage.name}
              </h5>
            </div>
            <span className="font-tech text-xs text-accent-champagne bg-accent-champagne/10 border border-accent-champagne/20 px-2.5 py-1 rounded-sm">
              {activeStage.metric}
            </span>
          </div>

          <p className="font-sans text-sm text-text-secondary leading-relaxed">
            {activeStage.detail}
          </p>

          <div className="pt-1 font-tech text-xs text-text-muted flex items-center gap-2">
            <span className="text-accent-champagne font-semibold">Engine Mechanics:</span>
            <span>{activeStage.mechanism}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </SpotlightCard>
  );
}


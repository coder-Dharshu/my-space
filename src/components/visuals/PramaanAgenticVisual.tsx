"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ShieldCheck, GitBranch, Scale, CheckCircle2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface PramaanStage {
  id: string;
  step: string;
  name: string;
  type: string;
  metric: string;
  detail: string;
  mechanism: string;
}

const pramaanStages: PramaanStage[] = [
  {
    id: "triage",
    step: "01",
    name: "Scenario Intake & Triage",
    type: "Master Orchestrator",
    metric: "Multi-Jurisdiction Tagging",
    detail: "Parses complex dispute factual matrices into discrete legal domains (contract, constitutional, statutory remedies).",
    mechanism: "Structured Pydantic issue classification node.",
  },
  {
    id: "research",
    step: "02",
    name: "Query Decomposition",
    type: "Sub-Query Planner",
    metric: "3 Parallel Retrieval Streams",
    detail: "Decomposes the primary legal proposition into sub-hypotheses and queries a pgvector corpus containing thousands of canonical rulings.",
    mechanism: "Parallelized async vector searches with metadata filtering.",
  },
  {
    id: "drafting",
    step: "03",
    name: "Ratio Decidendi Drafting",
    type: "Precedent Analyser",
    metric: "Strict Context Grounding",
    detail: "Extracts binding judicial reasoning (ratio decidendi) from precedent opinions, drafting preliminary legal synthesis with clause anchors.",
    mechanism: "Passage-level quotation extraction and ratio summarization.",
  },
  {
    id: "validation",
    step: "04",
    name: "Adversarial Fact-Checking",
    type: "Citation Critic Node",
    metric: "Zero Hallucination Tolerance",
    detail: "Extracts every case citation and cross-references it against a canonical docket registry. Unverified citations are rejected immediately.",
    mechanism: "Cyclic edge evaluation: loops back to research if citation fails.",
  },
  {
    id: "verification",
    step: "05",
    name: "Deterministic Verification",
    type: "Terminal Contract Gate",
    metric: "100% Validated Output",
    detail: "Surfaces the final memorandum only once all claims, jurisdictional boundaries, and precedent citations pass the verification gate.",
    mechanism: "Formal state closure contract with immutable citation audit trail.",
  },
];

export function PramaanAgenticVisual() {
  const [activeStageId, setActiveStageId] = useState<string>("validation");
  const activeStage = pramaanStages.find((s) => s.id === activeStageId) || pramaanStages[3];

  return (
    <SpotlightCard className="p-6 sm:p-8 space-y-6 border border-border/80 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-accent-champagne" />
          <h4 className="font-heading font-bold text-base text-text-primary">
            PRAMAAN Cyclical Agentic State Machine
          </h4>
        </div>
        <span className="font-tech text-xs text-text-muted">
          Click any stage to inspect state machine mechanics
        </span>
      </div>

      {/* Interactive Horizontal Flow Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {pramaanStages.map((stage) => {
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


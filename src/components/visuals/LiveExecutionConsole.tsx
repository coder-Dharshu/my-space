"use client";

import React, { useState, useEffect } from "react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Terminal, Play, RotateCcw, Check, Sparkles, ShieldCheck, Cpu, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Scenario {
  id: string;
  name: string;
  system: string;
  inputQuery: string;
  steps: {
    time: string;
    stage: string;
    message: string;
    status: "ok" | "process" | "verified";
  }[];
  finalOutput: Record<string, any>;
  metrics: {
    latency: string;
    tokens: string;
    hallucinationRate: string;
    schemaStatus: string;
  };
}

const scenarios: Scenario[] = [
  {
    id: "legal",
    name: "Legal Precedent & Citation Audit",
    system: "PRAMAAN LangGraph Agentic Assistant",
    inputQuery: "Analyze non-compete enforceability under Karnataka High Court precedents (2021-2024).",
    steps: [
      { time: "0.0ms", stage: "DECOMPOSER", message: "Decomposed query into 3 statutory search vectors + jurisdiction filter.", status: "ok" },
      { time: "11.4ms", stage: "RETRIEVER", message: "Retrieved 18 candidate precedents from pgvector corpus with cosine > 0.82.", status: "ok" },
      { time: "18.2ms", stage: "CROSS-ENCODER", message: "BGE cross-encoder pruned 12 low-relevance dockets; retained top-6 canonical citations.", status: "ok" },
      { time: "32.1ms", stage: "CRITIC-AUDIT", message: "Adversarial fact-checker verified docket IDs against live registry. 100% verified.", status: "verified" },
      { time: "44.6ms", stage: "SYNTHESIS", message: "Generated structured legal synthesis with mandatory grounded citation footnotes.", status: "verified" },
    ],
    finalOutput: {
      status: "VERIFIED_GROUNDED",
      jurisdiction: "Karnataka, India",
      governing_statute: "Indian Contract Act, 1872 § 27",
      leading_citations: [
        { docket: "ILR 2022 KAR 1412", verified: true, ratio: "Post-termination restrictions void under § 27" },
        { docket: "2023 SCC OnLine Kar 89", verified: true, ratio: "Reasonable geography constraints during active employment" }
      ],
      hallucination_audit: { claims_evaluated: 14, ungrounded_claims: 0, citation_fidelity: "1.000" }
    },
    metrics: {
      latency: "44.6ms",
      tokens: "840 tokens",
      hallucinationRate: "0.0%",
      schemaStatus: "Strict Pydantic v2 Pass",
    },
  },
  {
    id: "rag",
    name: "Hybrid Dense + Lexical RAG",
    system: "End-to-End Document Intelligence",
    inputQuery: "Extract indemnification liabilities and cure periods from Section 14.3 of Master Agreement.",
    steps: [
      { time: "0.0ms", stage: "TOKENIZER", message: "Parsed query tokens; identified exact clause identifier '14.3'.", status: "ok" },
      { time: "8.5ms", stage: "BM25 SPARSE", message: "BM25 keyword search retrieved exact clause hits with BM25 score 14.2.", status: "ok" },
      { time: "14.2ms", stage: "DENSE QDRANT", message: "Qdrant HNSW vector search retrieved contextual indemnification definitions.", status: "ok" },
      { time: "21.0ms", stage: "RRF FUSION", message: "Reciprocal Rank Fusion (k=60) fused candidates; exact clause ranked #1.", status: "ok" },
      { time: "29.4ms", stage: "CITATION-GUARD", message: "Verified all generated liability limits match page 42 source coordinates.", status: "verified" },
    ],
    finalOutput: {
      clause: "14.3 Indemnification & Cure",
      cure_period_days: 30,
      liability_cap: "$2,500,000 USD",
      page_coordinates: { page: 42, bbox: [120, 450, 520, 580] },
      retrieval_method: "Dense + BM25 Reciprocal Rank Fusion",
      confidence: 0.984
    },
    metrics: {
      latency: "29.4ms",
      tokens: "512 tokens",
      hallucinationRate: "0.0%",
      schemaStatus: "Pydantic Schema Verified",
    },
  },
  {
    id: "idp",
    name: "Scanned Document Ingestion & OCR",
    system: "Intelligent Document Processing Platform",
    inputQuery: "Ingest mobile photograph of bill of lading (skewed 12deg, noisy shadows).",
    steps: [
      { time: "0.0ms", stage: "INGESTION", message: "Received 300 DPI raster payload. Routed to CV preprocessing engine.", status: "ok" },
      { time: "12.0ms", stage: "OPENCV-DESKEW", message: "Hough transform detected 11.8 deg tilt. Corrected orientation.", status: "ok" },
      { time: "22.5ms", stage: "OTSU-BINARIZE", message: "Adaptive thresholding eliminated ambient shadows; contrast ratio 8.2:1.", status: "ok" },
      { time: "38.1ms", stage: "OCR-EXTRACTION", message: "Bounding-box preserved text extraction via Tesseract with line coordinates.", status: "ok" },
      { time: "48.2ms", stage: "SCHEMA-SELF-CORRECT", message: "Pydantic validation caught invalid float currency; auto-repair loop succeeded.", status: "verified" },
    ],
    finalOutput: {
      document_type: "BILL_OF_LADING",
      tracking_id: "BL-88941-KA",
      shipper: "Logistics India Ltd",
      total_weight_kg: 1420.5,
      validation_cycles: 1,
      self_correction_status: "RESOLVED_IN_FIRST_PASS"
    },
    metrics: {
      latency: "48.2ms",
      tokens: "380 tokens",
      hallucinationRate: "0.0%",
      schemaStatus: "Auto-Corrected & Validated",
    },
  },
];

export function LiveExecutionConsole() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(scenarios[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number>(scenarios[0].steps.length);

  const runSimulation = () => {
    setIsRunning(true);
    setCompletedSteps(0);

    const stepTime = 350; // ms per step
    selectedScenario.steps.forEach((_, idx) => {
      setTimeout(() => {
        setCompletedSteps(idx + 1);
        if (idx === selectedScenario.steps.length - 1) {
          setIsRunning(false);
        }
      }, (idx + 1) * stepTime);
    });
  };

  const handleSelectScenario = (sc: Scenario) => {
    setSelectedScenario(sc);
    setCompletedSteps(sc.steps.length);
    setIsRunning(false);
  };

  return (
    <div className="space-y-6">
      {/* Scenario Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {scenarios.map((sc) => {
            const isSelected = selectedScenario.id === sc.id;
            return (
              <button
                key={sc.id}
                onClick={() => handleSelectScenario(sc)}
                className={cn(
                  "px-3.5 py-1.5 rounded-sm font-heading text-xs font-semibold transition-all cursor-pointer",
                  isSelected
                    ? "bg-text-primary text-bg-primary shadow-subtle"
                    : "bg-bg-secondary text-text-muted hover:text-text-primary border border-border"
                )}
              >
                {sc.name}
              </button>
            );
          })}
        </div>

        <button
          onClick={runSimulation}
          disabled={isRunning}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-accent-champagne text-bg-primary font-heading text-xs font-semibold hover:bg-accent-champagneHover transition-colors cursor-pointer shadow-subtle disabled:opacity-50"
        >
          {isRunning ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-bg-primary border-t-transparent rounded-full animate-spin" />
              <span>Simulating Execution...</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Run Pipeline Execution</span>
            </>
          )}
        </button>
      </div>

      {/* Terminal Frame */}
      <SpotlightCard className="p-0 overflow-hidden shadow-card border border-border/90 bg-[#10100F]">
        {/* Terminal Header */}
        <div className="px-5 py-3.5 bg-[#171716] border-b border-border/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#343330] inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#343330] inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#343330] inline-block" />
            </div>
            <span className="font-tech text-xs text-text-muted">
              dharshan@runtime:~/{selectedScenario.id}-execution
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-tech text-[11px] text-accent-champagne bg-accent-champagne/10 px-2 py-0.5 rounded-sm border border-accent-champagne/20">
              {selectedScenario.system}
            </span>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="p-6 sm:p-8 space-y-6 font-mono text-xs">
          {/* Input Prompt Row */}
          <div className="space-y-1">
            <div className="text-accent-champagne font-semibold flex items-center gap-2">
              <span>$ execute_pipeline</span>
              <span className="text-text-muted">--query</span>
            </div>
            <p className="text-text-primary pl-4 border-l-2 border-accent-champagne/40 py-1">
              &ldquo;{selectedScenario.inputQuery}&rdquo;
            </p>
          </div>

          {/* Stepped Execution Logs */}
          <div className="space-y-2 pt-2">
            {selectedScenario.steps.slice(0, completedSteps).map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 py-1 text-xs animate-fade-in"
              >
                <span className="text-text-muted shrink-0 w-16">[{step.time}]</span>
                <span
                  className={cn(
                    "font-bold uppercase tracking-wide shrink-0 w-28",
                    step.status === "verified"
                      ? "text-accent-champagne"
                      : "text-text-primary"
                  )}
                >
                  {step.stage}
                </span>
                <span className="text-text-secondary">{step.message}</span>
              </div>
            ))}

            {isRunning && (
              <div className="flex items-center gap-2 text-accent-champagne animate-pulse py-1">
                <span className="w-2 h-2 rounded-full bg-accent-champagne" />
                <span>Streaming pipeline step telemetry...</span>
              </div>
            )}
          </div>

          {/* Final Output Preview (Once all steps done) */}
          {completedSteps === selectedScenario.steps.length && (
            <div className="pt-4 border-t border-border/80 space-y-4">
              <div className="flex items-center justify-between text-text-muted">
                <span className="text-accent-champagne font-semibold flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-accent-champagne" />
                  <span>Pipeline Execution Succeeded — Schema Contract Output:</span>
                </span>
                <span className="text-[11px]">Format: JSON (Pydantic v2 Validated)</span>
              </div>

              <pre className="p-4 rounded-sm bg-[#0C0C0B] border border-border/80 text-text-secondary overflow-x-auto text-[11px] leading-relaxed shadow-inner">
                <code>{JSON.stringify(selectedScenario.finalOutput, null, 2)}</code>
              </pre>

              {/* Verified Metrics Footer */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-sm bg-bg-elevated/60 border border-border/60">
                  <span className="text-[10px] text-text-muted uppercase tracking-label block">Total Latency</span>
                  <span className="font-heading font-bold text-sm text-text-primary">{selectedScenario.metrics.latency}</span>
                </div>
                <div className="p-3 rounded-sm bg-bg-elevated/60 border border-border/60">
                  <span className="text-[10px] text-text-muted uppercase tracking-label block">Context Tokens</span>
                  <span className="font-heading font-bold text-sm text-text-primary">{selectedScenario.metrics.tokens}</span>
                </div>
                <div className="p-3 rounded-sm bg-bg-elevated/60 border border-border/60">
                  <span className="text-[10px] text-text-muted uppercase tracking-label block">Hallucination Rate</span>
                  <span className="font-heading font-bold text-sm text-accent-champagne">{selectedScenario.metrics.hallucinationRate}</span>
                </div>
                <div className="p-3 rounded-sm bg-bg-elevated/60 border border-border/60">
                  <span className="text-[10px] text-text-muted uppercase tracking-label block">Schema Status</span>
                  <span className="font-heading font-bold text-sm text-text-primary">{selectedScenario.metrics.schemaStatus}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </SpotlightCard>
    </div>
  );
}


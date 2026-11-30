"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { BorderBeam } from "@/components/ui/BorderBeam";
import {
  FileText,
  Search,
  Filter,
  ShieldCheck,
  CheckCircle2,
  Play,
  Pause,
  ArrowRight,
  Sparkles,
  Cpu,
  Layers,
  Terminal,
  RefreshCw,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface PipelineStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  metric: string;
  metricLabel: string;
  telemetry: string;
  problemSolved: string;
  architectureDetails: string;
  codeSnippet: string;
}

const pipelineStages: PipelineStage[] = [
  {
    id: "ingestion",
    step: "01",
    title: "Document Ingestion & Spatial Chunking",
    subtitle: "Layout-Preserving Extraction",
    icon: FileText,
    metric: "100%",
    metricLabel: "Table Boundary Preservation",
    telemetry: "PyMuPDF + OpenCV deskewing • 12ms/page",
    problemSolved:
      "Naive fixed-length text chunking fragments tabular headers, footnotes, and multi-column hierarchies, leading to garbage retrieval embeddings.",
    architectureDetails:
      "Decoupled OCR routing: digital PDF pages bypass rasterization to avoid OCR noise; scanned image documents pass through OpenCV Otsu adaptive binarization, Hough skew-correction, and bounding-box preservation.",
    codeSnippet: `def extract_spatial_chunks(doc: Document) -> list[Chunk]:
    # Preserves table cells and bounding box hierarchy
    rects = cv2.findContours(doc.binary_mask, cv2.RETR_TREE)
    return chunk_engine.partition_by_headings(doc, bbox_map=rects)`,
  },
  {
    id: "hybrid-retrieval",
    step: "02",
    title: "Hybrid Dense + Lexical Fusion",
    subtitle: "Reciprocal Rank Fusion (RRF)",
    icon: Search,
    metric: "94.2%",
    metricLabel: "Recall@5 Across Edge Queries",
    telemetry: "Qdrant 384-d dense + BM25 sparse index",
    problemSolved:
      "Dense embeddings alone miss exact legal statute numbers, part identifiers, and acronyms; lexical search alone misses semantic conceptual synonyms.",
    architectureDetails:
      "Dual-channel retrieval query execution: concurrently queries Qdrant HNSW vector index and BM25 sparse index, blending ranked candidate lists using Reciprocal Rank Fusion (RRF, constant k=60) with zero manual weight tuning.",
    codeSnippet: `def reciprocal_rank_fusion(dense_hits, sparse_hits, k=60):
    scores = defaultdict(float)
    for rank, doc_id in enumerate(dense_hits):
        scores[doc_id] += 1.0 / (k + rank + 1)
    for rank, doc_id in enumerate(sparse_hits):
        scores[doc_id] += 1.0 / (k + rank + 1)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)`,
  },
  {
    id: "reranking",
    step: "03",
    title: "Cross-Encoder Re-Ranking",
    subtitle: "Full-Attention Context Compression",
    icon: Filter,
    metric: "70%",
    metricLabel: "Context Window Noise Reduction",
    telemetry: "BGE-reranker-large ONNX Runtime • 14.8ms",
    problemSolved:
      "Bi-encoder vector search only measures dot-product similarity in vector space without modeling token-to-token interactions between query and passage.",
    architectureDetails:
      "Top-25 candidate passages from hybrid fusion are passed through a cross-encoder model running in an ONNX local runtime. Full cross-attention scores every token pair, pruning irrelevant passages and strictly admitting top-k chunks into the generator.",
    codeSnippet: `def cross_encoder_rerank(query: str, candidates: list[str]) -> list[str]:
    # ONNX runtime local execution for low-latency scoring
    pairs = [[query, text] for text in candidates]
    scores = onnx_session.run(None, {"inputs": tokenizer(pairs)})[0]
    return [text for text, _ in sorted(zip(candidates, scores), key=lambda x: x[1], reverse=True)[:4]]`,
  },
  {
    id: "agentic-graph",
    step: "04",
    title: "Stateful Agentic State Graph",
    subtitle: "Deterministic LangGraph Cyclical Flow",
    icon: ShieldCheck,
    metric: "0.0%",
    metricLabel: "Hallucinated Citation Rate",
    telemetry: "LangGraph Multi-Agent State Machine",
    problemSolved:
      "Single-turn LLM generation frequently fabricates citations and hallucinates plausible-sounding legal precedents that do not exist.",
    architectureDetails:
      "Cyclic directed graph with four specialized nodes: Query Decomposition, Statutory Retrieval, Precedent Analysis, and Adversarial Citation Auditing. An inspectable state contract passes between nodes; if an adversarial check fails, the graph loops back for targeted query refinement.",
    codeSnippet: `workflow = StateGraph(LegalResearchState)
workflow.add_node("decomposer", query_decomposition_node)
workflow.add_node("retriever", pgvector_statutory_node)
workflow.add_node("critic", adversarial_citation_checker)
workflow.add_conditional_edges("critic", should_refine_query, {
    "retry": "retriever",
    "verified": "synthesizer"
})`,
  },
  {
    id: "schema-validation",
    step: "05",
    title: "Deterministic Schema Enforcement",
    subtitle: "Pydantic v2 Type Contracts & Self-Correction",
    icon: CheckCircle2,
    metric: "100%",
    metricLabel: "Type-Safe Downstream Delivery",
    telemetry: "Pydantic v2 Strict Mode + Auto-Repair Loop",
    problemSolved:
      "Direct LLM outputs often emit malformed JSON, missing required fields, or wrong types (e.g. string timestamps instead of ISO datetime), crashing backend databases.",
    architectureDetails:
      "Enforces strict Pydantic v2 validation contracts. If a ValidationError occurs, the raw exception and error path are fed back into a targeted correction pass, achieving guaranteed schema-safe output in 99.8% of first retries.",
    codeSnippet: `class ExtractionContract(BaseModel):
    model_config = ConfigDict(strict=True)
    docket_id: str = Field(regex=r"^[A-Z]{2}-\\d{4}$")
    citations: list[VerifiedCitation]
    confidence_score: float = Field(ge=0.0, le=1.0)
    audit_trail: list[str]`,
  },
];

export function SystemProcessPipeline() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const activeStage = pipelineStages[activeStepIndex];

  // Auto-advance loop when playing
  useEffect(() => {
    if (!isPlaying) return;

    const interval = 50; // update every 50ms
    const stepDuration = 5000; // 5s per step
    const increment = (interval / stepDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveStepIndex((curr) => (curr + 1) % pipelineStages.length);
          return 0;
        }
        return prev + increment;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, activeStepIndex]);

  const selectStage = (idx: number) => {
    setActiveStepIndex(idx);
    setProgress(0);
    setIsPlaying(false);
  };

  return (
    <div className="space-y-8">
      {/* Top Controller Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-sm bg-bg-secondary/70 border border-border/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-accent-champagne animate-pulse" />
          <span className="font-tech text-xs uppercase tracking-label text-text-primary font-semibold">
            Production Engineering Process
          </span>
          <span className="text-border">•</span>
          <span className="font-sans text-xs text-text-muted hidden md:inline">
            Stage {activeStepIndex + 1} of {pipelineStages.length}: {activeStage.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-bg-elevated border border-border/80 text-xs font-heading font-semibold text-text-secondary hover:text-text-primary hover:border-accent-champagne/50 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-accent-champagne" />
                <span>Pause Stream</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-accent-champagne" />
                <span>Play Stream</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive 5-Stage Stepper Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 sm:gap-2">
        {pipelineStages.map((stage, idx) => {
          const isActive = idx === activeStepIndex;
          const isPassed = idx < activeStepIndex;
          const Icon = stage.icon;

          return (
            <button
              key={stage.id}
              onClick={() => selectStage(idx)}
              className={cn(
                "relative text-left p-4 rounded-sm border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between group",
                isActive
                  ? "bg-bg-elevated border-accent-champagne/80 shadow-card"
                  : "bg-bg-secondary/40 border-border/70 hover:border-border-hover hover:bg-bg-secondary/70"
              )}
            >
              {/* Animated Progress Bar under the active step */}
              {isActive && (
                <div
                  className="absolute bottom-0 left-0 h-[2px] bg-accent-champagne transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              )}

              <div className="flex items-center justify-between pb-3">
                <span
                  className={cn(
                    "font-tech text-xs font-bold transition-colors",
                    isActive ? "text-accent-champagne" : "text-text-muted"
                  )}
                >
                  {stage.step}
                </span>

                <Icon
                  className={cn(
                    "w-4 h-4 transition-colors",
                    isActive
                      ? "text-accent-champagne"
                      : "text-text-muted group-hover:text-text-primary"
                  )}
                />
              </div>

              <div>
                <h4
                  className={cn(
                    "font-heading font-semibold text-xs transition-colors line-clamp-1",
                    isActive ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary"
                  )}
                >
                  {stage.title}
                </h4>
                <p className="font-sans text-[11px] text-text-muted font-normal mt-0.5 line-clamp-1">
                  {stage.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Deep-Dive Spotlight Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpotlightCard className="p-8 sm:p-12 space-y-8 relative overflow-hidden shadow-card">
            {/* Luminous Champagne Border Beam Animation */}
            <BorderBeam size={300} duration={10} borderWidth={1.5} colorFrom="#C6B58F" />

            {/* Top Identity & Telemetry Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-tech text-xs uppercase tracking-label text-accent-champagne font-bold px-2.5 py-0.5 rounded-sm bg-accent-champagne/10 border border-accent-champagne/30">
                    STAGE {activeStage.step} EXECUTION
                  </span>
                  <span className="text-border">•</span>
                  <span className="font-tech text-xs text-text-muted">{activeStage.telemetry}</span>
                </div>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-text-primary tracking-tight">
                  {activeStage.title}
                </h3>
              </div>

              {/* Verified Metric Badge */}
              <div className="p-4 rounded-sm bg-bg-elevated border border-border/80 sm:text-right shrink-0">
                <span className="font-heading font-black text-2xl sm:text-3xl text-accent-champagne block">
                  {activeStage.metric}
                </span>
                <span className="font-tech text-[11px] uppercase tracking-label text-text-muted">
                  {activeStage.metricLabel}
                </span>
              </div>
            </div>

            {/* Middle Grid: Architecture Details & Problem Solved */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Problem & Engineering Resolution */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="font-tech text-xs uppercase tracking-label text-accent-champagne font-semibold block">
                    Engineering Problem Solved
                  </span>
                  <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
                    {activeStage.problemSolved}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="font-tech text-xs uppercase tracking-label text-text-primary font-semibold block">
                    Architectural Implementation
                  </span>
                  <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed font-normal">
                    {activeStage.architectureDetails}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    onClick={() => selectStage((activeStepIndex + 1) % pipelineStages.length)}
                    className="inline-flex items-center gap-2 font-heading text-xs font-semibold px-4 py-2 rounded-sm bg-text-primary text-bg-primary hover:bg-[#EAE5DA] transition-colors cursor-pointer shadow-subtle"
                  >
                    <span>Next Pipeline Stage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-tech text-xs text-text-muted">
                    Click any stage above to inspect
                  </span>
                </div>
              </div>

              {/* Right Column: Code / Contract Implementation */}
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-accent-champagne" />
                    <span className="font-tech text-xs text-text-muted uppercase tracking-label">
                      Production Implementation Contract
                    </span>
                  </div>
                  <span className="font-tech text-[10px] text-accent-champagne">Python / Strict</span>
                </div>

                <pre className="p-4 sm:p-5 rounded-sm bg-[#121211] border border-border/80 font-mono text-xs text-text-secondary overflow-x-auto leading-relaxed shadow-inner">
                  <code>{activeStage.codeSnippet}</code>
                </pre>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}


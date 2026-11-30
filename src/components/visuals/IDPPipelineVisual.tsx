"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { FileCode, Cpu, GitFork, ArrowDown, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface IDPStage {
  id: string;
  step: string;
  name: string;
  type: string;
  metric: string;
  detail: string;
  mechanism: string;
}

const idpStages: IDPStage[] = [
  {
    id: "upload",
    step: "01",
    name: "Intake & Routing Gate",
    type: "Digital / Raster Classifier",
    metric: "0ms OCR Overhead on Clean PDFs",
    detail: "Inspects incoming document format. If embedded digital text streams are detected, page bypasses heavy rasterization entirely.",
    mechanism: "PyMuPDF layer inspection + PDF syntax validation.",
  },
  {
    id: "preprocessing",
    step: "02",
    name: "Computer Vision Clean",
    type: "OpenCV Pipeline",
    metric: "12 deg Skew Corrected",
    detail: "For scanned papers and mobile photos: runs Hough transforms to detect angular tilt, followed by Otsu adaptive binarization to strip shadows.",
    mechanism: "cv2.HoughLinesP deskew + adaptiveThreshold binarization.",
  },
  {
    id: "extraction",
    step: "03",
    name: "Dual-Path Extraction",
    type: "Tesseract OCR + BBoxes",
    metric: "100% Spatial Line Coordinates",
    detail: "Extracts character streams while retaining bounding-box coordinates for each line, preserving table cells and signature blocks.",
    mechanism: "Tesseract hOCR output parser with bounding-box metadata.",
  },
  {
    id: "confidence",
    step: "04",
    name: "Confidence Escalation",
    type: "Quality Gate",
    metric: "Threshold: 0.85 Confidence",
    detail: "Calculates token-level confidence scores. Pages falling below quality threshold are flagged for secondary contrast enhancement.",
    mechanism: "Statistical OCR confidence scoring per bounding polygon.",
  },
  {
    id: "validation",
    step: "05",
    name: "Pydantic Self-Correction",
    type: "Strict Schema Loop",
    metric: "99.8% Schema Pass Rate",
    detail: "Passes text into target Pydantic v2 model. If ValidationError occurs, the error path is reinjected into model for immediate 1-shot repair.",
    mechanism: "Two-pass validation loop with Pydantic JSON schema reflection.",
  },
];

export function IDPPipelineVisual() {
  const [activeStageId, setActiveStageId] = useState<string>("validation");
  const activeStage = idpStages.find((s) => s.id === activeStageId) || idpStages[4];

  return (
    <SpotlightCard className="p-6 sm:p-8 space-y-6 border border-border/80 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-4">
        <div className="flex items-center gap-2.5">
          <FileCode className="w-4 h-4 text-accent-champagne" />
          <h4 className="font-heading font-bold text-base text-text-primary">
            IDP Routing & Schema Self-Correction Flow
          </h4>
        </div>
        <span className="font-tech text-xs text-text-muted">
          Click any stage to inspect transformation mechanics
        </span>
      </div>

      {/* Interactive Horizontal Flow Nodes */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {idpStages.map((stage) => {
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


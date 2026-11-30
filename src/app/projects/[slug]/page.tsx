import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projectsData } from "@/data/projects";
import { RAGPipelineVisual } from "@/components/visuals/RAGPipelineVisual";
import { IDPPipelineVisual } from "@/components/visuals/IDPPipelineVisual";
import { PramaanAgenticVisual } from "@/components/visuals/PramaanAgenticVisual";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps) {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: `${project.title} — Architectural Case Study | Dharshan G`,
    description: project.tagline,
  };
}

export default function ProjectPage({ params }: PageProps) {
  const idx = projectsData.findIndex((p) => p.slug === params.slug);
  const project = projectsData[idx];
  if (!project) notFound();

  const prev = idx > 0 ? projectsData[idx - 1] : null;
  const next = idx < projectsData.length - 1 ? projectsData[idx + 1] : null;

  return (
    <main className="flex-1 min-h-screen bg-[#060913] text-[#F5F0E6]">
      {/* Dark Midnight Hero Header */}
      <section className="bg-[#0D1528]/80 text-[#F5F0E6] pt-28 pb-20 border-b border-[rgba(34,211,238,0.18)]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(245,240,230,0.12)] pb-4 font-mono text-xs">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[#22D3EE] hover:text-[#F5F0E6] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>RETURN TO WORKS INDEX</span>
            </Link>

            <div className="flex items-center gap-3">
              <span className="text-[#F59E0B] uppercase font-semibold">
                {project.category}
              </span>
              <span className="text-[#94A3B8]">/</span>
              <span className="text-[#94A3B8]">{project.period || "2024"}</span>
            </div>
          </div>

          <div className="space-y-6 max-w-4xl">
            <div className="font-mono text-xs text-[#22D3EE]">
              // ARCHITECTURAL CASE STUDY
            </div>

            <h1 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-[#F5F0E6] tracking-tight leading-tight">
              {project.title}
            </h1>

            <p className="font-sans text-lg sm:text-xl text-[#CBD5E1] leading-relaxed">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#22D3EE] text-[#060913] font-mono text-xs font-bold hover:bg-[#38BDF8] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>VIEW REPOSITORY</span>
                </a>
              )}

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded bg-[#060913] border border-[rgba(34,211,238,0.22)] text-[#CBD5E1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[rgba(245,240,230,0.12)]">
            <div className="space-y-2 p-6 rounded-xl bg-[#060913]/85 border border-[rgba(245,158,11,0.25)]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] font-semibold block">
                // PROBLEM ADDRESSED
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {project.summary.problemSolved}
              </p>
            </div>

            <div className="space-y-2 p-6 rounded-xl bg-[#060913]/85 border border-[rgba(34,211,238,0.25)]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#22D3EE] font-semibold block">
                // ENGINEERING CONTRIBUTION
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {project.summary.myImplementation}
              </p>
            </div>

            <div className="space-y-2 p-6 rounded-xl bg-[#060913]/85 border border-[rgba(16,185,129,0.25)]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#10B981] font-semibold block">
                // ARCHITECTURAL DECISION
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {project.summary.engineeringDecisions}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Body */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 py-20 space-y-20">
        {/* 01 */}
        <section className="space-y-6 pb-12 border-b border-[rgba(245,240,230,0.1)]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#22D3EE] font-bold">01 /</span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#F5F0E6] tracking-tight">
              Problem Statement &amp; Real-World Failure Modes
            </h2>
          </div>
          <div className="p-8 rounded-xl glass-monolith">
            <p className="font-sans text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              {project.caseStudy.problemStatement}
            </p>
          </div>
        </section>

        {/* 02 */}
        <section className="space-y-6 pb-12 border-b border-[rgba(245,240,230,0.1)]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#22D3EE] font-bold">02 /</span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#F5F0E6] tracking-tight">
              Motivation &amp; System Objectives
            </h2>
          </div>
          <div className="p-8 rounded-xl glass-monolith">
            <p className="font-sans text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              {project.caseStudy.motivation}
            </p>
          </div>
        </section>

        {/* 03 */}
        <section className="space-y-8 pb-12 border-b border-[rgba(245,240,230,0.1)]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#22D3EE] font-bold">03 /</span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#F5F0E6] tracking-tight">
              System Architecture &amp; Execution Topology
            </h2>
          </div>

          <p className="font-sans text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-4xl">
            {project.caseStudy.architectureOverview}
          </p>

          <div className="space-y-4">
            {project.slug === "end-to-end-rag-document-intelligence" && <RAGPipelineVisual />}
            {project.slug === "intelligent-document-processing-platform" && <IDPPipelineVisual />}
            {project.slug === "pramaan-agentic-ai-legal-assistant" && <PramaanAgenticVisual />}
            {project.slug === "nutriaudit-ai" && (
              <div className="p-6 sm:p-8 rounded-xl glass-monolith space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(34,211,238,0.16)] pb-3 font-mono text-xs">
                  <span className="text-[#22D3EE] font-bold">
                    HYBRID NEURO-SYMBOLIC TWO-STAGE ARCHITECTURE
                  </span>
                  <span className="text-[#10B981]">10 / 10 PYTEST CONTRACT TESTS PASSING</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-lg bg-[#060913]/80 border border-[rgba(245,158,11,0.3)] space-y-2">
                    <span className="font-mono text-xs text-[#F59E0B] font-bold block">
                      STAGE 1 · DETERMINISTIC SYMBOLIC ENGINE ($0 COST)
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      Zero-hallucination placeholder sanitization, weighted completeness scoring across 10 fields (CRITICAL 20%, HIGH 10%, LOW 3.33%), duplicate SKU detection, and 7 cross-field mathematical &amp; chemical anomaly rules.
                    </p>
                  </div>
                  <div className="p-5 rounded-lg bg-[#060913]/80 border border-[rgba(34,211,238,0.3)] space-y-2">
                    <span className="font-mono text-xs text-[#22D3EE] font-bold block">
                      STAGE 2 · PINECONE RAG + GROUNDED GENAI TRIAGE
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      On-demand compliance explanations via Groq (Qwen) / Google Gemini failover, grounded strictly in verified-safe catalog baselines retrieved from Pinecone Serverless (16,091 vectors, 1024-d multilingual-e5-large).
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8]">
              <span>PIPELINE STAGE SPECIFICATION</span>
              <span>{project.caseStudy.systemWorkflow.length} SEQUENTIAL NODES</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {project.caseStudy.systemWorkflow.map((step) => (
                <div
                  key={step.step}
                  className="p-5 rounded-xl bg-[#0D1528] border border-[rgba(34,211,238,0.18)] space-y-2"
                >
                  <span className="font-mono text-xs text-[#22D3EE] font-bold">
                    {step.step}
                  </span>
                  <h4 className="font-heading font-bold text-sm text-[#F5F0E6]">
                    {step.title}
                  </h4>
                  <p className="font-sans text-xs text-[#94A3B8] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 */}
        <section className="space-y-6 pb-12 border-b border-[rgba(245,240,230,0.1)]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#22D3EE] font-bold">04 /</span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#F5F0E6] tracking-tight">
              Technology Choices &amp; Rationale
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.caseStudy.technologyChoices.map((tc) => (
              <div
                key={tc.technology}
                className="p-6 rounded-xl glass-monolith space-y-3"
              >
                <div className="border-b border-[rgba(245,240,230,0.1)] pb-3">
                  <h4 className="font-heading font-bold text-base text-[#F5F0E6]">
                    {tc.technology}
                  </h4>
                  <span className="font-mono text-xs text-[#F59E0B] uppercase tracking-wider block mt-0.5">
                    {tc.role}
                  </span>
                </div>
                <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {tc.whyChosen}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 */}
        <section className="space-y-6 pb-12 border-b border-[rgba(245,240,230,0.1)]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-[#22D3EE] font-bold">05 /</span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#F5F0E6] tracking-tight">
              Implementation Details &amp; Challenges
            </h2>
          </div>

          <div className="p-8 rounded-xl glass-monolith">
            <ul className="space-y-4">
              {project.caseStudy.implementationDetails.map((detail, dIdx) => (
                <li
                  key={dIdx}
                  className="flex items-start gap-3 font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 pt-2">
            {project.caseStudy.engineeringChallenges.map((item, cIdx) => (
              <div
                key={cIdx}
                className="p-6 sm:p-8 rounded-xl glass-monolith space-y-4"
              >
                <div className="space-y-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] block">
                    CHALLENGE #{cIdx + 1}
                  </span>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#F5F0E6]">
                    {item.challenge}
                  </h3>
                </div>

                <div className="p-4 rounded-lg bg-[#060913]/80 border border-[rgba(34,211,238,0.2)] space-y-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#22D3EE] font-semibold block">
                    ENGINEERING RESOLUTION:
                  </span>
                  <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                    {item.resolution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06: Trade-Offs, Limitations, Future */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12 border-b border-[rgba(245,240,230,0.1)]">
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-xl text-[#F5F0E6]">
              Trade-Offs &amp; Decisions
            </h3>
            {project.caseStudy.tradeOffsAndDecisions.map((t, tIdx) => (
              <div key={tIdx} className="p-6 rounded-xl glass-monolith space-y-2">
                <h4 className="font-heading font-bold text-sm text-[#22D3EE]">{t.decision}</h4>
                <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {t.rationale}
                </p>
                <div className="font-mono text-[11px] text-[#94A3B8]">
                  Alternative: {t.alternativeConsidered}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-xl text-[#F5F0E6]">
              Limitations &amp; Roadmap
            </h3>
            <div className="p-6 rounded-xl glass-monolith space-y-3">
              <div className="flex items-center gap-2 text-[#F59E0B] font-mono text-xs font-semibold">
                <AlertTriangle className="w-4 h-4" />
                <span>KNOWN LIMITATIONS</span>
              </div>
              <ul className="space-y-2 font-sans text-xs sm:text-sm text-[#CBD5E1]">
                {project.caseStudy.limitations.map((lim, lIdx) => (
                  <li key={lIdx} className="flex items-start gap-2">
                    <span className="text-[#F59E0B]">•</span>
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl glass-monolith space-y-3">
              <span className="font-mono text-xs font-semibold text-[#10B981] block">
                PLANNED IMPROVEMENTS
              </span>
              <ul className="space-y-2 font-sans text-xs sm:text-sm text-[#CBD5E1]">
                {project.caseStudy.futureImprovements.map((imp, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <ArrowRight className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-1" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Prev / Next Project Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="w-full sm:w-auto p-6 rounded-xl glass-monolith hover:border-[#22D3EE] transition-colors flex items-center gap-4 text-left"
            >
              <ArrowLeft className="w-4 h-4 text-[#22D3EE] shrink-0" />
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] block">
                  PREVIOUS SYSTEM
                </span>
                <span className="font-heading font-bold text-sm text-[#F5F0E6]">
                  {prev.title}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="w-full sm:w-auto p-6 rounded-xl glass-monolith hover:border-[#22D3EE] transition-colors flex items-center justify-between gap-4 text-right"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] block">
                  NEXT SYSTEM
                </span>
                <span className="font-heading font-bold text-sm text-[#F5F0E6]">
                  {next.title}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#22D3EE] shrink-0" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </main>
  );
}

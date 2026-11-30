import React from "react";
import Link from "next/link";
import { experimentsData } from "@/data/experiments";
import { ArrowLeft, Github } from "lucide-react";

export const metadata = {
  title: "AI Benchmarks & Lab Prototypes | Dharshan G",
  description:
    "Empirical evaluations of visual document retrieval, dynamic semantic cache invalidation, and SLM fine-tuning.",
};

export default function ExperimentsPage() {
  return (
    <main className="flex-1 pt-28 pb-28 bg-[#060913] text-[#F5F0E6] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-12">
        <div className="pt-4 pb-10 border-b border-[rgba(34,211,238,0.16)] space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase text-[#22D3EE] hover:text-[#F5F0E6] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO 3D LIVING BOOK</span>
          </Link>

          <h1 className="text-4xl sm:text-6xl font-heading font-black tracking-tightest text-[#F5F0E6]">
            Lab Prototypes &amp; Benchmarks.
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            Focused prototypes and empirical benchmarks exploring nascent retrieval techniques,
            dynamic vector caching, and parameter-efficient fine-tuning.
          </p>
        </div>

        <div className="space-y-6">
          {experimentsData.map((exp, idx) => (
            <div key={exp.id} className="p-6 sm:p-8 rounded-xl glass-monolith space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-[#22D3EE] font-bold">EXP-0{idx + 1}</span>
                  <span className="text-[#475569]">/</span>
                  <span className="text-[#94A3B8]">{exp.technologies.join(" · ")}</span>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 uppercase tracking-wider">
                  {exp.status}
                </span>
              </div>

              <h2 className="font-heading font-black text-xl sm:text-2xl text-[#F5F0E6] tracking-tight">
                {exp.title}
              </h2>

              <p className="font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl">
                {exp.description}
              </p>

              <div className="p-4 rounded-lg bg-[#060913]/80 border border-[rgba(245,158,11,0.25)] space-y-1">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] font-semibold block">
                  EMPIRICAL TAKEAWAY:
                </span>
                <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                  {exp.findings}
                </p>
              </div>

              {exp.githubUrl && (
                <div className="pt-1">
                  <a
                    href={exp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22D3EE] hover:text-[#F5F0E6] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>BENCHMARK REPOSITORY</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

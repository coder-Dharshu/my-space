"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { experienceData } from "@/data/experience";
import { educationData, certificationsData } from "@/data/education";
import { ArrowLeft, ArrowRight, Check, Code2, Cpu, Layers } from "lucide-react";

export default function AboutPage() {
  const focusAreas = [
    {
      icon: Cpu,
      title: "AI & Intelligent Systems",
      summary:
        "Production RAG pipelines, LangGraph stateful multi-agent systems, semantic search with Qdrant, and document intelligence with OCR.",
      tags: ["LangChain", "LangGraph", "Qdrant", "RAG", "BGE-Reranker"],
    },
    {
      icon: Layers,
      title: "Full Stack Development",
      summary:
        "Interactive, modern web applications built with Next.js, React, TypeScript, and Tailwind CSS with a focus on speed and clean UX.",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      icon: Code2,
      title: "Backend & Systems",
      summary:
        "Reliable APIs and asynchronous backend microservices using FastAPI, Python, PostgreSQL, Redis task queues, and Docker.",
      tags: ["FastAPI", "Python", "PostgreSQL", "Redis", "Docker"],
    },
  ];

  return (
    <main className="flex-1 pt-28 pb-28 bg-[#060913] text-[#F5F0E6] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-16">
        <div className="pt-4 pb-10 border-b border-[rgba(34,211,238,0.16)] space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
              <span className="text-[#22D3EE]">// 04</span>
              <span>·</span>
              <span className="uppercase">ABOUT &amp; BACKGROUND</span>
            </div>
            <Link
              href="/#about"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#F5F0E6] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>RETURN TO 3D WORLD</span>
            </Link>
          </div>

          <div className="space-y-4">
            <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-[#F5F0E6] tracking-tightest leading-tight">
              {siteConfig.displayName}
            </h1>

            <div className="flex flex-wrap gap-2 pt-1">
              {siteConfig.roles.map((role) => (
                <span
                  key={role}
                  className="px-3.5 py-1.5 rounded bg-[#0D1528] border border-[rgba(34,211,238,0.25)] font-mono text-xs font-semibold text-[#22D3EE]"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <p className="font-sans text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">
            {siteConfig.bio}
          </p>

          <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs">
            <Link
              href="/projects"
              className="px-6 py-3 rounded bg-[#22D3EE] text-[#060913] font-bold hover:bg-[#38BDF8] transition-colors flex items-center gap-2"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded border border-[#F59E0B]/50 text-[#F59E0B] hover:bg-[#F59E0B]/10 transition-colors"
            >
              GET IN TOUCH
            </Link>
          </div>
        </div>

        {/* Core Capabilities */}
        <div className="space-y-6">
          <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8] pb-2 border-b border-[rgba(245,240,230,0.08)]">
            <span className="font-semibold text-[#22D3EE]">// CORE CAPABILITIES</span>
            <span>END-TO-END FOCUS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className="p-6 rounded-xl glass-monolith space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <Icon className="w-5 h-5 text-[#22D3EE]" />
                    <h3 className="font-heading font-bold text-lg text-[#F5F0E6]">
                      {area.title}
                    </h3>
                    <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                      {area.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[rgba(245,240,230,0.08)]">
                    {area.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[#060913]/85 font-mono text-[11px] text-[#94A3B8]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Work Experience */}
        <div className="space-y-6">
          <div className="flex items-center justify-between font-mono text-xs text-[#94A3B8] pb-2 border-b border-[rgba(245,240,230,0.08)]">
            <span className="font-semibold text-[#F59E0B]">// WORK EXPERIENCE</span>
            <span>INDUSTRY RECORD</span>
          </div>

          <div className="space-y-4">
            {experienceData.map((exp) => (
              <div key={exp.id} className="p-6 sm:p-8 rounded-xl glass-monolith space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[rgba(245,240,230,0.08)] pb-3">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-[#F5F0E6]">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs text-[#22D3EE] mt-0.5">
                      {exp.organization} · {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#94A3B8]">
                    {exp.period}
                  </span>
                </div>

                <p className="font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {exp.description}
                </p>

                <ul className="space-y-2 font-sans text-sm text-[#CBD5E1]">
                  {exp.responsibilities.map((r, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-[rgba(245,240,230,0.08)] flex flex-wrap gap-2">
                  {exp.technologies.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded bg-[#060913]/85 border border-[rgba(34,211,238,0.2)] text-[#22D3EE]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div className="space-y-4">
            <span className="font-mono text-xs font-semibold text-[#22D3EE] block pb-2 border-b border-[rgba(245,240,230,0.08)]">
              // EDUCATION
            </span>

            {educationData.map((edu) => (
              <div key={edu.id} className="p-6 rounded-xl glass-monolith space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-heading font-bold text-base text-[#F5F0E6]">
                    {edu.degree}
                  </h4>
                  {edu.cgpa && (
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] font-semibold shrink-0">
                      CGPA: {edu.cgpa}
                    </span>
                  )}
                </div>
                <div className="font-mono text-xs text-[#94A3B8]">
                  {edu.institution} · {edu.location}
                </div>
                <p className="font-sans text-xs sm:text-sm text-[#CBD5E1]">
                  {edu.period}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <span className="font-mono text-xs font-semibold text-[#F59E0B] block pb-2 border-b border-[rgba(245,240,230,0.08)]">
              // CERTIFICATIONS
            </span>

            <div className="space-y-3">
              {certificationsData.map((cert) => (
                <div key={cert.id} className="p-4 rounded-xl glass-monolith space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] block">
                    {cert.issuer}
                  </span>
                  <h4 className="font-heading font-bold text-sm text-[#F5F0E6]">
                    {cert.title}
                  </h4>
                  <p className="font-sans text-xs text-[#CBD5E1]">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { projectsData } from "@/data/projects";
import { githubReposData } from "@/data/githubRepos";
import { experimentsData } from "@/data/experiments";
import { siteConfig } from "@/data/siteConfig";
import { RAGPipelineVisual } from "@/components/visuals/RAGPipelineVisual";
import { IDPPipelineVisual } from "@/components/visuals/IDPPipelineVisual";
import { PramaanAgenticVisual } from "@/components/visuals/PramaanAgenticVisual";
import {
  Github,
  ArrowUpRight,
  Code2,
  Eye,
  ArrowLeft,
  Search,
  X,
  FolderGit2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CategoryFilter =
  | "All"
  | "Case Studies"
  | "AI & ML"
  | "Full Stack & Web"
  | "Systems & Tools"
  | "Lab Prototypes";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedVisualSlug, setExpandedVisualSlug] = useState<string | null>(null);

  const categories: CategoryFilter[] = [
    "All",
    "Case Studies",
    "AI & ML",
    "Full Stack & Web",
    "Systems & Tools",
    "Lab Prototypes",
  ];

  const q = searchQuery.trim().toLowerCase();

  const filteredCaseStudies = useMemo(() => {
    if (selectedCategory !== "All" && selectedCategory !== "Case Studies") {
      // Allow AI & ML / Systems filters to also surface relevant flagship case studies
      if (selectedCategory === "AI & ML") {
        return projectsData.filter((p) => {
          if (!q) return true;
          return (
            p.title.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.techStack.some((t) => t.toLowerCase().includes(q))
          );
        });
      }
      return [];
    }
    return projectsData.filter((p) => {
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, q]);

  const filteredGithubRepos = useMemo(() => {
    if (selectedCategory === "Case Studies" || selectedCategory === "Lab Prototypes") {
      return [];
    }
    return githubReposData.filter((repo) => {
      const catMatch = selectedCategory === "All" || repo.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.title.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q) ||
        repo.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, q]);

  const filteredExperiments = useMemo(() => {
    if (selectedCategory !== "All" && selectedCategory !== "Lab Prototypes") return [];
    return experimentsData.filter((exp) => {
      if (!q) return true;
      return (
        exp.title.toLowerCase().includes(q) ||
        exp.description.toLowerCase().includes(q) ||
        exp.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, q]);

  const toggleVisual = (slug: string) => {
    setExpandedVisualSlug((prev) => (prev === slug ? null : slug));
  };

  const totalMatches =
    filteredCaseStudies.length + filteredGithubRepos.length + filteredExperiments.length;

  return (
    <main className="flex-1 pt-28 pb-24 bg-[#060913] text-[#F5F0E6] min-h-screen">
      {/* Low-Motion Header + Search & Category Filter */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-4 pb-10 border-b border-[rgba(34,211,238,0.16)] space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3 font-mono text-xs text-[#94A3B8]">
            <span className="text-[#22D3EE] font-semibold">// COMPLETE PROJECT DIRECTORY</span>
            <span>/</span>
            <span className="uppercase">CASE STUDIES &amp; GITHUB ARCHIVE</span>
          </div>
          <div className="flex items-center gap-5 font-mono text-xs">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#CBD5E1] hover:text-[#22D3EE] transition-colors duration-150"
            >
              <Github className="w-3.5 h-3.5" />
              <span>coder-Dharshu</span>
            </a>
            <Link
              href="/#works"
              className="inline-flex items-center gap-1.5 text-[#F59E0B] hover:text-[#F5F0E6] transition-colors duration-150"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>RETURN TO 3D LIVING BOOK</span>
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-[#F5F0E6]">
            All Projects &amp; GitHub Repositories
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
            A fast, low-animation index featuring full architectural case studies (including{" "}
            <strong className="text-[#F5F0E6]">NutriAudit AI</strong>), highlighted AI/web builds, and all{" "}
            {githubReposData.length + 3} public repositories from{" "}
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22D3EE] hover:underline"
            >
              github.com/coder-Dharshu
            </a>
            .
          </p>
        </div>

        {/* Instant Filter Tabs & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3.5 py-2 rounded font-mono text-xs uppercase tracking-wider transition-colors duration-150 cursor-pointer border",
                    isActive
                      ? "bg-[#22D3EE] text-[#060913] border-[#22D3EE] font-bold"
                      : "bg-[#0D1528] text-[#94A3B8] hover:text-[#F5F0E6] border-[rgba(34,211,238,0.18)] hover:border-[#22D3EE]"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, repo, stack..."
              aria-label="Search all projects"
              className="w-full pl-9 pr-8 py-2 rounded bg-[#0D1528] border border-[rgba(34,211,238,0.2)] text-sm text-[#F5F0E6] placeholder:text-[#64748B] focus:outline-none focus:border-[#22D3EE] font-sans"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F5F0E6] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="font-mono text-xs text-[#94A3B8]">
          SHOWING {totalMatches} {totalMatches === 1 ? "PROJECT" : "PROJECTS"}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-10 space-y-14">
        {totalMatches === 0 && (
          <div className="p-10 rounded-lg bg-[#0D1528] border border-[rgba(34,211,238,0.16)] text-center space-y-3">
            <p className="font-sans text-sm text-[#CBD5E1]">
              No projects matched &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded bg-[#22D3EE] text-[#060913] font-mono text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Section 1: Architectural Case Studies (RAG, IDP, PRAMAAN, NutriAudit AI) */}
        {filteredCaseStudies.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center justify-between font-mono text-xs text-[#22D3EE] border-b border-[rgba(245,240,230,0.08)] pb-2">
              <span className="font-semibold uppercase">
                Architectural Case Studies ({filteredCaseStudies.length})
              </span>
              <span className="text-[#94A3B8]">DEEP-DIVE SYSTEMS</span>
            </div>

            <div className="space-y-6">
              {filteredCaseStudies.map((project, idx) => {
                const isVisualOpen = expandedVisualSlug === project.slug;
                const num = `0${idx + 1}`;
                const hasInteractiveVisual =
                  project.slug === "end-to-end-rag-document-intelligence" ||
                  project.slug === "intelligent-document-processing-platform" ||
                  project.slug === "pramaan-agentic-ai-legal-assistant";

                return (
                  <article
                    key={project.slug}
                    className="p-6 sm:p-8 rounded-lg bg-[#0D1528]/85 border border-[rgba(34,211,238,0.18)] hover:border-[rgba(34,211,238,0.45)] transition-colors duration-150 space-y-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs border-b border-[rgba(245,240,230,0.08)] pb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-[#22D3EE] font-bold">{num}</span>
                        <span className="text-[#475569]">/</span>
                        <span className="text-[#F59E0B] uppercase font-semibold">{project.category}</span>
                        <span className="text-[#475569]">/</span>
                        <span className="text-[#94A3B8]">{project.period || "2024"}</span>
                        {project.featured && (
                          <span className="px-2 py-0.5 rounded bg-[#22D3EE]/15 text-[#22D3EE] text-[10px] font-bold">
                            IN 3D BOOK
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#CBD5E1] hover:text-[#F59E0B] transition-colors duration-150 inline-flex items-center gap-1.5"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>SOURCE</span>
                          </a>
                        )}
                        {hasInteractiveVisual && (
                          <button
                            type="button"
                            onClick={() => toggleVisual(project.slug)}
                            className="text-[#22D3EE] hover:text-[#F5F0E6] transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            {isVisualOpen ? (
                              <>
                                <Code2 className="w-3.5 h-3.5" />
                                <span>HIDE PIPELINE</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>INSPECT PIPELINE</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-8 space-y-4">
                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F5F0E6] tracking-tight">
                          {project.title}
                        </h2>
                        <p className="font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                          {project.tagline}.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          <div className="p-4 rounded bg-[#060913]/70 border border-[rgba(245,240,230,0.08)] space-y-1">
                            <span className="font-mono text-[11px] text-[#F59E0B] uppercase block">
                              Problem Addressed
                            </span>
                            <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                              {project.summary.problemSolved}
                            </p>
                          </div>
                          <div className="p-4 rounded bg-[#060913]/70 border border-[rgba(245,240,230,0.08)] space-y-1">
                            <span className="font-mono text-[11px] text-[#22D3EE] uppercase block">
                              Architecture Built
                            </span>
                            <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                              {project.summary.myImplementation}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between space-y-4 bg-[#060913]/65 p-5 rounded border border-[rgba(245,240,230,0.08)]">
                        <div className="space-y-2">
                          <span className="font-mono text-[11px] text-[#94A3B8] uppercase block">
                            Tech Stack
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#0D1528] border border-[rgba(34,211,238,0.18)] text-[#CBD5E1]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <Link
                          href={`/projects/${project.slug}`}
                          className="w-full inline-flex items-center justify-center gap-2 rounded font-mono text-xs font-bold px-4 py-2.5 bg-[#22D3EE] text-[#060913] hover:bg-[#38BDF8] transition-colors duration-150"
                        >
                          <span>OPEN CASE STUDY</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {isVisualOpen && hasInteractiveVisual && (
                      <div className="pt-4 border-t border-[rgba(34,211,238,0.16)] space-y-3">
                        <div className="flex items-center justify-between font-mono text-xs text-[#22D3EE]">
                          <span>PIPELINE EXECUTION FLOW</span>
                          <button
                            type="button"
                            onClick={() => setExpandedVisualSlug(null)}
                            className="text-[#94A3B8] hover:text-[#F5F0E6] underline cursor-pointer"
                          >
                            Close
                          </button>
                        </div>
                        {project.slug === "end-to-end-rag-document-intelligence" && <RAGPipelineVisual />}
                        {project.slug === "intelligent-document-processing-platform" && <IDPPipelineVisual />}
                        {project.slug === "pramaan-agentic-ai-legal-assistant" && <PramaanAgenticVisual />}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Section 2: All GitHub Repositories from github.com/coder-Dharshu */}
        {filteredGithubRepos.length > 0 && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#F59E0B] border-b border-[rgba(245,240,230,0.08)] pb-2">
              <span className="font-semibold uppercase flex items-center gap-2">
                <FolderGit2 className="w-4 h-4" />
                <span>GitHub Repositories — coder-Dharshu ({filteredGithubRepos.length})</span>
              </span>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#22D3EE] hover:underline"
              >
                Open GitHub Profile →
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGithubRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "p-5 rounded-lg bg-[#0D1528]/85 border transition-colors duration-150 flex flex-col justify-between space-y-4 group",
                    repo.highlighted
                      ? "border-[rgba(245,158,11,0.38)] hover:border-[#F59E0B]"
                      : "border-[rgba(34,211,238,0.16)] hover:border-[#22D3EE]"
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-[#22D3EE] font-semibold uppercase">
                        {repo.category}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#060913] text-[#CBD5E1] border border-[rgba(245,240,230,0.1)]">
                        {repo.language}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading font-bold text-base text-[#F5F0E6] group-hover:text-[#22D3EE] transition-colors duration-150">
                        {repo.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#22D3EE] shrink-0 mt-0.5 transition-colors duration-150" />
                    </div>

                    <p className="font-sans text-xs text-[#94A3B8] leading-relaxed">
                      {repo.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[rgba(245,240,230,0.08)] font-mono text-[11px] text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1.5 text-[#CBD5E1]">
                      <Github className="w-3.5 h-3.5" />
                      <span>{repo.name}</span>
                    </span>
                    <span>Updated {repo.updatedAt}</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Section 3: R&D Lab Prototypes */}
        {filteredExperiments.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between font-mono text-xs text-[#10B981] border-b border-[rgba(245,240,230,0.08)] pb-2">
              <span className="font-semibold uppercase">
                R&amp;D Lab Prototypes ({filteredExperiments.length})
              </span>
              <Link href="/experiments" className="text-[#94A3B8] hover:text-[#F5F0E6]">
                Dedicated Labs View →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {filteredExperiments.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="p-6 rounded-lg bg-[#0D1528]/85 border border-[rgba(16,185,129,0.22)] hover:border-[rgba(16,185,129,0.5)] transition-colors duration-150 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#22D3EE] font-bold">LAB-0{idx + 1}</span>
                      <span className="px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981] uppercase">
                        {exp.status}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-[#F5F0E6]">
                      {exp.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      {exp.description}
                    </p>
                    <p className="font-sans text-xs text-[#94A3B8] border-l-2 border-[#F59E0B] pl-3">
                      {exp.findings}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[rgba(245,240,230,0.08)]">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#060913]/85 text-[#94A3B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {exp.githubUrl && (
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#22D3EE] hover:text-[#F5F0E6] transition-colors duration-150"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

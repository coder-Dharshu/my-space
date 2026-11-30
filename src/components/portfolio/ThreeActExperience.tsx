"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectInspectorModal } from "./ProjectInspectorModal";
import { cn } from "@/lib/utils";

const PortfolioSceneCanvas = dynamic(
  () =>
    import("@/components/three/PortfolioSceneCanvas").then(
      (mod) => mod.PortfolioSceneCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, rgba(34,211,238,0.12), transparent 45%), linear-gradient(180deg, #060913 0%, #0D1528 100%)",
        }}
      />
    ),
  }
);
import { siteConfig } from "@/data/siteConfig";
import { projectsData, Project } from "@/data/projects";
import { experienceData } from "@/data/experience";
import { educationData, certificationsData } from "@/data/education";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Eye,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export type ActStage = "home" | "works" | "expertise" | "about" | "contact";

function getStageFromProgress(p: number): ActStage {
  if (p < 0.24) return "home";
  if (p < 0.56) return "works";
  if (p < 0.74) return "expertise";
  if (p < 0.88) return "about";
  return "contact";
}

export function ThreeActExperience() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null);
  const lastTouchYRef = useRef<number | null>(null);

  // Chain mobile touch scroll from fixed card containers to the window scroll runway
  // so users never get stuck inside Works/Expertise/About when swiping past the card bounds.
  const handleCardTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      lastTouchYRef.current = e.touches[0].clientY;
    }
  }, []);

  const handleCardTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0 || lastTouchYRef.current === null) return;
    const el = e.currentTarget;
    const currentY = e.touches[0].clientY;
    const deltaY = lastTouchYRef.current - currentY;
    lastTouchYRef.current = currentY;

    const canScrollInternally = el.scrollHeight > el.clientHeight + 2;
    const atTop = el.scrollTop <= 1;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;

    if (!canScrollInternally || (deltaY > 0 && atBottom) || (deltaY < 0 && atTop)) {
      window.scrollBy(0, deltaY);
    }
  }, []);

  const handleCardWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const canScrollInternally = el.scrollHeight > el.clientHeight + 2;
    const atTop = el.scrollTop <= 1;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;

    if (!canScrollInternally || (e.deltaY > 0 && atBottom) || (e.deltaY < 0 && atTop)) {
      window.scrollBy(0, e.deltaY);
    }
  }, []);

  const [activeStage, setActiveStage] = useState<ActStage>("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Contact form & email copy state
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Smooth GSAP scroll glide to target progress (0..1) so book opening & dives play smoothly
  const scrollToProgress = useCallback(
    (targetProgress: number) => {
      const el = runwayRef.current;
      if (!el) return;
      const maxScroll = el.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const targetY = el.offsetTop + maxScroll * Math.max(0, Math.min(1, targetProgress));

      if (scrollTweenRef.current) {
        scrollTweenRef.current.kill();
      }

      if (reducedMotion) {
        window.scrollTo(0, targetY);
        return;
      }

      const proxy = { y: window.scrollY };
      scrollTweenRef.current = gsap.to(proxy, {
        y: targetY,
        duration: 1.05,
        ease: "power2.inOut",
        onUpdate: () => {
          window.scrollTo(0, proxy.y);
        },
        onComplete: () => {
          scrollTweenRef.current = null;
        },
      });
    },
    [reducedMotion]
  );

  // Honor prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Subtle pointer tracking for 3D book & camera parallax
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  // GSAP ScrollTrigger unified timeline driver (scrub: true -> single smooth damp in R3F!)
  useEffect(() => {
    const el = runwayRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        scrollProgressRef.current = p;

        // Broadcast raw progress to HUD (Navbar progress bar) without React re-renders
        window.dispatchEvent(
          new CustomEvent("portfolio:scroll-progress", {
            detail: { progress: p, stage: getStageFromProgress(p) },
          })
        );

        const nextStage = getStageFromProgress(p);
        setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
      },
    });

    // Kill smooth scroll tween immediately if user grabs wheel/touch
    const cancelTweenOnInput = () => {
      if (scrollTweenRef.current) {
        scrollTweenRef.current.kill();
        scrollTweenRef.current = null;
      }
    };
    window.addEventListener("wheel", cancelTweenOnInput, { passive: true });
    window.addEventListener("touchstart", cancelTweenOnInput, { passive: true });

    // Listen for navigation requests from Navbar
    const handleNavRequest = (e: Event) => {
      const custom = e as CustomEvent<{ progress: number }>;
      if (typeof custom.detail?.progress === "number") {
        scrollToProgress(custom.detail.progress);
      }
    };
    window.addEventListener("portfolio:scroll-to-progress", handleNavRequest);

    // Handle initial hash navigation (e.g. /#works, /#expertise, /#about, /#contact)
    const hash = window.location.hash.replace("#", "");
    const match = siteConfig.navItems.find((n) => n.actId === hash);
    if (match) {
      setTimeout(() => scrollToProgress(match.scrollProgress), 120);
    }

    return () => {
      trigger.kill();
      cancelTweenOnInput();
      window.removeEventListener("wheel", cancelTweenOnInput);
      window.removeEventListener("touchstart", cancelTweenOnInput);
      window.removeEventListener("portfolio:scroll-to-progress", handleNavRequest);
    };
  }, [scrollToProgress]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 350);
  };

  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 3);
  const ragProject = featuredProjects[0];
  const idpProject = featuredProjects[1];
  const pramaanProject = featuredProjects[2];

  const expertisePillars = [
    {
      num: "01",
      title: "AI/ML & RAG Architecture",
      accent: "cyan",
      metric: "94.2% Recall@5 · <220ms",
      summary:
        "Structure-preserving document chunking, hybrid Qdrant vector + BM25 search, Reciprocal Rank Fusion, BGE cross-encoder re-ranking, and Ragas CI evaluation.",
      tags: ["Qdrant", "LangChain", "BM25", "BGE-Reranker", "Ragas"],
    },
    {
      num: "02",
      title: "Stateful Agentic Systems",
      accent: "emerald",
      metric: "0.0% Hallucinated Citations",
      summary:
        "LangGraph cyclical state machines with bounded transitions, Pydantic v2 message validation, checkpointed approvals, and zero-trust citation verification.",
      tags: ["LangGraph", "Pydantic v2", "PostgreSQL", "pgvector", "Audit Gates"],
    },
    {
      num: "03",
      title: "Full-Stack & Document Intelligence",
      accent: "amber",
      metric: "100% Schema Self-Repair",
      summary:
        "Modern Next.js & TypeScript interfaces backed by asynchronous FastAPI microservices, OpenCV + PyMuPDF + Tesseract OCR routing, Celery queues, and Docker.",
      tags: ["Next.js", "FastAPI", "PyMuPDF", "OpenCV", "Redis", "Docker"],
    },
  ];

  return (
    <div ref={runwayRef} className="relative w-full min-h-[580vh] bg-[#060913]">
      {/* Unified 3D Living Book & Spatial World Canvas */}
      <PortfolioSceneCanvas
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
        onBookClick={() => scrollToProgress(0.42)}
      />

      {/* Hidden SEO & Scroll Anchor Landmarks */}
      <div id="act-home" className="absolute top-0 left-0 w-px h-px" />
      <div id="act-works" className="absolute top-[42%] left-0 w-px h-px" />
      <div id="act-expertise" className="absolute top-[65%] left-0 w-px h-px" />
      <div id="act-about" className="absolute top-[80%] left-0 w-px h-px" />
      <div id="act-contact" className="absolute top-[95%] left-0 w-px h-px" />

      {/* Fixed Interactive Viewport Stage — zero-blank crossfade layers */}
      <div className="fixed inset-0 z-10 pointer-events-none flex items-center justify-center px-3 sm:px-8 pt-[4.5rem] pb-[5.25rem] md:pb-6">
        <div className="w-full max-w-[1360px] mx-auto relative h-full">
          {/* ─────────────────────────────────────────────────────────────────
              ACT I — THE CLOSED 3D BOOK (0%–24% Scroll | Entry & Identity)
          ───────────────────────────────────────────────────────────────── */}
          <section
            aria-hidden={activeStage !== "home"}
            className={cn(
              "absolute inset-0 flex items-end lg:items-center transition-[opacity,transform,visibility] duration-300 ease-out",
              activeStage === "home"
                ? "opacity-100 translate-y-0 pointer-events-auto visible z-20"
                : "opacity-0 -translate-y-4 pointer-events-none invisible z-0"
            )}
          >
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end lg:items-center">
              {/* Mobile: compact identity card pinned at bottom, 3D book floats above */}
              {/* Desktop: left column identity, right column open for 3D book */}
              <div
                onTouchStart={handleCardTouchStart}
                onTouchMove={handleCardTouchMove}
              onWheel={handleCardWheel}
                className="lg:col-span-6 pointer-events-auto space-y-2 sm:space-y-4 glass-monolith rounded-xl p-3.5 sm:p-8 max-h-[40vh] md:max-h-[48vh] lg:max-h-[calc(100vh-6.5rem)] overflow-y-auto lg:overflow-visible touch-pan-y overscroll-y-none"
              >
                {/* Status & Location Pill */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(34,211,238,0.16)] pb-2.5 sm:pb-3.5">
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#10B981]">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse shadow-[0_0_10px_#10B981]" />
                    <span className="font-semibold uppercase tracking-wider">
                      {siteConfig.availability}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                    <MapPin className="w-3 h-3 text-[#F59E0B]" />
                    <span className="hidden sm:inline">{siteConfig.location}</span>
                    <span className="sm:hidden">Bengaluru, IN</span>
                  </div>
                </div>

                {/* Primary Identity */}
                <div className="space-y-1 sm:space-y-2">
                  <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#22D3EE] block">
                    ACT I · LIVING CODEX · VOLUME 01
                  </span>
                  <h1 className="font-heading font-black text-2xl sm:text-5xl lg:text-6xl text-[#F5F0E6] tracking-tightest leading-none">
                    {siteConfig.displayName}
                  </h1>
                  <p className="font-heading font-bold text-sm sm:text-xl text-[#F59E0B]">
                    {siteConfig.role}
                    <span className="block sm:inline font-mono text-[11px] sm:text-sm text-[#94A3B8] font-normal sm:ml-2">
                      ({siteConfig.subRoles})
                    </span>
                  </p>
                </div>

                {/* Concise About Me Summary — hidden on very small screens */}
                <p className="hidden sm:block font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {siteConfig.bio}
                </p>

                {/* Core Stack Tags — scroll-x on mobile */}
                <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto pb-0.5 sm:pb-0 no-scrollbar">
                  {siteConfig.coreStackTags.map((tag) => (
                    <span
                      key={tag}
                      className="shrink-0 px-2 py-0.5 rounded bg-[#060913]/85 border border-[rgba(34,211,238,0.22)] font-mono text-[10px] sm:text-[11px] text-[#22D3EE]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Primary Interaction Cues */}
                <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToProgress(0.42)}
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-3 rounded-md bg-gradient-to-r from-[#22D3EE] to-[#10B981] text-[#060913] font-mono text-xs font-bold hover:brightness-110 transition-all shadow-cyanGlow cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">OPEN BOOK — EXPLORE WORKS</span>
                    <span className="sm:hidden">OPEN WORKS</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToProgress(0.96)}
                    className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-3 rounded-md border border-[#F59E0B]/50 text-[#F59E0B] hover:bg-[#F59E0B]/10 font-mono text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>CONTACT</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                </div>

                {/* Scroll cue — compact on mobile */}
                <div className="pt-1 sm:pt-2 flex items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-[11px] text-[#94A3B8]">
                  <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#22D3EE] animate-bounce" />
                  <span className="hidden sm:inline">Scroll or click the 3D hardcover book to open Selected Works</span>
                  <span className="sm:hidden">Scroll or tap book to explore</span>
                </div>
              </div>

              {/* Right column deliberately kept open for the hero 3D hardcover book */}
              <div className="hidden lg:flex lg:col-span-6 justify-end items-end self-end pb-4">
                <button
                  type="button"
                  onClick={() => scrollToProgress(0.42)}
                  className="pointer-events-auto glass-hud px-4 py-2 rounded-full font-mono text-xs text-[#F5F0E6] hover:border-[#F59E0B] transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Click Cover to Open Spread</span>
                </button>
              </div>
            </div>
          </section>

          {/* ─────────────────────────────────────────────────────────────────
              ACT II — OPEN TWO-PAGE SPREAD: SELECTED WORKS (24%–56% Scroll)
          ───────────────────────────────────────────────────────────────── */}
          <section
            aria-hidden={activeStage !== "works"}
            className={cn(
              "absolute inset-0 flex items-start lg:items-center justify-center transition-[opacity,transform,visibility] duration-300 ease-out",
              activeStage === "works"
                ? "opacity-100 scale-100 translate-y-0 pointer-events-auto visible z-20"
                : "opacity-0 scale-[0.97] translate-y-3 pointer-events-none invisible z-0"
            )}
          >
            <div
              onTouchStart={handleCardTouchStart}
              onTouchMove={handleCardTouchMove}
              onWheel={handleCardWheel}
              className="w-full max-w-[1160px] mx-auto max-h-full lg:max-h-none overflow-y-auto lg:overflow-visible touch-pan-y overscroll-y-none rounded-xl"
            >
              {/* Open Ivory Two-Page Spread Overlay */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-0 rounded-xl overflow-hidden shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] border border-[#F59E0B]/40">
                {/* LEFT PAGE — SELECTED WORK 01 */}
                <div className="bg-ivory-paper text-[#0F172A] p-6 sm:p-8 flex flex-col justify-between space-y-6 lg:border-r lg:border-[#0F172A]/15 relative">
                  {/* Subtle Spine Crease Gradient */}
                  <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0F172A]/10 to-transparent" />

                  <div className="space-y-5 relative z-10">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#475569] border-b border-[#0F172A]/12 pb-3">
                      <span className="font-bold text-[#0F172A]">ACT II · SELECTED WORKS</span>
                      <span className="text-[#0E7490] font-semibold">FOLIO 01 / 03</span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
                        Engineered AI Systems
                      </h2>
                      <p className="font-sans text-xs sm:text-sm text-[#475569]">
                        Open any entry below to inspect live architecture pipelines, workflow graphs, and source repositories.
                      </p>
                    </div>

                    {/* Project 01 Card */}
                    <div className="p-5 rounded-lg bg-white/80 border border-[#0F172A]/12 hover:border-[#0891B2] hover:shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-all space-y-3.5 group">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-[#0E7490]">
                          01 — {ragProject.period} · {ragProject.category.toUpperCase()}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#10B981]/15 text-[#047857] font-semibold">
                          94.2% Recall@5
                        </span>
                      </div>

                      <h3 className="font-heading font-black text-xl text-[#0F172A] group-hover:text-[#0E7490] transition-colors">
                        {ragProject.title}
                      </h3>

                      <p className="font-sans text-xs sm:text-sm text-[#334155] leading-relaxed">
                        {ragProject.tagline}.
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {ragProject.techStack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-[#0F172A]/5 border border-[#0F172A]/10 font-mono text-[11px] text-[#0F172A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(ragProject)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[#0F172A] text-[#F5F0E6] hover:bg-[#0E7490] font-mono text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>INSPECT ARCHITECTURE</span>
                        </button>

                        {ragProject.githubUrl && (
                          <a
                            href={ragProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-[#0F172A]/25 text-[#0F172A] hover:border-[#0F172A] font-mono text-xs font-semibold transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GITHUB</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#0F172A]/12 flex items-center justify-between font-mono text-xs text-[#475569] relative z-10">
                    <span>Scroll deeper to dive inside the pages</span>
                    <button
                      type="button"
                      onClick={() => scrollToProgress(0.64)}
                      className="text-[#0E7490] hover:text-[#0F172A] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>DIVE INSIDE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* RIGHT PAGE — PROJECTS 02 & 03 + ARCHIVE */}
                <div className="bg-ivory-paper text-[#0F172A] p-6 sm:p-8 flex flex-col justify-between space-y-4 relative">
                  <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0F172A]/10 to-transparent" />

                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#475569] border-b border-[#0F172A]/12 pb-3">
                      <span className="font-semibold text-[#D97706]">FOLIO 02 / ARCHIVE</span>
                      <Link
                        href="/projects"
                        className="text-[#0F172A] hover:text-[#0E7490] font-semibold inline-flex items-center gap-1"
                      >
                        <span>FULL ARCHIVE</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>

                    {/* Project 02 — IDP */}
                    <div className="p-4 sm:p-5 rounded-lg bg-white/80 border border-[#0F172A]/12 hover:border-[#D97706] hover:shadow-[0_0_24px_rgba(245,158,11,0.2)] transition-all space-y-2.5 group">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-[#B45309]">
                          02 — {idpProject.period} · {idpProject.category.toUpperCase()}
                        </span>
                        <span className="text-[#475569]">99.8% Schema Pass</span>
                      </div>

                      <h3 className="font-heading font-black text-lg text-[#0F172A] group-hover:text-[#B45309] transition-colors">
                        {idpProject.title}
                      </h3>

                      <p className="font-sans text-xs text-[#334155] leading-relaxed">
                        {idpProject.tagline}.
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {idpProject.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-[#0F172A]/5 font-mono text-[11px] text-[#0F172A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(idpProject)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0F172A] text-[#F5F0E6] hover:bg-[#B45309] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          <span>INSPECT</span>
                        </button>
                        {idpProject.githubUrl && (
                          <a
                            href={idpProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#0F172A]/25 text-[#0F172A] hover:border-[#0F172A] font-mono text-[11px] font-semibold transition-colors"
                          >
                            <Github className="w-3 h-3" />
                            <span>CODE</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Project 03 — PRAMAAN */}
                    <div className="p-4 sm:p-5 rounded-lg bg-white/80 border border-[#0F172A]/12 hover:border-[#059669] hover:shadow-[0_0_24px_rgba(16,185,129,0.2)] transition-all space-y-2.5 group">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-[#047857]">
                          03 — {pramaanProject.period} · {pramaanProject.category.toUpperCase()}
                        </span>
                        <span className="text-[#475569]">0.0% Hallucination</span>
                      </div>

                      <h3 className="font-heading font-black text-lg text-[#0F172A] group-hover:text-[#047857] transition-colors">
                        {pramaanProject.title}
                      </h3>

                      <p className="font-sans text-xs text-[#334155] leading-relaxed">
                        {pramaanProject.tagline}.
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {pramaanProject.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-[#0F172A]/5 font-mono text-[11px] text-[#0F172A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(pramaanProject)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0F172A] text-[#F5F0E6] hover:bg-[#047857] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          <span>INSPECT</span>
                        </button>
                        {pramaanProject.githubUrl && (
                          <a
                            href={pramaanProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#0F172A]/25 text-[#0F172A] hover:border-[#0F172A] font-mono text-[11px] font-semibold transition-colors"
                          >
                            <Github className="w-3 h-3" />
                            <span>CODE</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#0F172A]/12 flex flex-wrap items-center justify-between gap-2 font-mono text-xs relative z-10">
                    <span className="text-[#475569] text-[11px]">
                      Top 3 Flagship Architectures
                    </span>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#0F172A] text-[#F5F0E6] hover:bg-[#0E7490] font-bold transition-colors"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                      <span>VIEW ALL PROJECTS</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ─────────────────────────────────────────────────────────────────
              ACT III-A — INSIDE THE 3D WORLD: EXPERTISE MONOLITHS (56%–74%)
          ───────────────────────────────────────────────────────────────── */}
          <section
            aria-hidden={activeStage !== "expertise"}
            className={cn(
              "absolute inset-0 flex items-start lg:items-center justify-center transition-[opacity,transform,visibility] duration-300 ease-out",
              activeStage === "expertise"
                ? "opacity-100 scale-100 translate-y-0 pointer-events-auto visible z-20"
                : "opacity-0 scale-[0.97] translate-y-3 pointer-events-none invisible z-0"
            )}
          >
            <div
              onTouchStart={handleCardTouchStart}
              onTouchMove={handleCardTouchMove}
              onWheel={handleCardWheel}
              className="w-full space-y-5 sm:space-y-6 max-h-full lg:max-h-none overflow-y-auto lg:overflow-visible touch-pan-y overscroll-y-none pt-1"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[rgba(34,211,238,0.2)] pb-4">
                <div>
                  <span className="font-mono text-xs text-[#22D3EE] uppercase tracking-widest block mb-1">
                    ACT III · SPATIAL CORRIDOR · EXPERTISE
                  </span>
                  <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#F5F0E6] tracking-tight">
                    Engineering Pillars
                  </h2>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  <Link
                    href="/expertise"
                    className="px-3.5 py-2 rounded glass-hud text-[#F5F0E6] hover:border-[#22D3EE] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>FULL SPECIFICATIONS</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#22D3EE]" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {expertisePillars.map((pillar) => {
                  const accentText =
                    pillar.accent === "cyan"
                      ? "text-[#22D3EE]"
                      : pillar.accent === "emerald"
                        ? "text-[#10B981]"
                        : "text-[#F59E0B]";
                  const accentBorder =
                    pillar.accent === "cyan"
                      ? "hover:border-[#22D3EE]"
                      : pillar.accent === "emerald"
                        ? "hover:border-[#10B981]"
                        : "hover:border-[#F59E0B]";

                  return (
                    <div
                      key={pillar.num}
                      className={`glass-monolith rounded-xl p-6 space-y-4 transition-all ${accentBorder} flex flex-col justify-between`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className={`font-bold ${accentText}`}>[{pillar.num}]</span>
                          <span className="text-[#94A3B8] text-[11px]">{pillar.metric}</span>
                        </div>
                        <h3 className="font-heading font-bold text-xl text-[#F5F0E6]">
                          {pillar.title}
                        </h3>
                        <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                          {pillar.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[rgba(245,240,230,0.08)]">
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-[#060913]/85 border border-[rgba(245,240,230,0.1)] font-mono text-[11px] text-[#CBD5E1]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => scrollToProgress(0.80)}
                  className="glass-hud px-4 py-2 rounded-full font-mono text-xs text-[#CBD5E1] hover:text-[#22D3EE] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue Deeper: Credentials &amp; Archive</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[#22D3EE]" />
                </button>
              </div>
            </div>
          </section>

          {/* ─────────────────────────────────────────────────────────────────
              ACT III-B — DEEPER INSIDE: ABOUT & CREDENTIALS (74%–88%)
          ───────────────────────────────────────────────────────────────── */}
          <section
            aria-hidden={activeStage !== "about"}
            className={cn(
              "absolute inset-0 flex items-start lg:items-center justify-center transition-[opacity,transform,visibility] duration-300 ease-out",
              activeStage === "about"
                ? "opacity-100 scale-100 translate-y-0 pointer-events-auto visible z-20"
                : "opacity-0 scale-[0.97] translate-y-3 pointer-events-none invisible z-0"
            )}
          >
            <div
              onTouchStart={handleCardTouchStart}
              onTouchMove={handleCardTouchMove}
              onWheel={handleCardWheel}
              className="w-full space-y-5 sm:space-y-6 max-h-full lg:max-h-none overflow-y-auto lg:overflow-visible touch-pan-y overscroll-y-none pt-1"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[rgba(34,211,238,0.2)] pb-4">
                <div>
                  <span className="font-mono text-xs text-[#10B981] uppercase tracking-widest block mb-1">
                    ACT III · DEPTH LAYER · CREDENTIALS &amp; LABS
                  </span>
                  <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#F5F0E6] tracking-tight">
                    Background &amp; R&amp;D Archive
                  </h2>
                </div>
                <Link
                  href="/about"
                  className="px-3.5 py-2 rounded glass-hud font-mono text-xs text-[#F5F0E6] hover:border-[#10B981] transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <span>FULL BIO &amp; CREDENTIALS</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#10B981]" />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Left: Experience, Education, Certifications */}
                <div className="lg:col-span-7 space-y-4">
                  {experienceData.map((exp) => (
                    <div key={exp.id} className="glass-monolith rounded-xl p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B] block">
                            INDUSTRY EXPERIENCE
                          </span>
                          <h3 className="font-heading font-bold text-lg text-[#F5F0E6]">
                            {exp.role} · {exp.organization}
                          </h3>
                        </div>
                        <span className="font-mono text-xs text-[#94A3B8]">{exp.period}</span>
                      </div>
                      <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-[#060913]/85 font-mono text-[11px] text-[#22D3EE]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {educationData.map((edu) => (
                      <div key={edu.id} className="glass-monolith rounded-xl p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-[#22D3EE]">EDUCATION</span>
                          {edu.cgpa && (
                            <span className="px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] font-mono text-[11px] font-bold">
                              CGPA {edu.cgpa}
                            </span>
                          )}
                        </div>
                        <h4 className="font-heading font-bold text-sm text-[#F5F0E6]">
                          {edu.degree}
                        </h4>
                        <p className="font-mono text-xs text-[#94A3B8]">
                          {edu.institution} · {edu.location}
                        </p>
                      </div>
                    ))}

                    <div className="glass-monolith rounded-xl p-5 space-y-2.5">
                      <span className="font-mono text-[11px] text-[#F59E0B] block">
                        CERTIFICATIONS
                      </span>
                      <ul className="space-y-1.5 font-sans text-xs text-[#CBD5E1]">
                        {certificationsData.map((c) => (
                          <li key={c.id} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{c.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Right: Clean All-Projects & Archive Directory Portal */}
                <div className="lg:col-span-5 glass-monolith rounded-xl p-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[rgba(245,240,230,0.1)] pb-3">
                      <span className="font-mono text-xs text-[#22D3EE] flex items-center gap-1.5 font-semibold">
                        <FolderGit2 className="w-4 h-4" />
                        <span>COMPLETE ARCHIVE</span>
                      </span>
                      <span className="font-mono text-[10px] text-[#10B981] uppercase">
                        FAST LOW-MOTION VIEW
                      </span>
                    </div>

                    <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                      Browse the full directory of production builds, R&amp;D prototypes, and technical architecture notes in a clean, distraction-free index.
                    </p>

                    <div className="space-y-2.5 pt-1">
                      <Link
                        href="/projects"
                        className="w-full p-3.5 rounded-lg bg-[#22D3EE] text-[#060913] hover:bg-[#38BDF8] font-mono text-xs font-bold flex items-center justify-between transition-colors"
                      >
                        <span>VIEW ALL PROJECTS &amp; PROTOTYPES</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/writing"
                        className="w-full p-3 rounded-lg bg-[#060913]/80 border border-[rgba(245,240,230,0.12)] hover:border-[#F59E0B] text-[#CBD5E1] hover:text-[#F5F0E6] font-mono text-xs flex items-center justify-between transition-colors"
                      >
                        <span>TECHNICAL ESSAYS &amp; BENCHMARKS</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                      </Link>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[rgba(245,240,230,0.08)] flex items-center justify-between font-mono text-xs">
                    <Link href="/about" className="text-[#CBD5E1] hover:text-[#22D3EE]">
                      Full Bio →
                    </Link>
                    <button
                      type="button"
                      onClick={() => scrollToProgress(0.96)}
                      className="text-[#F59E0B] font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Contact Stage</span>
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ─────────────────────────────────────────────────────────────────
              ACT III-C — FOCAL FINALE: CONTACT & HIRE ME (88%–100% Scroll)
          ───────────────────────────────────────────────────────────────── */}
          <section
            aria-hidden={activeStage !== "contact"}
            className={cn(
              "absolute inset-0 flex items-start lg:items-center justify-center transition-[opacity,transform,visibility] duration-300 ease-out",
              activeStage === "contact"
                ? "opacity-100 scale-100 translate-y-0 pointer-events-auto visible z-20"
                : "opacity-0 scale-[0.97] translate-y-3 pointer-events-none invisible z-0"
            )}
          >
            <div
              onTouchStart={handleCardTouchStart}
              onTouchMove={handleCardTouchMove}
              onWheel={handleCardWheel}
              className="w-full max-w-[1060px] mx-auto max-h-full lg:max-h-none overflow-y-auto lg:overflow-visible touch-pan-y overscroll-y-none pt-1"
            >
              <div className="glass-monolith rounded-2xl p-6 sm:p-10 space-y-6 border border-[#22D3EE]/30 shadow-[0_0_60px_rgba(34,211,238,0.14)]">
                {/* Top Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[rgba(245,240,230,0.1)] pb-5">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-[#10B981]">
                      <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                      <span>{siteConfig.availability} · {siteConfig.location}</span>
                    </div>
                    <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#F5F0E6] tracking-tight">
                      Let&rsquo;s Connect.
                    </h2>
                    <p className="font-sans text-sm text-[#CBD5E1] max-w-xl">
                      Open to AI/ML Engineer, Full Stack AI Engineer, Software Engineer, and Full Stack Developer roles.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToProgress(0)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-[rgba(245,240,230,0.18)] text-[#CBD5E1] hover:border-[#F59E0B] hover:text-[#F59E0B] font-mono text-xs transition-colors self-start md:self-auto cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>BACK TO BOOK COVER</span>
                  </button>
                </div>

                {/* Contact Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Direct Channels */}
                  <div className="lg:col-span-5 space-y-3">
                    {/* Email */}
                    <div className="p-4 rounded-xl bg-[#060913]/80 border border-[rgba(34,211,238,0.2)] space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#94A3B8]">
                        <span>DIRECT EMAIL</span>
                        <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
                      </div>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-mono text-sm font-semibold text-[#F5F0E6] hover:text-[#22D3EE] transition-colors block break-all"
                      >
                        {siteConfig.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#FBBF24] cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#10B981]" />
                            <span className="text-[#10B981]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* GitHub & LinkedIn */}
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={siteConfig.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-xl bg-[#060913]/80 border border-[rgba(245,240,230,0.12)] hover:border-[#F59E0B] transition-colors group space-y-2"
                      >
                        <div className="flex items-center justify-between text-[#94A3B8]">
                          <Github className="w-4 h-4 text-[#F5F0E6]" />
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#F59E0B]" />
                        </div>
                        <div>
                          <div className="font-heading font-bold text-sm text-[#F5F0E6]">GitHub</div>
                          <div className="font-mono text-[11px] text-[#94A3B8] truncate">
                            coder-Dharshu
                          </div>
                        </div>
                      </a>

                      <a
                        href={siteConfig.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-xl bg-[#060913]/80 border border-[rgba(245,240,230,0.12)] hover:border-[#22D3EE] transition-colors group space-y-2"
                      >
                        <div className="flex items-center justify-between text-[#94A3B8]">
                          <Linkedin className="w-4 h-4 text-[#F5F0E6]" />
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#22D3EE]" />
                        </div>
                        <div>
                          <div className="font-heading font-bold text-sm text-[#F5F0E6]">LinkedIn</div>
                          <div className="font-mono text-[11px] text-[#94A3B8] truncate">
                            in/dharshang
                          </div>
                        </div>
                      </a>
                    </div>

                    {/* Quick Full Page Links */}
                    <div className="flex flex-wrap gap-3 pt-1 font-mono text-[11px] text-[#94A3B8]">
                      <Link href="/projects" className="hover:text-[#22D3EE]">
                        All Projects →
                      </Link>
                      <Link href="/about" className="hover:text-[#22D3EE]">
                        Full Bio →
                      </Link>
                      <Link href="/contact" className="hover:text-[#22D3EE]">
                        Contact Page →
                      </Link>
                    </div>
                  </div>

                  {/* Simple Direct Message Form */}
                  <div className="lg:col-span-7">
                    {isSubmitted ? (
                      <div className="p-6 rounded-xl bg-[#060913]/80 border border-[#10B981]/40 space-y-3">
                        <div className="flex items-center gap-2 font-mono text-xs text-[#10B981]">
                          <Check className="w-4 h-4" />
                          <span className="font-bold">Message sent</span>
                        </div>
                        <h3 className="font-heading font-bold text-lg text-[#F5F0E6]">
                          Thanks for reaching out, {formState.name}!
                        </h3>
                        <p className="font-sans text-sm text-[#CBD5E1]">
                          For immediate conversations, feel free to email{" "}
                          <a href={`mailto:${siteConfig.email}`} className="text-[#22D3EE] underline">
                            {siteConfig.email}
                          </a>{" "}
                          directly.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setIsSubmitted(false);
                            setFormState({ name: "", email: "", message: "" });
                          }}
                          className="font-mono text-xs text-[#F59E0B] underline cursor-pointer"
                        >
                          Send another message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-3.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <input
                            type="text"
                            required
                            placeholder="Your name"
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg bg-[#060913]/85 border border-[rgba(245,240,230,0.16)] text-[#F5F0E6] placeholder:text-[#64748B] text-sm focus:outline-none focus:border-[#22D3EE]"
                          />
                          <input
                            type="email"
                            required
                            placeholder="Your email"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-lg bg-[#060913]/85 border border-[rgba(245,240,230,0.16)] text-[#F5F0E6] placeholder:text-[#64748B] text-sm focus:outline-none focus:border-[#22D3EE]"
                          />
                        </div>
                        <textarea
                          required
                          rows={3}
                          placeholder="Write a quick message..."
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#060913]/85 border border-[rgba(245,240,230,0.16)] text-[#F5F0E6] placeholder:text-[#64748B] text-sm focus:outline-none focus:border-[#22D3EE] resize-none"
                        />
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#22D3EE] to-[#10B981] text-[#060913] font-mono text-xs font-bold hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{isSubmitting ? "SENDING..." : "SEND MESSAGE"}</span>
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Sleek Mobile Bottom Act Switcher Bar (Thumb-Friendly Navigation) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 pb-safe-nav">
        <nav
          aria-label="Mobile Act Navigation"
          className="mx-3 mb-2 glass-hud rounded-full px-1.5 py-1.5 flex items-center justify-between gap-0.5 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
        >
          {siteConfig.navItems.map((item) => {
            const isActive = activeStage === item.actId;
            const shortLabel =
              item.label === "EXPERTISE"
                ? "SKILLS"
                : item.label === "CONTACT"
                  ? "HIRE"
                  : item.label;
            return (
              <button
                key={item.actId}
                type="button"
                onClick={() => scrollToProgress(item.scrollProgress)}
                className={cn(
                  "flex-1 py-2 rounded-full font-mono text-[9px] tracking-wider uppercase transition-all cursor-pointer leading-tight",
                  isActive
                    ? "bg-[#22D3EE] text-[#060913] font-bold shadow-[0_0_12px_rgba(34,211,238,0.5)]"
                    : "text-[#CBD5E1] hover:text-[#F5F0E6]"
                )}
              >
                {shortLabel}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Interactive Project Deep-Dive Modal */}
      <ProjectInspectorModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import type { ActStage } from "@/components/portfolio/ThreeActExperience";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAct, setActiveAct] = useState<ActStage>("home");
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }
      return;
    }

    const handleProgress = (e: Event) => {
      const custom = e as CustomEvent<{ progress: number; stage: ActStage }>;
      const p = custom.detail?.progress ?? 0;
      const stage = custom.detail?.stage ?? "home";
      const navHighlight: ActStage =
        stage === "opening" ? "works" : stage === "diving" ? "expertise" : stage;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, Math.min(1, p))})`;
      }
      setActiveAct((prev) => (prev === navHighlight ? prev : navHighlight));
    };

    window.addEventListener("portfolio:scroll-progress", handleProgress);
    return () => window.removeEventListener("portfolio:scroll-progress", handleProgress);
  }, [isHome]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    actId: string,
    scrollProgress: number
  ) => {
    if (isHome) {
      e.preventDefault();
      setMobileMenuOpen(false);
      window.dispatchEvent(
        new CustomEvent("portfolio:scroll-to-progress", {
          detail: { progress: scrollProgress },
        })
      );
    } else {
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#060913]/75 backdrop-blur-md border-b border-[rgba(34,211,238,0.16)]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Left: Monospace Identity */}
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "home", 0)}
          className="font-mono text-xs uppercase tracking-widest text-[#F5F0E6] font-semibold hover:text-[#22D3EE] transition-colors flex items-center gap-2"
        >
          <span>{siteConfig.displayName}</span>
          <span className="text-[#94A3B8] font-normal hidden sm:inline">
            / AI·ML &amp; FULL STACK
          </span>
        </Link>

        {/* Center: Subtle Availability Telemetry */}
        <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-[#94A3B8] tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse shadow-[0_0_8px_#10B981]" />
          <span className="text-[#CBD5E1]">AVAILABLE FOR ROLES</span>
          <span className="text-[#475569]">·</span>
          <span>BENGALURU</span>
        </div>

        {/* Right: Act / Route Navigation */}
        <nav className="hidden md:flex items-center gap-7 font-mono text-xs tracking-widest uppercase">
          {siteConfig.navItems.map((item) => {
            const isActive = isHome
              ? activeAct === item.actId
              : item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(item.href + "/");

            const targetHref = item.actId === "home" ? "/" : `/#${item.actId}`;

            return (
              <Link
                key={item.actId}
                href={targetHref}
                onClick={(e) => handleNavClick(e, item.actId, item.scrollProgress)}
                className={cn(
                  "transition-colors relative py-1",
                  isActive
                    ? "text-[#22D3EE] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gradient-to-r after:from-[#22D3EE] after:to-[#F59E0B]"
                    : "text-[#94A3B8] hover:text-[#F5F0E6]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#F5F0E6] hover:text-[#22D3EE] transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll-Depth Progress Indicator (Home 3D Timeline) */}
      <div className="h-[2px] w-full bg-[rgba(245,240,230,0.06)] overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#22D3EE] via-[#10B981] to-[#F59E0B] transition-transform duration-75"
          style={{ transform: isHome ? "scaleX(0.02)" : "scaleX(0)" }}
        />
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b border-[rgba(34,211,238,0.2)] bg-[#060913]/95 backdrop-blur-xl px-6 py-6"
          >
            <div className="flex flex-col gap-5 font-mono text-xs tracking-widest uppercase">
              <span className="text-[10px] text-[#22D3EE] pb-2 border-b border-[rgba(245,240,230,0.08)]">
                // NAVIGATION TIMELINE
              </span>
              {siteConfig.navItems.map((item, idx) => {
                const isActive = isHome
                  ? activeAct === item.actId
                  : pathname === item.href;
                const targetHref = item.actId === "home" ? "/" : `/#${item.actId}`;

                return (
                  <Link
                    key={item.actId}
                    href={targetHref}
                    onClick={(e) => handleNavClick(e, item.actId, item.scrollProgress)}
                    className={cn(
                      "flex items-center justify-between text-base font-heading font-bold tracking-tight py-1 transition-colors",
                      isActive ? "text-[#22D3EE]" : "text-[#CBD5E1] hover:text-[#F5F0E6]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#F59E0B]">0{idx + 1}</span>
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-[rgba(245,240,230,0.08)] flex items-center gap-6 text-[#94A3B8]">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs hover:text-[#22D3EE]"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs hover:text-[#22D3EE]"
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

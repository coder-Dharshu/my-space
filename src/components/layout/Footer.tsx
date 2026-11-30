"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { Github, Linkedin, ArrowUp, ArrowUpRight, Mail } from "lucide-react";

export function Footer() {
  const pathname = usePathname();

  // On the 3D Living Book homepage, Contact & Finale live inside Act III's focal chamber
  if (pathname === "/") {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[rgba(34,211,238,0.16)] bg-[#060913] text-[#F5F0E6] select-none relative z-10">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[rgba(245,240,230,0.08)]">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#22D3EE] font-bold">[01]</span>
              <span className="font-heading font-extrabold text-base tracking-tight text-[#F5F0E6]">
                {siteConfig.displayName}
              </span>
              <span className="text-[rgba(245,240,230,0.2)]">|</span>
              <span className="font-mono text-xs text-[#F59E0B]">{siteConfig.role}</span>
            </div>

            <p className="font-heading text-lg sm:text-xl font-bold text-[#F5F0E6] tracking-tight">
              IDEAS INTO INTELLIGENCE.<br />
              <span className="text-[#22D3EE]">INTELLIGENCE INTO SYSTEMS.</span>
            </p>

            <p className="font-sans text-sm text-[#94A3B8] max-w-md leading-relaxed">
              {siteConfig.bio}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="text-[#F59E0B] uppercase tracking-wider block">
              // NAVIGATION INDEX
            </span>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-2">
                  <span>01</span>
                  <span>3D LIVING BOOK (HOME)</span>
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-2">
                  <span>02</span>
                  <span>WORKS ARCHIVE</span>
                </Link>
              </li>
              <li>
                <Link href="/expertise" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-2">
                  <span>03</span>
                  <span>EXPERTISE</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-2">
                  <span>04</span>
                  <span>ABOUT</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-2">
                  <span>05</span>
                  <span>CONTACT</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="text-[#F59E0B] uppercase tracking-wider block">
              // DIRECT CHANNELS
            </span>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-2 group"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GITHUB</span>
                  <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94A3B8] hover:text-[#22D3EE] transition-colors flex items-center gap-2 group"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LINKEDIN</span>
                  <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#94A3B8]">
          <span>
            &copy; {new Date().getFullYear()} {siteConfig.displayName} · {siteConfig.location}
          </span>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#22D3EE] hover:text-[#F5F0E6] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>RETURN TO TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

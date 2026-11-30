"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { Github, Linkedin, Mail, MapPin, ArrowUpRight, ArrowLeft, Check, Send, Copy } from "lucide-react";

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 400);
  };

  return (
    <main className="flex-1 pt-28 sm:pt-32 pb-28 bg-[#060913] text-[#F5F0E6] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 space-y-14">
        <div className="pt-4 pb-10 border-b border-[rgba(34,211,238,0.16)] space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#94A3B8]">
              <span className="text-[#22D3EE]">// 05</span>
              <span>·</span>
              <span className="uppercase">CONTACT</span>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#F5F0E6] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>RETURN TO 3D FINALE</span>
            </Link>
          </div>

          <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl text-[#F5F0E6] tracking-tightest leading-tight">
            Let&rsquo;s Connect.
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#CBD5E1] max-w-xl leading-relaxed">
            Have an open role, an interesting AI/ML problem, or just want to discuss ideas?
            Reach out directly or send a message below.
          </p>
        </div>

        {/* Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 sm:p-8 rounded-xl glass-monolith flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">EMAIL</span>
              <Mail className="w-4 h-4 text-[#22D3EE]" />
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-sm sm:text-base font-semibold text-[#F5F0E6] hover:text-[#22D3EE] transition-colors break-all block"
              >
                {siteConfig.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F59E0B] hover:text-[#FBBF24] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    <span className="text-[#10B981] font-semibold">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 sm:p-8 rounded-xl glass-monolith hover:border-[#F59E0B] transition-all group flex flex-col justify-between space-y-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">GITHUB</span>
              <Github className="w-4 h-4 text-[#F5F0E6]" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-xl sm:text-2xl text-[#F5F0E6] group-hover:text-[#F59E0B] transition-colors">
                  coder-Dharshu
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#F5F0E6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <span className="font-mono text-xs text-[#94A3B8] block">
                github.com/coder-Dharshu
              </span>
            </div>
          </a>

          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 sm:p-8 rounded-xl glass-monolith hover:border-[#22D3EE] transition-all group flex flex-col justify-between space-y-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">LINKEDIN</span>
              <Linkedin className="w-4 h-4 text-[#F5F0E6]" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-xl sm:text-2xl text-[#F5F0E6] group-hover:text-[#22D3EE] transition-colors">
                  Dharshan G
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#F5F0E6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <span className="font-mono text-xs text-[#94A3B8] block">
                linkedin.com/in/dharshang
              </span>
            </div>
          </a>
        </div>

        {/* Message Form & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-heading font-bold text-2xl text-[#F5F0E6] tracking-tight">
              Send a Message
            </h2>

            {isSubmitted ? (
              <div className="p-8 rounded-xl glass-monolith border border-[#10B981]/40 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-[#10B981]">
                  <Check className="w-4 h-4" />
                  <span className="font-bold">Message sent</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-[#F5F0E6]">
                  Thanks for reaching out, {formState.name}!
                </h3>
                <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                  I&rsquo;ve received your message. For urgent questions, email{" "}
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
                  className="font-mono text-xs text-[#F59E0B] underline underline-offset-4 pt-2 block cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider block">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#0D1528] border border-[rgba(34,211,238,0.2)] text-[#F5F0E6] placeholder:text-[#64748B] text-sm focus:outline-none focus:border-[#22D3EE] font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider block">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Your email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#0D1528] border border-[rgba(34,211,238,0.2)] text-[#F5F0E6] placeholder:text-[#64748B] text-sm focus:outline-none focus:border-[#22D3EE] font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider block">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="What would you like to discuss?"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[#0D1528] border border-[rgba(34,211,238,0.2)] text-[#F5F0E6] placeholder:text-[#64748B] text-sm focus:outline-none focus:border-[#22D3EE] font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#22D3EE] to-[#10B981] text-[#060913] font-mono text-xs font-bold hover:brightness-110 transition-all inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-4 p-6 sm:p-8 rounded-xl glass-monolith space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-xs text-[#22D3EE] uppercase tracking-wider block">
                LOCATION
              </span>
              <div className="flex items-center gap-2 text-[#F5F0E6] font-semibold text-sm">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>{siteConfig.location}</span>
              </div>
            </div>

            <div className="border-t border-[rgba(245,240,230,0.08)] pt-4 space-y-2">
              <span className="font-mono text-xs text-[#10B981] uppercase tracking-wider block">
                AVAILABILITY
              </span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-sm font-medium text-[#F5F0E6]">
                  {siteConfig.availability}
                </span>
              </div>
              <p className="font-sans text-xs text-[#94A3B8] leading-relaxed pt-1">
                Open to AI/ML Engineer, Full Stack AI Engineer, Software Engineer, and Full Stack Developer roles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

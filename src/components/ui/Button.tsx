"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  onClick,
  type = "button",
  disabled,
  icon,
  iconPosition = "right",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-heading font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary disabled:opacity-40 disabled:pointer-events-none active:scale-[0.98] rounded-sm";

  const sizes = {
    sm: "h-9 px-4 text-xs gap-1.5",
    md: "h-11 px-6 text-sm gap-2",
    lg: "h-13 px-8 text-base gap-2.5",
  };

  const variants = {
    primary:
      "bg-text-primary text-bg-primary hover:bg-[#EAE5DA] shadow-subtle hover:shadow-card font-semibold",
    secondary:
      "bg-bg-elevated text-text-primary border border-border hover:border-accent-champagne/50 hover:bg-[#2F2E2B]",
    outline:
      "bg-transparent text-text-primary border border-border hover:border-border-hover hover:bg-bg-secondary",
    ghost:
      "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-elevated/40",
  };

  const styles = cn(base, sizes[size], variants[variant], className);

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={styles}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles}>
      {content}
    </button>
  );
}

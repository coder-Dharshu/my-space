import React from "react";
import { cn } from "@/lib/utils";

interface LabelProps {
  children: React.ReactNode;
  className?: string;
}

export function Label({ children, className }: LabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-tech text-xs uppercase tracking-label text-accent-champagne font-medium",
        className
      )}
    >
      <span className="w-4 h-px bg-accent-champagne/60 inline-block" />
      {children}
    </span>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-4 max-w-3xl",
        align === "center" ? "text-center mx-auto" : "",
        className
      )}
    >
      {label && <Label>{label}</Label>}
      <h2
        className={cn(
          "font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-text-primary tracking-tight leading-editorial",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="font-sans text-base sm:text-lg text-text-secondary font-normal leading-relaxed max-w-prose">
          {description}
        </p>
      )}
    </div>
  );
}

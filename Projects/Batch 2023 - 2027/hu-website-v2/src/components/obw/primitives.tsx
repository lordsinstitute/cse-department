"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export const primaryLinkClassName =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_100%)] px-7 text-body font-semibold text-white shadow-[0_12px_28px_rgba(123,92,250,0.28)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(123,92,250,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFA] focus-visible:ring-offset-2 [font-family:var(--font-obw-body)]";

export const secondaryLinkClassName =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-[#5B3CC4] bg-white px-7 text-body font-semibold text-[#5B3CC4] transition-all duration-200 hover:-translate-y-1 hover:border-[#7C5CFA] hover:text-[#7C5CFA] hover:shadow-[0_12px_28px_rgba(123,92,250,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFA] focus-visible:ring-offset-2 [font-family:var(--font-obw-body)]";

export const panelClassName =
  "rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_18px_42px_rgba(15,23,42,0.07)]";

interface ObwLogoProps {
  invert?: boolean;
  className?: string;
}

export function ObwLogo({ invert = false, className }: ObwLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-4", className)} aria-label="OpenBuildWeek logo">
      <div className="grid h-13 w-13 grid-cols-2 gap-1 rounded-[16px] border border-[#d9cdf8] bg-white p-2">
        <span className="rounded-[8px] bg-[#081A4B]" />
        <span className="rounded-[8px] bg-[#5B3CC4]" />
        <span className="rounded-[8px] bg-[#7C5CFA]" />
        <span className="rounded-[8px] bg-[linear-gradient(135deg,#F59E0B_0%,#FACC15_100%)]" />
      </div>
      <div className="space-y-0.5 leading-none">
        <p className={cn("text-[0.64rem] font-semibold tracking-[0.22em]", invert ? "text-[#ddd6fe]" : "text-[#5B3CC4]")}>BUILDER MONOLITH</p>
        <div className="space-y-1 text-[0.9rem] font-bold tracking-[-0.03em] [font-family:var(--font-obw-heading)] sm:text-[0.95rem]">
          <p className={cn("w-fit rounded-full px-2 py-0.5", invert ? "text-white" : "text-[#081A4B]")}>OPEN</p>
          <p className="w-fit rounded-full bg-[linear-gradient(135deg,#312E81_0%,#5B3CC4_52%,#8B5CF6_100%)] px-2 py-0.5 text-white">BUILD</p>
          <p className={cn("w-fit rounded-full px-2 py-0.5", invert ? "text-white" : "text-[#081A4B]")}>WEEK</p>
        </div>
      </div>
    </div>
  );
}

export function ObwPillars() {
  const pillars = ["Build", "Learn", "Connect", "Impact"];

  return (
    <ul className="flex flex-wrap gap-2" aria-label="OpenBuildWeek pillars">
      {pillars.map((pillar) => (
        <li key={pillar} className="inline-flex items-center gap-2 rounded-full border border-[#d9cdf8] bg-white/85 px-3 py-1.5 text-small font-medium text-[#081A4B] backdrop-blur [font-family:var(--font-obw-body)]">
          <ArrowUpRight className="h-3.5 w-3.5 text-[#7C5CFA]" aria-hidden="true" />
          <span>{pillar}</span>
        </li>
      ))}
    </ul>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? undefined : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-4xl space-y-4", centered && "mx-auto text-center")}>
      <p className="text-micro font-bold tracking-[0.24em] text-[#5B3CC4] uppercase [font-family:var(--font-obw-body)]">➜ {eyebrow}</p>
      <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-bold text-[#081A4B] leading-tight [font-family:var(--font-obw-heading)]">{title}</h2>
      <p className="text-lg text-[#475569] max-w-2xl [font-family:var(--font-obw-body)]">{description}</p>
    </div>
  );
}
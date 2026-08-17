"use client";

import { motion, useReducedMotion } from "framer-motion";

const THEMES = [
  "AI",
  "Open Source",
  "Web Development",
  "Cyber Security",
  "Startups",
  "DevRel",
  "Hackathons",
] as const;

export function ThemesMarqueeSection() {
  const reduceMotion = useReducedMotion();
  const content = [...THEMES, ...THEMES, ...THEMES];

  return (
    <section aria-label="Community themes marquee" className="overflow-hidden border-y border-cyan-200 bg-white py-6 md:py-7">
      <motion.div
        className="flex w-max items-center gap-9 px-4"
        animate={reduceMotion ? undefined : { x: ["0%", "-33.333%"] }}
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 24,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }
        }
      >
        {content.map((theme, index) => (
          <span
            key={`${theme}-${index}`}
            className="text-body font-semibold uppercase tracking-[0.14em] text-cyan-700 md:text-body-lg"
          >
            {theme}
            <span aria-hidden="true" className="ml-3 text-orange-500">+</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { Container } from "@/components/ui/container";

const NUMERIC_METRICS = [
  { value: 5, suffix: "+", label: "Flagship Events" },
  { value: 1000, suffix: "+", label: "Community Members Reached" },
  { value: 5, suffix: "+", label: "Engineering Colleges Activated" },
] as const;

const HIGHLIGHTS = [
  "GitHub Campus Expert Led",
  "Interledger Foundation Grantee",
  "Open Build Week 2026",
] as const;

function CountUp({ value }: { value: number }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const step = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCount(Math.floor(value * progress));
      if (progress < 1) frame = window.requestAnimationFrame(step);
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value]);

  return <span ref={ref}>{(reduceMotion ? value : count).toLocaleString()}</span>;
}

export function ImpactSection() {
  return (
    <section aria-labelledby="impact-heading" className="bg-white py-16 md:py-20 lg:py-24">
      <Container size="xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-8 max-w-3xl space-y-3"
        >
          <p className="text-micro font-bold tracking-[0.16em] text-cyan-700">IMPACT</p>
          <h2 id="impact-heading" className="text-h1 text-slate-950">Building momentum across Hyderabad.</h2>
        </motion.header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {NUMERIC_METRICS.map((item, index) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              className="rounded-(--radius-xl) border border-cyan-200 bg-white p-5 shadow-sm"
            >
              <p className="text-h2 text-cyan-700"><CountUp value={item.value} />{item.suffix}</p>
              <p className="text-body text-slate-600">{item.label}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {HIGHLIGHTS.map((item, index) => (
            <motion.article
              key={item}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: "easeOut", delay: (index + 3) * 0.06 }}
              whileHover={{ y: -5 }}
              className="rounded-(--radius-xl) border border-violet-200 bg-[linear-gradient(120deg,rgba(59,130,246,0.08)_0%,rgba(139,92,246,0.08)_100%)] p-5"
            >
              <p className="text-body font-semibold text-slate-900">{item}</p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Container } from "@/components/ui/container";

import { heroHighlights } from "./data";
import {
  ObwLogo,
  primaryLinkClassName,
  secondaryLinkClassName,
} from "./primitives";

export function ObwHero() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [18, -24]);

  return (
    <section
      ref={heroRef}
      aria-labelledby="open-build-week-hero-title"
      className="relative overflow-hidden bg-white pb-24 pt-12 md:pb-32 md:pt-16 lg:pb-40"
    >
      {/* Premium technical background pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(rgba(91,60,196,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(91,60,196,0.08)_1px,transparent_1px)] bg-[size:60px_60px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(123,92,250,0.15)_0%,transparent_40%),radial-gradient(circle_at_85%_15%,rgba(245,158,11,0.12)_0%,transparent_35%),radial-gradient(circle_at_50%_80%,rgba(91,60,196,0.08)_0%,transparent_50%)]"
      />

      <Container size="xl">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_36rem] lg:gap-20">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 32 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-10"
          >
            {/* Location badge */}
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
              className="inline-flex items-center gap-3 rounded-full bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_100%)] px-6 py-3 text-white shadow-[0_8px_20px_rgba(123,92,250,0.24)]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="text-body font-semibold [font-family:var(--font-obw-body)]">Hyderabad, India</span>
            </motion.div>

            <ObwLogo />

            <div className="space-y-7">
              <div>
                <p className="text-micro font-bold tracking-[0.24em] text-[#5B3CC4] uppercase [font-family:var(--font-obw-body)]">
                  ➜ Builder First. Community Led. Future Ready.
                </p>
              </div>
              <h1
                id="open-build-week-hero-title"
                className="max-w-4xl text-white md:text-[clamp(4.5rem,9vw,7.5rem)] font-bold leading-[1.1] [font-family:var(--font-obw-heading)]"
              >
                Build.
                <br />
                Launch.
                <br />
                <span className="bg-[linear-gradient(135deg,#F59E0B_0%,#FACC15_100%)] bg-clip-text text-transparent">
                  Grow.
                </span>
              </h1>
              <p className="max-w-2xl text-lg text-[#475569] leading-relaxed [font-family:var(--font-obw-body)]">
                A multi-campus builder initiative empowering the next generation of developers, creators, innovators and future founders through learning, collaboration and real-world building experiences.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/contact" className={primaryLinkClassName}>
                Join the Movement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="#interactive-journey" className={secondaryLinkClassName}>
                Explore the Journey
              </Link>
            </div>

            <dl className="grid gap-3 sm:grid-cols-3">
              {heroHighlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.12 * (index + 1) }}
                  className="rounded-[24px] border border-white/15 bg-white/8 p-4 backdrop-blur"
                >
                  <dt className="text-small text-slate-300 [font-family:var(--font-obw-body)]">{item.label}</dt>
                  <dd className="mt-1 text-h3 text-white [font-family:var(--font-obw-heading)]">{item.value}</dd>
                </motion.div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            style={{ y: visualY }}
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.98, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
            className="relative mx-auto w-full max-w-[32rem]"
          >
            <div className="absolute -left-4 top-8 h-28 w-28 rounded-full bg-[#7C5CFA]/70 blur-3xl" aria-hidden="true" />
            <div className="absolute -right-3 bottom-10 h-36 w-36 rounded-full bg-[#F4B400]/55 blur-3xl" aria-hidden="true" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#081A4B] p-4 shadow-[0_34px_90px_rgba(8,26,75,0.34)]">
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 9, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="absolute right-6 top-6 z-10 rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-small text-white backdrop-blur [font-family:var(--font-obw-body)]"
              >
                Builder network live
              </motion.div>
              <div className="rounded-[1.5rem] border border-white/12 bg-[#10295f] p-3">
                <div className="relative overflow-hidden rounded-[1.15rem]">
                  <Image
                    src="/images/events/open-build-week.jpg"
                    alt="Open Build Week participants collaborating during a build session"
                    width={960}
                    height={1200}
                    className="h-auto w-full object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,6,23,0.8)_0%,rgba(2,6,23,0.08)_55%,transparent_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-micro tracking-[0.22em] text-[#f5d76e] [font-family:var(--font-obw-body)]">OPEN BUILD WEEK</p>
                    <p className="mt-2 max-w-xs text-body font-medium [font-family:var(--font-obw-body)]">
                      Build solutions that create impact.
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [0, -8, 0],
                      }
                }
                transition={{ duration: 8, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="absolute -left-2 top-12 rounded-[18px] border border-white/12 bg-white/92 px-4 py-3"
              >
                <p className="text-micro text-[#5B3CC4] [font-family:var(--font-obw-body)]">JOURNEY</p>
                <p className="mt-1 text-small font-medium text-[#081A4B] [font-family:var(--font-obw-body)]">Learn, Build, Connect, Impact</p>
              </motion.div>

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [0, 8, 0],
                      }
                }
                transition={{ duration: 9, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.4 }}
                className="absolute -right-3 bottom-12 max-w-[13rem] rounded-[18px] border border-[#f5d76e]/45 bg-[#fff8dd] px-4 py-3"
              >
                <p className="text-micro text-[#9A6700] [font-family:var(--font-obw-body)]">OUTCOME</p>
                <p className="mt-1 text-small font-medium text-[#081A4B] [font-family:var(--font-obw-body)]">Flagship projects built for real communities</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#about-obw"
          initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.35 }}
          className="mt-10 inline-flex items-center gap-3 text-small text-white/80 [font-family:var(--font-obw-body)]"
        >
          <span>Scroll to explore</span>
          <span className="relative flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1">
            <motion.span
              animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 1.6, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="h-2 w-2 rounded-full bg-[#f5d76e]"
            />
          </span>
        </motion.a>
      </Container>
    </section>
  );
}
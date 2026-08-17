"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";

import {
  builderWallProfiles,
  campusNodes,
  finalHackathonHighlights,
  galleryItems,
  journeyMilestones,
  manifestoLines,
  partners,
  showcasedProjects,
} from "./data";
import {
  ObwLogo,
  Reveal,
  SectionHeading,
  // panelClassName,
  primaryLinkClassName,
} from "./primitives";

// ============================================================================
// Builder Manifesto Section
// ============================================================================

export function ObwManifestoSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="manifesto" className="bg-white py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our Movement"
          title="A builder's perspective"
          description="What sets Open Build Week apart from typical innovation programs."
          centered
        />

        <div className="mt-20 grid gap-16 md:gap-20 lg:gap-28">
          {manifestoLines.map((line, index) => (
            <motion.div
              key={`${line.lead}-${line.focus}`}
              initial={reduceMotion ? undefined : { opacity: 0, y: 40 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.12 }}
              className="grid gap-6 lg:grid-cols-2 lg:gap-12 lg:items-center"
            >
              <div className={index % 2 === 1 ? "lg:order-last" : ""}>
                <p className="text-[clamp(2rem,5vw,3.5rem)] text-[#475569] [font-family:var(--font-obw-heading)] font-semibold leading-tight">
                  {line.lead}
                </p>
              </div>
              <div className={index % 2 === 1 ? "lg:order-first" : ""}>
                <p className="text-[clamp(2.5rem,6vw,4.2rem)] bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_52%,#8B5CF6_100%)] bg-clip-text text-transparent [font-family:var(--font-obw-heading)] font-bold leading-tight">
                  {line.focus}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ============================================================================
// Interactive Builder Journey Section
// ============================================================================

export function ObwInteractiveJourneySection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section
      id="interactive-journey"
      className="bg-white py-16 md:py-20 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow="The Journey"
          title="Seven milestones of builder growth"
          description="From campus activation to final showcase, every step builds momentum toward real-world impact."
        />

        <div className="mt-16 space-y-1">
          {journeyMilestones.map((milestone, index) => (
            <Reveal key={milestone.id} delay={index * 0.05}>
              <motion.div
                whileHover={reduceMotion ? undefined : { x: 12 }}
                className="group cursor-pointer border-b border-[#E5E7EB] py-6 transition-all duration-300 hover:border-[#7C5CFA]/50"
              >
                <div className="flex items-start gap-6">
                  {/* Timeline number */}
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_100%)] text-body font-bold text-white [font-family:var(--font-obw-heading)]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                      <h3 className="text-h3 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">
                        {milestone.stage}
                      </h3>
                      <span className="text-small font-bold text-[#5B3CC4] [font-family:var(--font-obw-body)] whitespace-nowrap">
                        {milestone.date}
                      </span>
                    </div>
                    <p className="text-small text-[#7C5CFA] font-semibold mb-3 [font-family:var(--font-obw-body)]">
                      📍 {milestone.location}
                    </p>
                    <p className="text-body text-[#475569] [font-family:var(--font-obw-body)]">
                      {milestone.description}
                    </p>
                  </div>
                  
                  {/* Hover indicator */}
                  <ArrowRight className="h-5 w-5 flex-none text-[#7C5CFA] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ============================================================================
// Campus Network Section
// ============================================================================

export function ObwCampusNetworkSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="campus-network" className="bg-white py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Community Network"
          title="Six campuses, one movement"
          description="Open Build Week connects student builders across Hyderabad's leading engineering institutions."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="overflow-hidden rounded-[24px] border-2 border-[#E5E7EB] bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.04)]"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full"
              aria-label="Campus network visualization"
            >
              {/* Connection lines */}
              <motion.line
                initial={reduceMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 200 }}
                whileInView={
                  reduceMotion ? undefined : { strokeDashoffset: 0 }
                }
                transition={{ duration: 1.5, ease: "easeInOut" }}
                viewport={{ once: true }}
                x1={campusNodes[0].x}
                y1={campusNodes[0].y}
                x2={campusNodes[6].x}
                y2={campusNodes[6].y}
                stroke="#E5E7EB"
                strokeWidth="0.5"
                strokeDasharray="200"
              />
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.line
                  key={`line-${i}`}
                  initial={
                    reduceMotion
                      ? { strokeDashoffset: 0 }
                      : { strokeDashoffset: 200 }
                  }
                  whileInView={
                    reduceMotion ? undefined : { strokeDashoffset: 0 }
                  }
                  transition={{
                    duration: 1.2,
                    ease: "easeInOut",
                    delay: i * 0.15,
                  }}
                  viewport={{ once: true }}
                  x1={campusNodes[i].x}
                  y1={campusNodes[i].y}
                  x2={campusNodes[6].x}
                  y2={campusNodes[6].y}
                  stroke="#D1D5DB"
                  strokeWidth="0.4"
                  opacity="0.6"
                  strokeDasharray="200"
                />
              ))}

              {/* Campus nodes */}
              {campusNodes.map((node, index) => (
                <motion.g key={node.name}>
                  {/* Glow effect */}
                  <motion.circle
                    initial={reduceMotion ? { r: 1 } : { r: 1 }}
                    animate={
                      reduceMotion ? undefined : { r: [1.8, 2.4, 1.8] }
                    }
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    }}
                    cx={node.x}
                    cy={node.y}
                    fill={index === 6 ? "#F59E0B" : "#7C5CFA"}
                    opacity="0.2"
                  />
                  {/* Node circle */}
                  <motion.circle
                    initial={reduceMotion ? undefined : { scale: 0 }}
                    whileInView={reduceMotion ? undefined : { scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      ease: "easeOut",
                      delay: index * 0.1,
                    }}
                    cx={node.x}
                    cy={node.y}
                    r="1.2"
                    fill={index === 6 ? "#F59E0B" : "#7C5CFA"}
                    stroke="white"
                    strokeWidth="0.3"
                  />
                  {/* Label */}
                  <text
                    x={node.x}
                    y={node.y + 3.5}
                    textAnchor="middle"
                    fontSize="2.5"
                    fontWeight="600"
                    fill="#081A4B"
                  >
                    {node.name}
                  </text>
                </motion.g>
              ))}
            </svg>
          </motion.div>

          <div className="flex flex-col justify-center space-y-6">
            <Reveal>
              <div>
                <h3 className="text-h2 text-[#081A4B] [font-family:var(--font-obw-heading)]">
                  Why this network matters
                </h3>
                <p className="mt-3 text-body text-[#475569] [font-family:var(--font-obw-body)]">
                  Open Build Week is not a single-venue event. It&apos;s a distributed builder initiative that reaches across
                  campuses, creating a unified ecosystem while respecting local communities and execution models.
                </p>
              </div>
            </Reveal>

            <div className="space-y-3">
              {[
                {
                  title: "Campus Visibility",
                  description:
                    "Builders from your college get recognized in a multi-campus movement, not lost in a generic event.",
                },
                {
                  title: "Surfaced Talent",
                  description:
                    "Top performers and projects are featured across the entire network, amplifying their reach and impact.",
                },
                {
                  title: "Network Momentum",
                  description:
                    "Connections formed during activations lead to ongoing collaboration, partnerships and community-driven initiatives.",
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 0.08}>
                  <div className="flex gap-4">
                    <div className="flex-none">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#312E81_0%,#5B3CC4_52%,#8B5CF6_100%)]">
                        <span className="text-small font-bold text-white">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-h4 text-[#081A4B] [font-family:var(--font-obw-heading)]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-small text-[#475569] [font-family:var(--font-obw-body)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

// ============================================================================
// Final Hackathon Section
// ============================================================================

export function ObwFinalHackathonSection() {
  const hackathonRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: hackathonRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <div ref={hackathonRef}>
      <Section
        id="final-hackathon"
        className="relative overflow-hidden bg-[#081A4B] py-16 md:py-20 lg:py-28"
      >
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(91,60,196,0.3)_0%,transparent_40%),radial-gradient(circle_at_100%_50%,rgba(245,158,11,0.2)_0%,transparent_35%)]"
      />

      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,32rem)] lg:items-end">
          <Reveal>
            <div className="space-y-6">
              <div>
                <p className="text-micro text-[#f5d76e] tracking-[0.22em] [font-family:var(--font-obw-body)]">
                  THE CLIMAX
                </p>
                <h2 className="mt-4 text-h1 text-white [font-family:var(--font-obw-heading)]">
                  Final Hackathon
                </h2>
                <p className="mt-4 text-body-lg text-slate-200 max-w-2xl [font-family:var(--font-obw-body)]">
                  September 12. The moment where six weeks of learning, building and collaboration come together. Teams
                  showcase shipped work. Impact gets recognized. The builder community grows.
                </p>
              </div>

              <div className="space-y-3">
                {finalHackathonHighlights.map((highlight, index) => (
                  <Reveal key={highlight} delay={index * 0.08}>
                    <div className="flex gap-3">
                      <div className="flex-none">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E0B]">
                          <span className="text-xs font-bold text-[#081A4B]">✓</span>
                        </div>
                      </div>
                      <p className="text-body text-slate-200 [font-family:var(--font-obw-body)]">{highlight}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
              <p className="text-small font-semibold uppercase tracking-[0.12em] text-[#f5d76e] [font-family:var(--font-obw-body)]">
                Ready to build?
              </p>
              <h3 className="mt-4 text-h2 text-white [font-family:var(--font-obw-heading)]">
                Register now for Open Build Week
              </h3>
              <p className="mt-3 text-body text-slate-300 [font-family:var(--font-obw-body)]">
                Join hundreds of builders across six campuses in a six-week journey toward shipped outcomes and
                measurable impact.
              </p>
              <Link href="/contact" className={`${primaryLinkClassName} mt-6 w-full justify-center`}>
                Register for OBW
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
      </Section>
    </div>
  );
}

// ============================================================================
// Builder Wall Section
// ============================================================================

export function ObwBuilderWallSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="builder-wall" className="bg-white py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Builder Community"
          title="Meet the builders"
          description="Open Build Week is powered by ambitious students, developers and makers from across the Hyderabad engineering ecosystem."
        />

        <div className="mt-16 flex flex-wrap gap-3 justify-center">
          {builderWallProfiles.map((profile, index) => (
            <Reveal key={profile.name} delay={index * 0.05}>
              <motion.div
                whileHover={reduceMotion ? undefined : { scale: 1.08, y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-full border-2 border-[#7C5CFA] bg-white px-6 py-3 cursor-pointer transition-all duration-200 hover:shadow-[0_12px_28px_rgba(123,92,250,0.2)] hover:border-[#5B3CC4]"
              >
                <p className="text-h4 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">
                  {profile.name}
                </p>
                <p className="text-small text-[#5B3CC4] font-semibold [font-family:var(--font-obw-body)]">
                  {profile.builderType}
                </p>
                <p className="text-xs text-[#94a3b8] mt-1 [font-family:var(--font-obw-body)]">
                  {profile.role} • {profile.campus}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ============================================================================
// Project Showcase Section
// ============================================================================

export function ObwProjectShowcaseSection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="project-showcase" className="bg-white py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="What Gets Built"
          title="Real projects from real builders"
          description="Open Build Week produces shipped prototypes, published code and documented learnings across six specialized tracks."
        />

        <div className="mt-16 space-y-1">
          {showcasedProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.06}>
              <motion.div
                whileHover={reduceMotion ? undefined : { x: 12 }}
                className="group cursor-pointer border-b border-[#E5E7EB] py-6 transition-all duration-300 hover:border-[#7C5CFA]/50"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-h3 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-body text-[#475569] [font-family:var(--font-obw-body)]">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="rounded-full bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_100%)] px-4 py-2 text-small font-semibold text-white [font-family:var(--font-obw-body)]">
                        {project.track}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 flex-none text-[#7C5CFA] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ============================================================================
// Community Gallery Section
// ============================================================================

export function ObwCommunityGallerySection() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="gallery" className="bg-white py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Moments"
          title="Open Build Week in action"
          description="Campus workshops, community meetups, builder sprints and the energy that defines our movement."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3 auto-rows-max">
          {galleryItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <motion.div
                whileHover={
                  reduceMotion ? undefined : { scale: 1.04, y: -6 }
                }
                transition={{ duration: 0.2 }}
                className={`${item.heightClassName} overflow-hidden rounded-[20px] border-2 border-[#E5E7EB] bg-gradient-to-br from-[#F3F0FF] to-[#E5E7EB] cursor-pointer transition-all duration-300 hover:border-[#7C5CFA] hover:shadow-[0_16px_40px_rgba(123,92,250,0.16)] flex flex-col items-center justify-center p-6 text-center`}
              >
                <p className="text-h4 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">
                  {item.title}
                </p>
                <p className="mt-2 text-small text-[#475569] [font-family:var(--font-obw-body)]">
                  {item.caption}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// ============================================================================
// Footer Section
// ============================================================================

export function ObwFooterSection() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <Section className="py-12 md:py-16">
        <Container>
          <div className="grid gap-12 md:grid-cols-[1fr_auto_auto_auto]">
            {/* Brand */}
            <div className="space-y-4">
              <ObwLogo />
              <p className="max-w-xs text-body text-[#475569] [font-family:var(--font-obw-body)]">
                A flagship builder initiative empowering the next generation of developers, creators and founders
                through learning, collaboration and real-world building experiences.
              </p>
              <p className="text-small text-[#94a3b8] [font-family:var(--font-obw-body)]">
                An Initiative by HackUnion
              </p>
            </div>

            {/* Links */}
            <div className="space-y-4">
              <p className="text-small font-semibold text-[#081A4B] [font-family:var(--font-obw-heading)]">
                Program
              </p>
              <nav className="space-y-3">
                {[
                  { label: "About OBW", href: "#what-is-obw" },
                  { label: "Tracks", href: "#tracks" },
                  { label: "Journey", href: "#interactive-journey" },
                  { label: "Timeline", href: "#timeline" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-body text-[#475569] transition-colors hover:text-[#7C5CFA] [font-family:var(--font-obw-body)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Community */}
            <div className="space-y-4">
              <p className="text-small font-semibold text-[#081A4B] [font-family:var(--font-obw-heading)]">
                Community
              </p>
              <nav className="space-y-3">
                {[
                  { label: "Builders", href: "#builder-wall" },
                  { label: "Projects", href: "#project-showcase" },
                  { label: "Gallery", href: "#gallery" },
                  { label: "Connect", href: "/contact" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-body text-[#475569] transition-colors hover:text-[#7C5CFA] [font-family:var(--font-obw-body)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Partners */}
            <div className="space-y-4">
              <p className="text-small font-semibold text-[#081A4B] [font-family:var(--font-obw-heading)]">
                Partners
              </p>
              <nav className="space-y-3">
                {partners.map((partner) => (
                  <p
                    key={partner.name}
                    className="text-small text-[#475569] [font-family:var(--font-obw-body)]"
                  >
                    <span className="block font-medium text-[#081A4B]">{partner.name}</span>
                    <span className="text-xs text-[#94a3b8]">{partner.role}</span>
                  </p>
                ))}
              </nav>
            </div>
          </div>

          <div className="mt-12 border-t border-[#E5E7EB] pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-small text-[#94a3b8] [font-family:var(--font-obw-body)]">
              © 2024 Open Build Week. Built for builders.
            </p>
            <div className="flex gap-4">
              {["Twitter", "LinkedIn", "GitHub"].map((platform) => (
                <Link
                  key={platform}
                  href="#"
                  className="text-small text-[#475569] transition-colors hover:text-[#7C5CFA] [font-family:var(--font-obw-body)]"
                >
                  {platform}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </footer>
  );
}

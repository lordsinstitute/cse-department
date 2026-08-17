"use client";

import { motion } from "framer-motion";

import { Container } from "@/components/ui/container";

const JOURNEY_STEPS = [
  { title: "Learn", description: "Join workshops and mentorship sessions." },
  { title: "Build", description: "Create projects with peers and feedback." },
  { title: "Launch", description: "Demo publicly and publish your work." },
  { title: "Grow", description: "Scale with contributors and collaborators." },
  { title: "Lead", description: "Mentor new builders and lead the next wave." },
] as const;

export function BuilderJourneySection() {
  return (
    <section aria-labelledby="journey-heading" className="bg-white py-16 md:py-20 lg:py-24">
      <Container size="lg">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-8 max-w-2xl space-y-3"
        >
          <p className="text-micro font-bold tracking-[0.16em] text-violet-600">BUILDER JOURNEY</p>
          <h2 id="journey-heading" className="text-h1 text-slate-950">Learn ↓ Build ↓ Launch ↓ Grow ↓ Lead</h2>
        </motion.header>

        <ol className="relative space-y-4" aria-label="Builder roadmap timeline">
          <div aria-hidden="true" className="absolute left-5 top-2 h-[calc(100%-1rem)] w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500" />
          {JOURNEY_STEPS.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.06 }}
              whileHover={{ y: -3 }}
              className="relative pl-14"
            >
              <span className="absolute left-0 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cyan-200 bg-white text-small font-bold text-cyan-700 shadow-sm">
                {index + 1}
              </span>
              <article className="rounded-(--radius-xl) border border-cyan-200 bg-white p-5 shadow-sm transition-colors hover:border-cyan-300">
                <h3 className="text-h3 text-slate-950">{step.title}</h3>
                <p className="mt-1 text-body text-slate-600">{step.description}</p>
              </article>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

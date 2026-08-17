"use client";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CtaSection() {
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-white py-20 text-slate-950 md:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_16%,rgba(34,211,238,0.16)_0%,transparent_40%),radial-gradient(circle_at_82%_74%,rgba(249,115,22,0.14)_0%,transparent_46%)]"
      />
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="space-y-6 rounded-(--radius-xl) border border-cyan-200 bg-white/90 p-8 text-center backdrop-blur-sm md:p-12"
        >
          <p className="text-micro font-bold tracking-[0.18em] text-cyan-700">JOIN THE MOVEMENT</p>
          <h2 id="cta-heading" className="mx-auto max-w-3xl text-display text-slate-950">
            Ready to build with people who actually ship?
          </h2>
          <p className="mx-auto max-w-2xl text-body-lg text-slate-600">
            Join HackUnion and start building alongside developers, creators, founders and innovators.
          </p>
          <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
            <Button size="lg">Join Community</Button>
            <Button size="lg" variant="secondary">Explore Events</Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

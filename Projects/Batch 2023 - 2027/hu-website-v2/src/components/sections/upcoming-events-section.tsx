"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const OBW_ITEMS = [
  "Timeline",
  "Colleges",
  "Community Meetup",
  "Hackathon Finale",
  "Grant Support",
] as const;

export function UpcomingEventsSection() {
  return (
    <section aria-labelledby="obw-heading" className="bg-white py-16 md:py-20 lg:py-24">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="overflow-hidden rounded-(--radius-xl) border border-cyan-200 bg-[linear-gradient(120deg,#ffffff_0%,#f3fbff_46%,#fff7ed_100%)]"
        >
          <div className="grid gap-6 p-6 md:grid-cols-[1.05fr_0.95fr] md:p-8 lg:p-10">
            <div className="space-y-5">
              <p className="text-micro font-bold tracking-[0.16em] text-cyan-700">OPEN BUILD WEEK</p>
              <h2 id="obw-heading" className="text-h1 text-slate-950">Open Build Week 2026</h2>
              <p className="text-body-lg text-slate-700">
                A flagship initiative where builders learn fast, ship real projects, and launch with community support.
              </p>
              <p className="text-body font-semibold text-violet-700">
                Powered by Interledger Foundation Local Impact Grant.
              </p>

              <ul role="list" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {OBW_ITEMS.map((item) => (
                  <li key={item} className="rounded-(--radius-md) border border-cyan-100 bg-white/80 px-3 py-2 text-small text-slate-700">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <Button size="lg">Explore OBW</Button>
              </div>
            </div>

            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden rounded-(--radius-xl) border border-cyan-200 bg-white shadow-sm"
            >
              <div className="group relative h-72 min-h-[21rem] overflow-hidden md:h-full">
                <Image
                  src="/images/events/open-build-week.jpg"
                  alt="Open Build Week featured event"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,6,23,0.62)_0%,rgba(2,6,23,0.14)_60%,transparent_100%)]" />
                <p className="absolute bottom-4 left-4 text-body font-semibold text-white">Build publicly. Launch confidently.</p>
              </div>
            </motion.article>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Container } from "@/components/ui/container";

const PROGRAM_CARDS = [
  {
    title: "Builders Guild",
    description: "Peer-led build sessions, project reviews and accountability.",
    image: "/images/events/builders-guild.JPG",
  },
  {
    title: "Open Build Week",
    description: "A week of building, demos, mentorship and shipping.",
    image: "/images/events/open-build-week.jpg",
  },
  {
    title: "GitHub Copilot Dev Days",
    description: "Hands-on AI-assisted development experiences.",
    image: "/images/events/copilot-dev-days.JPG",
  },
  {
    title: "DeVQueens",
    description: "Inclusive hackathon experiences empowering women builders.",
    image: "/images/events/devqueens.JPG",
  },
] as const;

export function ProgramsSection() {
  return (
    <section aria-labelledby="programs-heading" className="bg-white py-16 md:py-20 lg:py-24">
      <Container size="xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-8 max-w-3xl space-y-3"
        >
          <p className="text-micro font-bold tracking-[0.16em] text-cyan-700">PROGRAMS</p>
          <h2 id="programs-heading" className="text-h1 text-slate-950">
            Built by builders.
            <br />
            Powered by momentum.
          </h2>
          <p className="text-body text-slate-600">
            Every event, project and initiative exists to help people learn faster, build better and launch confidently.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROGRAM_CARDS.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.06 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-(--radius-xl) border border-transparent bg-[linear-gradient(white,white)_padding-box,linear-gradient(130deg,rgba(34,211,238,0.45),rgba(59,130,246,0.3),rgba(139,92,246,0.3))_border-box] shadow-sm"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={card.image}
                  alt={`${card.title} program image`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,6,23,0.56)_0%,rgba(2,6,23,0.1)_60%,transparent_100%)]" />
              </div>
              <div className="space-y-2 p-5">
                <h3 className="text-h3 text-slate-950">{card.title}</h3>
                <p className="text-body text-slate-600">{card.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

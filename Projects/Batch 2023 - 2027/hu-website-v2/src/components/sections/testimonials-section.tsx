"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Container } from "@/components/ui/container";

const TESTIMONIALS = [
  {
    name: "Aarav R.",
    role: "Builder, Open Build Week",
    quote: "HackUnion helped me move from learning tutorials to shipping a project users actually used.",
    photo: "/images/events/builders-guild.JPG",
  },
  {
    name: "Sana K.",
    role: "Frontend Developer, DeVQueens",
    quote: "The community made building in public feel natural. Every event pushed me to ship faster.",
    photo: "/images/events/devqueens.JPG",
  },
  {
    name: "Vikram P.",
    role: "Founder, Community Meetup",
    quote: "I found collaborators, mentors and momentum in one place. HackUnion feels like a real movement.",
    photo: "/images/events/meetup.JPG",
  },
] as const;

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-white py-16 md:py-20 lg:py-24">
      <Container size="xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-8 max-w-3xl space-y-3"
        >
          <p className="text-micro font-bold tracking-[0.16em] text-cyan-700">TESTIMONIALS</p>
          <h2 id="testimonials-heading" className="text-h1 text-slate-950">Builders sharing real momentum.</h2>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              className="overflow-hidden rounded-(--radius-xl) border border-cyan-200 bg-white shadow-sm"
            >
              <div className="relative h-44 overflow-hidden">
                <Image src={item.photo} alt={`${item.name} testimonial photo`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,6,23,0.45)_0%,transparent_62%)]" />
              </div>
              <div className="space-y-2 p-5">
                <p className="text-body font-semibold text-slate-950">{item.name}</p>
                <p className="text-small text-cyan-700">{item.role}</p>
                <p className="text-body text-slate-600">{item.quote}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

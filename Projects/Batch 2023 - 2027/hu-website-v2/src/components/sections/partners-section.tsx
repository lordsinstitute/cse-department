"use client";

import { motion } from "framer-motion";

import { Container } from "@/components/ui/container";

const PARTNERS = [
  { name: "Lords Skill Academy", short: "LSA" },
  { name: "GitHub", short: "GitHub" },
  { name: "Interledger Foundation", short: "Interledger" },
  { name: "Microsoft", short: "Microsoft" },
] as const;

export function PartnersSection() {
  return (
    <section aria-labelledby="partners-heading" className="bg-white py-12 md:py-14">
      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="space-y-6 rounded-(--radius-xl) border border-cyan-200 bg-white p-6"
        >
          <h2 id="partners-heading" className="text-h3 text-slate-950">
            Backed by organizations that believe in builders.
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNERS.map((partner, index) => (
              <motion.article
                key={partner.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group rounded-(--radius-lg) border border-slate-200 bg-white p-4 text-center"
              >
                <div className="mx-auto inline-flex min-h-10 min-w-24 items-center justify-center rounded-(--radius-md) border border-slate-200 px-3 py-2 text-small font-semibold text-slate-500 transition-colors group-hover:border-cyan-200 group-hover:text-cyan-700">
                  {partner.short}
                </div>
                <p className="mt-2 text-small text-slate-600">{partner.name}</p>
              </motion.article>
            ))}
          </div>

          <p className="text-small text-slate-600">Primary Partner: Lords Skill Academy</p>
        </motion.div>
      </Container>
    </section>
  );
}

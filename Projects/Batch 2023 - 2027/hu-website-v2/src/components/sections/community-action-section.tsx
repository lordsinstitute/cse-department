"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { Container } from "@/components/ui/container";

const EVENT_PHOTOS = [
  { name: "Builders Guild", date: "Jan 2026", src: "/images/events/builders-guild.JPG" },
  { name: "Community Meetup", date: "Feb 2026", src: "/images/events/meetup.JPG" },
  { name: "GitHub Copilot Dev Days", date: "Mar 2026", src: "/images/events/copilot-dev-days.JPG" },
  { name: "DeVQueens", date: "Apr 2026", src: "/images/events/devqueens.JPG" },
  { name: "Open Build Week", date: "Aug 2026", src: "/images/events/open-build-week.jpg" },
] as const;

export function CommunityActionSection() {
  return (
    <section aria-labelledby="gallery-heading" className="bg-white py-16 md:py-20 lg:py-24">
      <Container size="xl">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-8 max-w-3xl space-y-3"
        >
          <p className="text-micro font-bold tracking-[0.16em] text-cyan-700">EVENT GALLERY</p>
          <h2 id="gallery-heading" className="text-h1 text-slate-950">Moments that motivate builders.</h2>
        </motion.header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[10rem]">
          {EVENT_PHOTOS.map((photo, index) => (
            <motion.article
              key={photo.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.06 }}
              className={[
                "group relative overflow-hidden rounded-(--radius-xl) border border-cyan-200",
                index === 0 ? "md:col-span-2 md:row-span-2" : "",
                index === 1 ? "md:col-span-2" : "",
                index === 2 ? "md:col-span-2 md:row-span-2" : "",
                index === 3 ? "md:col-span-2" : "",
                index === 4 ? "md:col-span-2" : "",
              ].join(" ")}
            >
              <Image
                src={photo.src}
                alt={`${photo.name} community photo`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,6,23,0.58)_0%,rgba(2,6,23,0.12)_60%,transparent_100%)]" />
              <div className="absolute bottom-3 left-3">
                <p className="text-small font-semibold text-white">{photo.name}</p>
                <p className="text-micro text-cyan-100">{photo.date}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

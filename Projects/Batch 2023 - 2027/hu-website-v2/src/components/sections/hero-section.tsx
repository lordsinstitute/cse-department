"use client";

import { useRef } from "react";
import Image from "next/image";
import { Code2, GitFork, Users } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const PHOTO_COLLAGE = [
  {
    title: "Builders Guild",
    label: "Builders Guild",
    src: "/images/events/builders-guild.JPG",
    position: "left-0 top-4 w-44 rotate-[-8deg] md:w-52",
    glow: "shadow-[0_18px_42px_rgba(14,165,233,0.26)]",
  },
  {
    title: "Community Meetup",
    label: "Meetup",
    src: "/images/events/meetup.JPG",
    position: "right-2 top-10 w-44 rotate-[7deg] md:w-56",
    glow: "shadow-[0_18px_42px_rgba(249,115,22,0.24)]",
  },
  {
    title: "GitHub Copilot Dev Days",
    label: "Copilot Dev Days",
    src: "/images/events/copilot-dev-days.JPG",
    position: "left-12 top-44 w-50 rotate-[4deg] md:w-64",
    glow: "shadow-[0_18px_42px_rgba(59,130,246,0.24)]",
  },
  {
    title: "DeVQueens Women's Hackathon",
    label: "DeVQueens",
    src: "/images/events/devqueens.JPG",
    position: "right-8 top-56 w-48 rotate-[-6deg] md:w-56",
    glow: "shadow-[0_18px_42px_rgba(139,92,246,0.22)]",
  },
  {
    title: "Open Build Week",
    label: "Open Build Week",
    src: "/images/events/open-build-week.jpg",
    position: "left-1/2 top-[21rem] w-56 -translate-x-1/2 rotate-[1deg] md:w-72",
    glow: "shadow-[0_22px_56px_rgba(6,182,212,0.3)]",
  },
] as const;

const IDENTITY_CARDS = [
  {
    title: "Hackathons",
    description: "Build real projects through collaborative events.",
    Icon: Code2,
  },
  {
    title: "Open Source",
    description: "Contribute, learn and ship with builders.",
    Icon: GitFork,
  },
  {
    title: "Meetups",
    description: "Meet ambitious people building the future.",
    Icon: Users,
  },
] as const;

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });

  const collageY = useTransform(scrollYProgress, [0, 1], [24, -34]);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-white py-16 md:min-h-[88vh] md:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:38px_38px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_15%,rgba(34,211,238,0.18)_0%,transparent_46%),radial-gradient(circle_at_80%_14%,rgba(59,130,246,0.14)_0%,transparent_42%),radial-gradient(circle_at_78%_76%,rgba(249,115,22,0.12)_0%,transparent_42%)]"
      />

      <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, -8, 0] }} transition={{ duration: 8, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut" }} className="pointer-events-none absolute left-[4%] top-[16%] hidden text-small font-semibold text-cyan-600/50 md:block">
        {"<>"}
      </motion.div>
      <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, -10, 0] }} transition={{ duration: 9, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }} className="pointer-events-none absolute left-[10%] top-[54%] hidden text-small font-semibold text-blue-600/40 md:block">
        {"{}"}
      </motion.div>
      <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, -6, 0] }} transition={{ duration: 7, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.2 }} className="pointer-events-none absolute right-[8%] top-[18%] hidden text-small font-semibold text-violet-600/45 md:block">
        ⚡
      </motion.div>
      <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, -9, 0] }} transition={{ duration: 8.5, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.9 }} className="pointer-events-none absolute right-[5%] top-[50%] hidden text-small font-semibold text-cyan-700/45 md:block">
        {"/>"}
      </motion.div>
      <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 7.5, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.35 }} className="pointer-events-none absolute left-[15%] top-[72%] hidden text-micro font-bold tracking-[0.14em] text-orange-600/50 md:block">
        PR
      </motion.div>
      <motion.div aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={{ duration: 7.8, repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.75 }} className="pointer-events-none absolute right-[18%] top-[70%] hidden text-micro font-bold tracking-[0.14em] text-blue-700/45 md:block">
        OSS
      </motion.div>

      <Container size="xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <p className="text-micro font-bold tracking-[0.2em] text-cyan-700">WHERE BUILDERS COME TO SHIP</p>
              <h1 id="hero-heading" className="text-display text-slate-950 md:text-[clamp(3.4rem,8vw,6.3rem)]">
                Build.
                <br />
                <span className="bg-[linear-gradient(90deg,#22D3EE_0%,#3B82F6_50%,#8B5CF6_100%)] bg-clip-text text-transparent">
                  Ship.
                </span>
                <br />
                Grow.
              </h1>
              <p className="max-w-xl text-body-lg text-slate-700">
                For developers, creators, founders and innovators who learn in public, build together and launch real projects.
              </p>
              <p className="max-w-xl text-body text-slate-600">
                Not another tech community.
                <br />
                A movement of people shipping ideas into reality.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg">Join HackUnion</Button>
              <Button size="lg" variant="secondary">Explore Events</Button>
            </div>

            <ul role="list" className="grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="HackUnion identity pillars">
              {IDENTITY_CARDS.map(({ title, description, Icon }) => (
                <motion.li
                  key={title}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="rounded-(--radius-lg) border border-transparent bg-[linear-gradient(white,white)_padding-box,linear-gradient(135deg,rgba(34,211,238,0.6),rgba(59,130,246,0.4),rgba(139,92,246,0.4))_border-box] p-3 shadow-[0_10px_24px_rgba(34,211,238,0.16)]"
                >
                  <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100 text-cyan-700">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <p className="text-body font-semibold text-slate-950">{title}</p>
                  <p className="mt-1 text-small text-slate-600">{description}</p>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            style={{ y: collageY }}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
            className="relative mx-auto h-[30rem] w-full max-w-[38rem]"
          >
            {PHOTO_COLLAGE.map((photo, index) => (
              <motion.article
                key={photo.title}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [0, index % 2 === 0 ? -9 : -12, 0],
                        rotate: [0, index % 2 === 0 ? 1.2 : -1.1, 0],
                      }
                }
                transition={{
                  duration: 6 + index,
                  repeat: reduceMotion ? 0 : Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: index * 0.22,
                }}
                whileHover={{ y: -10, scale: 1.02, rotate: 0 }}
                className={[
                  "group absolute overflow-hidden rounded-(--radius-xl) border border-cyan-200 bg-white",
                  "shadow-[0_10px_24px_rgba(15,23,42,0.1)]",
                  photo.position,
                  photo.glow,
                ].join(" ")}
              >
                <div className="relative h-30 overflow-hidden md:h-38">
                  <Image
                    src={photo.src}
                    alt={`${photo.title} event image`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 48vw, 280px"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(2,6,23,0.52)_0%,rgba(2,6,23,0.1)_60%,transparent_100%)]" />
                </div>
                <div className="space-y-1 p-3">
                  <h2 className="text-small font-semibold text-slate-950 md:text-body">{photo.title}</h2>
                  <p className="text-micro text-cyan-700">{photo.label}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

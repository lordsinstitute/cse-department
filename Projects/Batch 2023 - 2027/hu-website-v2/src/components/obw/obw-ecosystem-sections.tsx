"use client";

import Image from "next/image";

import { Section } from "@/components/ui/section";

import { communityPartners, grantPriorities } from "./data";
import { Reveal, SectionHeading } from "./primitives";

export function ObwEcosystemSections() {
  return (
    <>
      <Section id="community-partners" className="bg-[linear-gradient(180deg,#ffffff_0%,#faf7ff_100%)]">
        <SectionHeading
          eyebrow="Partners"
          title="A flagship initiative powered by trusted ecosystem partners"
          description="OpenBuildWeek is designed as a collaborative ecosystem effort where community leadership, learning depth and grant-backed execution come together."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          {communityPartners.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.07}>
              <article className="space-y-4">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_100%)] text-white shadow-[0_8px_20px_rgba(123,92,250,0.24)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-h3 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">{title}</h3>
                  <p className="mt-3 text-body text-[#475569] [font-family:var(--font-obw-body)]">{description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="interledger-foundation" className="bg-white">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-[24px] border-2 border-[#E5E7EB] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
              <div className="border-b border-[#E5E7EB] bg-[linear-gradient(135deg,#081A4B_0%,#312E81_46%,#5B3CC4_100%)] p-6 text-white md:p-8">
                <p className="text-micro font-semibold tracking-[0.22em] text-[#f5d76e] [font-family:var(--font-obw-body)]">
                  SUPPORTED THROUGH INTERLEDGER FOUNDATION LOCAL IMPACT GRANT
                </p>
                <h2 className="mt-4 text-h1 [font-family:var(--font-obw-heading)]">
                  Structured support for open innovation outcomes.
                </h2>
                <p className="mt-4 max-w-2xl text-body-lg text-white/85 [font-family:var(--font-obw-body)]">
                  Grant support helps OpenBuildWeek create practical learning opportunities, stronger open technology
                  outputs and a visible pipeline of student-led solutions that can scale beyond the program.
                </p>
              </div>

              <div className="grid gap-4 p-6 md:p-8">
                {grantPriorities.map((priority, index) => (
                  <Reveal key={priority} delay={index * 0.05}>
                    <div className="rounded-(--radius-lg) border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-4 text-body text-[#475569] [font-family:var(--font-obw-body)]">
                      {priority}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <aside className="overflow-hidden rounded-[24px] border-2 border-[#E5E7EB] bg-white p-4 md:p-5 shadow-[0_4px_12px_rgba(0,0,0,0.04)]" aria-label="Open Build Week visual summary">
              <div className="relative overflow-hidden rounded-[1.4rem]">
                <Image
                  src="/images/events/open-build-week.jpg"
                  alt="Open Build Week session showing participants learning and building together"
                  width={900}
                  height={1200}
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,23,42,0.86)_0%,rgba(15,23,42,0.08)_55%,transparent_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-micro tracking-[0.22em] text-[#f5d76e] [font-family:var(--font-obw-body)]">WHY THIS MATTERS</p>
                  <p className="mt-3 max-w-sm text-body font-medium [font-family:var(--font-obw-body)]">
                    OpenBuildWeek creates a clear path for students to become builders who can launch meaningful projects in real communities.
                  </p>
                </div>
              </div>

              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-(--radius-lg) border border-[#E5E7EB] bg-white p-4">
                  <dt className="text-small text-[#475569] [font-family:var(--font-obw-body)]">Primary focus</dt>
                  <dd className="mt-1 text-body font-semibold text-[#081A4B] [font-family:var(--font-obw-heading)]">Builder-led open innovation</dd>
                </div>
                <div className="rounded-(--radius-lg) border border-[#E5E7EB] bg-white p-4">
                  <dt className="text-small text-[#475569] [font-family:var(--font-obw-body)]">Long-term value</dt>
                  <dd className="mt-1 text-body font-semibold text-[#081A4B] [font-family:var(--font-obw-heading)]">Reusable projects and stronger local ecosystems</dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
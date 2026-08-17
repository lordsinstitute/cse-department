"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/ui/section";

import { faqs } from "./data";
import {
  ObwLogo,
  Reveal,
  SectionHeading,
  primaryLinkClassName,
  secondaryLinkClassName,
} from "./primitives";

export function ObwFaqCtaSection() {
  return (
    <>
      <Section id="faq" className="bg-[linear-gradient(180deg,#faf7ff_0%,#ffffff_100%)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions before the program begins"
            description="OpenBuildWeek is built to be structured, premium and practical for ambitious learners and builders ready to create impact."
          />

          <div className="space-y-1">
            {faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 0.04}>
                <details className="group border-b border-[#E5E7EB] py-5 transition-all duration-300 hover:border-[#7C5CFA]/50">
                  <summary className="cursor-pointer list-none pr-8 text-h3 text-[#081A4B] marker:hidden [font-family:var(--font-obw-heading)]">
                    {faq.question}
                  </summary>
                  <p className="mt-4 text-body text-[#475569] [font-family:var(--font-obw-body)]">{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="final-cta" className="bg-white pb-20 md:pb-24 lg:pb-28">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-[#E5E7EB] bg-[linear-gradient(135deg,#081A4B_0%,#312E81_54%,#5B3CC4_100%)] px-6 py-8 text-white shadow-[0_30px_90px_rgba(15,23,42,0.2)] md:px-10 md:py-12">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="max-w-3xl">
                <ObwLogo invert className="mb-5" />
                <p className="text-micro tracking-[0.22em] text-[#f5d76e] [font-family:var(--font-obw-body)]">FINAL CTA</p>
                <h2 className="mt-4 text-h1 text-white [font-family:var(--font-obw-heading)]">Build solutions that create impact.</h2>
                <p className="mt-4 text-body-lg text-slate-200 [font-family:var(--font-obw-body)]">
                  OpenBuildWeek is a launchpad for future builders. Join the program, support the mission or help shape
                  the next generation of student-led innovation.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                <Link href="/contact" className={primaryLinkClassName}>
                  Join OpenBuildWeek
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/community" className={secondaryLinkClassName}>
                  Explore the community
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
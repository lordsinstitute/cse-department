"use client";

import { ArrowUpRight } from "lucide-react";

import { Section } from "@/components/ui/section";

import {
  eventJourney,
  impactGoals,
  learningTracks,
  timelineItems,
  whatIsOpenBuildWeek,
} from "./data";
import { Reveal, SectionHeading } from "./primitives";

export function ObwProgramSections() {
  return (
    <>
      <Section id="what-is-obw" className="bg-white py-16 md:py-20 lg:py-28">
        <SectionHeading
          eyebrow="What is OpenBuildWeek"
          title="A premium 6-week program built for future-ready builders"
          description="OpenBuildWeek is not a generic hackathon. It is a structured journey where students learn by doing, build with mentors and collaborate for measurable impact."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          {whatIsOpenBuildWeek.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="space-y-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_100%)] text-white shadow-[0_8px_20px_rgba(123,92,250,0.24)]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-h3 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">{title}</h3>
                  <p className="mt-3 text-body text-[#475569] [font-family:var(--font-obw-body)]">{description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="timeline" className="bg-white py-16 md:py-20 lg:py-28">
        <SectionHeading
          eyebrow="Journey"
          title="Learn to build, build to connect, connect to create impact"
          description="The six-week timeline is designed for steady progress, practical learning and visible outcomes at every stage."
        />

        <ol className="mt-16 space-y-1">
          {timelineItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <li className="border-b border-[#E5E7EB] py-6">
                <div className="flex items-start gap-6">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#081A4B] text-body font-bold text-white [font-family:var(--font-obw-heading)]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                      <h3 className="text-h3 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">{item.title}</h3>
                      <span className="text-small text-[#5B3CC4] font-semibold [font-family:var(--font-obw-body)]">{item.phase}</span>
                    </div>
                    <p className="text-body text-[#475569] [font-family:var(--font-obw-body)]">{item.description}</p>
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section id="tracks" className="bg-white py-16 md:py-20 lg:py-28">
        <SectionHeading
          eyebrow="Tracks"
          title="Choose a track, then ship with purpose"
          description="Each track combines curriculum, mentorship and project execution so ideas move from concept to meaningful prototype outcomes."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {learningTracks.map(({ title, description, outcomes, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.05}>
              <article className="border-l-4 border-[#7C5CFA] pl-6 space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_100%)] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-h3 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">{title}</h3>
                  <p className="mt-2 text-body text-[#475569] [font-family:var(--font-obw-body)]">{description}</p>
                </div>
                <div>
                  <p className="text-small font-semibold text-[#081A4B] [font-family:var(--font-obw-body)]">Builders work toward:</p>
                  <ul className="mt-3 space-y-2">
                    {outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2 text-body text-[#475569] [font-family:var(--font-obw-body)]">
                        <ArrowUpRight className="mt-0.5 h-4 w-4 flex-none text-[#7C5CFA]" aria-hidden="true" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="event-journey" className="bg-white py-16 md:py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
          <SectionHeading
            eyebrow="Event journey"
            title="A clear flow from entry to impact"
            description="Participants move through a defined experience that keeps teams aligned, supported and accountable to outcomes."
          />

          <div className="space-y-1">
            {eventJourney.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <div className="border-b border-[#E5E7EB] py-5 flex gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[linear-gradient(135deg,#5B3CC4_0%,#7C5CFA_100%)] text-small font-semibold text-white [font-family:var(--font-obw-heading)]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-h3 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">{step.title}</h3>
                    <p className="mt-2 text-body text-[#475569] [font-family:var(--font-obw-body)]">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="impact-goals" className="bg-white py-16 md:py-20 lg:py-28">
        <SectionHeading
          eyebrow="Impact"
          title="Outcomes we measure"
          description="OpenBuildWeek tracks success through builder reach, campus activation and mission-focused execution quality."
          centered
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {impactGoals.map((goal, index) => (
            <Reveal key={goal.label} delay={index * 0.05}>
              <article className="space-y-4 text-center">
                <p className="text-[clamp(3rem,8vw,4.5rem)] font-bold text-[#5B3CC4] [font-family:var(--font-obw-heading)]">{goal.value}</p>
                <div>
                  <h3 className="text-h3 text-[#081A4B] [font-family:var(--font-obw-heading)] font-bold">{goal.label}</h3>
                  <p className="mt-2 text-body text-[#475569] [font-family:var(--font-obw-body)]">{goal.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function EventsSection() {
  return (
    <section aria-labelledby="events-heading" className="relative py-16 md:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-96 bg-[radial-gradient(circle_at_bottom_right,color-mix(in_oklab,var(--color-brand)_18%,transparent)_0%,transparent_54%)]"
      />
      <Container>
        <div className="space-y-10">
          <header className="max-w-3xl space-y-3">
            <p className="text-micro font-bold text-brand tracking-wide">THIS SEASON</p>
            <h2 id="events-heading" className="text-h1 text-foreground">
              Hackathons that spark movements.
            </h2>
            <p className="text-body-lg text-foreground-secondary">
              Join thousands of builders shipping projects, learning from experts, and building lifelong connections at HackUnion events.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-(--radius-xl) border border-accent/40 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-accent)_10%,var(--color-surface))_0%,color-mix(in_oklab,var(--color-brand)_8%,var(--color-surface))_100%)] p-7 space-y-3">
              <h3 className="text-h3 text-foreground">Regional Hackathons</h3>
              <p className="text-small text-foreground-secondary">48-hour events where you ship a working project and connect with fellow builders in your region.</p>
            </div>
            <div className="rounded-(--radius-xl) border border-brand/40 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-brand)_10%,var(--color-surface))_0%,color-mix(in_oklab,var(--color-accent)_8%,var(--color-surface))_100%)] p-7 space-y-3">
              <h3 className="text-h3 text-foreground">Global Competitions</h3>
              <p className="text-small text-foreground-secondary">Compete for prizes, showcase your work, and level up alongside the world&apos;s most ambitious builders.</p>
            </div>
          </div>

          <Button size="lg">See Event Calendar</Button>
        </div>
      </Container>
    </section>
  );
}

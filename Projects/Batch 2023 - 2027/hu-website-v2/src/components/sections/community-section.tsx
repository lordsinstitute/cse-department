import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const COMMUNITY_VALUES = [
  { emoji: "🚀", label: "Ship First" },
  { emoji: "💡", label: "Learn Together" },
  { emoji: "🌍", label: "Global Network" },
  { emoji: "🔓", label: "Open Source" },
] as const;

export function CommunitySection() {
  return (
    <section aria-labelledby="community-heading" className="bg-muted/60 py-16 md:py-24 lg:py-28">
      <Container>
        <div className="space-y-10">
          <header className="max-w-3xl space-y-3">
            <p className="text-micro font-bold text-accent tracking-wide">OUR CULTURE</p>
            <h2 id="community-heading" className="text-h1 text-foreground">
              Builders supporting builders.
            </h2>
            <p className="text-body-lg text-foreground-secondary">
              HackUnion is a movement of people who code, design and build. We celebrate shipping over perfection, learning over gatekeeping, and community over competition.
            </p>
          </header>

          <ul role="list" className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {COMMUNITY_VALUES.map(({ emoji, label }) => (
              <li
                key={label}
                className="rounded-(--radius-lg) border border-border-subtle/60 bg-background px-4 py-5 text-center space-y-2 hover:border-brand/40 transition-colors"
              >
                <div className="text-3xl">{emoji}</div>
                <p className="text-small font-semibold text-foreground">{label}</p>
              </li>
            ))}
          </ul>

          <Button size="lg">Join Discord Community</Button>
        </div>
      </Container>
    </section>
  );
}

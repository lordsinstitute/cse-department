import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_25%_0%,color-mix(in_oklab,var(--color-brand)_18%,transparent)_0%,transparent_44%),radial-gradient(circle_at_80%_20%,color-mix(in_oklab,var(--color-brand-soft)_20%,transparent)_0%,transparent_38%)]" />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

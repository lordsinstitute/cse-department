"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape, return focus to toggle button
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  // Manage inert so keyboard/AT cannot reach hidden menu content
  useEffect(() => {
    const menu = mobileMenuRef.current;
    if (!menu) return;
    if (menuOpen) {
      menu.removeAttribute("inert");
    } else {
      menu.setAttribute("inert", "");
    }
  }, [menuOpen]);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/80 bg-background/85 backdrop-blur-xl">
      {/* ── Main bar ── */}
      <Container className="flex h-16 items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className="text-small font-semibold tracking-wide text-foreground"
          onClick={() => setMenuOpen(false)}
        >
          HackUnion
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navigation.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-small text-foreground-secondary transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle className="hidden md:inline-flex" />

          {/* Desktop CTA */}
          <Button size="sm" variant="primary" className="hidden md:inline-flex">
            Join Community
          </Button>

          {/* Mobile hamburger */}
          <button
            ref={toggleButtonRef}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-(--radius-md)",
              "text-foreground-secondary transition-colors hover:bg-muted hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45",
              "md:hidden",
            )}
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* ── Mobile menu panel ── */}
      {/*
       * CSS grid-template-rows trick:
       * 0fr → collapses the row to zero height (content hidden)
       * 1fr → expands to natural content height
       * The inner overflow-hidden div clips content during the transition.
       * `inert` attribute (managed above) prevents focus/AT access when closed.
       */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        aria-hidden={menuOpen ? undefined : true}
        className="grid transition-[grid-template-rows] duration-200 ease-out md:hidden"
        style={{ gridTemplateRows: menuOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border-subtle/80 bg-background">
            <Container className="flex flex-col gap-1 py-4">
              <div className="mb-2 flex items-center justify-end px-2">
                <ThemeToggle />
              </div>

              {navigation.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-(--radius-md) px-3 py-2.5 text-small text-foreground-secondary",
                    "transition-colors hover:bg-muted hover:text-foreground",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/45",
                  )}
                >
                  {label}
                </Link>
              ))}

              <div className="mt-3 border-t border-border-subtle/60 pt-4">
                <Button
                  size="md"
                  variant="primary"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  Join Community
                </Button>
              </div>
            </Container>
          </div>
        </div>
      </div>
    </header>
  );
}

import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

import { Container } from "./container";
import type { ContainerSize } from "./container";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  containerSize?: ContainerSize;
  muted?: boolean;
}

export function Section({
  className,
  containerSize = "xl",
  muted = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-12 md:py-16 lg:py-20",
        muted && "bg-muted/60",
        className,
      )}
      {...props}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}

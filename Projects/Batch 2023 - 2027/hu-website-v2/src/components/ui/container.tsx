import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

const sizeClassMap: Record<ContainerSize, string> = {
  sm: "max-w-(--container-sm)",
  md: "max-w-(--container-md)",
  lg: "max-w-(--container-lg)",
  xl: "max-w-(--container-xl)",
  full: "max-w-none",
};

export function Container({
  className,
  size = "xl",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-(--spacing-page-gutter)",
        sizeClassMap[size],
        className,
      )}
      {...props}
    />
  );
}

"use client";

import { useLayout } from "./layout-context";
import { cn } from "@/lib/utils";

export function MainContentWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isFluid } = useLayout();

  return (
    <div
      className={cn(
        "transition-all duration-300 ease-in-out",
        isFluid ? "w-full" : "container mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
}

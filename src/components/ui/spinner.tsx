import { cn } from "@/lib/utils";
import { IconLoader } from "@tabler/icons-react";
import React from "react";

export function Spinner({ className, ...props }: React.ComponentProps<"svg"> & { show?: boolean }) {
  const { show, ...svgProps } = props as { show?: boolean };

  return (
    <IconLoader
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...svgProps}
    />
  );
}

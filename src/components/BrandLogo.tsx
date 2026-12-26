import React from "react";
import { cn } from "@/lib/format";

/** The client's own wordmark, cut out of the supplied artwork. */
export function BrandLogo({
  dark = false,
  className,
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <img
      src={dark ? "/images/logo-on-dark.png" : "/images/logo-on-light.png"}
      alt="TAKSH School of Applied Studies"
      width={640}
      height={193}
      className={cn("h-11 w-auto select-none", className)}
    />
  );
}

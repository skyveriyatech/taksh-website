import React from "react";
import { cn } from "@/lib/format";

export function BrandLogo({
  compact = false,
  dark = false,
}: {
  compact?: boolean;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded font-display text-base font-semibold tracking-tight",
          dark ? "bg-white text-brand" : "bg-brand text-white"
        )}
      >
        T
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "text-[15px] font-bold tracking-[0.14em] uppercase",
              dark ? "text-white" : "text-ink"
            )}
          >
            Taksh
          </span>
          <span
            className={cn(
              "text-[10px] font-medium tracking-[0.18em] uppercase mt-0.5",
              dark ? "text-white/60" : "text-ink-muted"
            )}
          >
            Studies
          </span>
        </div>
      )}
    </div>
  );
}

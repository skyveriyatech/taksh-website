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
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center border font-display text-sm italic font-medium",
          dark
            ? "border-white/30 text-white"
            : "border-ink text-ink"
        )}
      >
        T
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "text-[15px] font-semibold tracking-[0.26em] uppercase",
              dark ? "text-white" : "text-ink"
            )}
          >
            Taksh
          </span>
          <span
            className={cn(
              "text-[9px] font-medium tracking-[0.28em] uppercase mt-1",
              dark ? "text-white/55" : "text-ink-muted"
            )}
          >
            Art · Law · Market
          </span>
        </div>
      )}
    </div>
  );
}

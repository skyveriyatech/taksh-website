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
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold tracking-tight shadow-xs",
          dark ? "bg-white text-brand" : "bg-brand text-white"
        )}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6.5C4 5.67 4.67 5 5.5 5H18.5C19.33 5 20 5.67 20 6.5V8.5H13.5V19H10.5V8.5H4V6.5Z"
            fill="currentColor"
          />
          <circle cx="17.5" cy="16.5" r="2.5" fill="#F59E0B" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-xl font-semibold tracking-tight",
              dark ? "text-white" : "text-ink"
            )}
          >
            TAKSH
          </span>
          <span
            className={cn(
              "text-[10px] font-semibold uppercase tracking-[0.18em] mt-0.5",
              dark ? "text-white/70" : "text-ink-muted"
            )}
          >
            Studies
          </span>
        </div>
      )}
    </div>
  );
}

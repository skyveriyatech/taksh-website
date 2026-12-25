"use client";

import React, { useState } from "react";
import { cn } from "@/lib/format";

export function LazyImage({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#eeebe4]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 img-shimmer"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        className={cn(
          "h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          loaded ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-[1.03] blur-xs",
          className
        )}
      />
    </div>
  );
}

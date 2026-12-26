import React from "react";

/** Green opening band for inner pages, with an optional slanted photograph. */
export function PageHero({
  title,
  intro,
  image,
  children,
}: {
  title: string;
  intro?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div className="wrap relative z-10">
        <div className={image ? "py-14 lg:w-1/2 lg:py-24" : "max-w-4xl py-14 lg:py-20"}>
          <h1 className="font-display text-[clamp(2.3rem,4.6vw,4rem)] !leading-[1.07]">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              {intro}
            </p>
          )}
          {children}
        </div>
      </div>
      {image && (
        <div className="hero-photo h-72 overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
          <img src={image} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </section>
  );
}

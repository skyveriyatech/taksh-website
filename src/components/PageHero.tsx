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
        <div className={image ? "py-16 lg:w-[42%] lg:py-32" : "max-w-3xl py-16 lg:py-28"}>
          <h1 className="h-page">
            {title}
          </h1>
          {intro && (
            <p className="lead max-w-xl text-white/85">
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

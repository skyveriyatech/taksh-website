"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/format";

interface View {
  x: number;
  y: number;
  zoom: number;
}

interface Reading {
  name: string;
  question: string;
  options: string[];
  /** Index of the right answer, or null where the question is open. */
  answer: number | null;
  verdict: string;
  reveal: string;
  before: View;
  after: View;
  link: { href: string; label: string };
}

const WHOLE: View = { x: 0.5, y: 0.5, zoom: 1 };

// Facts follow the museum's own record: clevelandart.org/art/2013.327
const READINGS: Reading[] = [
  {
    name: "Art",
    question: "How tall do you think the painted portrait is, without its borders?",
    options: ["About 4 cm", "About 12 cm", "About 28 cm"],
    answer: 0,
    verdict: "It is 4.3 cm tall, about the size of a postage stamp.",
    reveal:
      "It was made to be worn. The portrait began as a jewel in a gemstone setting, for family and supporters at the court of Shah Jahan. Only later was it mounted on an album page. Knowing what an object was for changes everything you see in it.",
    before: WHOLE,
    after: { x: 0.475, y: 0.49, zoom: 2.5 },
    link: { href: "/about", label: "How TAKSH teaches" },
  },
  {
    name: "Law",
    question: "This is its published ownership record. Where is the gap?",
    options: ["Before Spencer-Churchill", "Between 1965 and 1986", "Between 2001 and 2013"],
    answer: 0,
    verdict: "Everything before Captain Spencer-Churchill is missing.",
    reveal:
      "He was born in 1876; the portrait dates from about 1635. The record is silent on more than two centuries. A gap is not proof of a problem, but it is the first thing an art lawyer asks about. In India, the Antiquities and Art Treasures Act, 1972 would also restrict its export.",
    before: { x: 0.475, y: 0.49, zoom: 1.35 },
    after: { x: 0.475, y: 0.49, zoom: 1.35 },
    link: {
      href: "/courses/art-law-authentication-provenance",
      label: "Art Law, Authentication & Provenance",
    },
  },
  {
    name: "Business",
    question: "The flowered borders were added decades later, around the 1700s. What do they do to its value?",
    options: ["Lower it, the work was altered", "Raise it, they show it was treasured", "It depends on the buyer"],
    answer: null,
    verdict: "A specialist could argue all three.",
    reveal:
      "One collector discounts a remounted work. Another pays more for proof that it was cherished. The market also weighs a named prince, an imperial court, and a 1965 Christie’s sale from the collection of a cousin of Winston Churchill. Value is an argument, and you can learn to make it.",
    before: { x: 0.5, y: 0.1, zoom: 2 },
    after: WHOLE,
    link: {
      href: "/courses/art-business-entrepreneurship",
      label: "Art Business & Entrepreneurship",
    },
  },
];

const OWNERS = [
  { when: "Until 1965", who: "Capt. E. G. Spencer-Churchill, England" },
  { when: "24 June 1965", who: "Christie’s, London, lot 9" },
  { when: "1965–1986", who: "Robert Moore, Los Angeles" },
  { when: "1986–2013", who: "The Benkaim collection, Beverly Hills" },
  { when: "Since 2013", who: "The Cleveland Museum of Art" },
];

function frame({ x, y, zoom }: View): React.CSSProperties {
  const shift = (c: number) => Math.min(0, Math.max(1 - zoom, 0.5 - c * zoom)) * 100;
  return { transform: `translate(${shift(x)}%, ${shift(y)}%) scale(${zoom})` };
}

/** One real artwork, read as art, law and business. Guess first, then learn. */
export function ThreeReadings() {
  const [active, setActive] = useState(0);
  const [guesses, setGuesses] = useState<(number | null)[]>(READINGS.map(() => null));
  const reading = READINGS[active];
  const guess = guesses[active];
  const answered = guess !== null;

  const pick = (i: number) =>
    setGuesses((g) => g.map((old, n) => (n === active ? i : old)));

  return (
    <section id="readings" className="scroll-mt-20 bg-brand py-20 text-white lg:py-28">
      <div className="wrap">
        <h2 className="h-section">Try a two-minute lesson</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
          One portrait, read three ways. Prince Murad Bakhsh was painted around
          1635, and has since been a jewel, an album page, an auction lot and a
          museum piece. Make a guess, then see how each discipline thinks.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-6">
            <div className="aspect-[3174/3400] overflow-hidden shadow-[0_24px_60px_rgb(0_0_0/0.4)]">
              <img
                src="/images/art/murad-bakhsh.webp"
                alt="Profile portrait of a Mughal prince in a plumed turban holding a flower, set within wide red, blue and gold floral borders"
                loading="lazy"
                style={frame(answered ? reading.after : reading.before)}
                className="h-full w-full origin-top-left transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              />
            </div>
            <figcaption className="mt-4 text-sm text-white/65">
              Portrait of Murad Bakhsh, gum tempera and gold on paper.{" "}
              <a
                href="https://clevelandart.org/art/2013.327"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-white"
              >
                The Cleveland Museum of Art
              </a>
            </figcaption>
          </figure>

          <div className="lg:col-span-6">
            <div className="flex gap-8 border-b border-white/25" role="group" aria-label="Choose a reading">
              {READINGS.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={cn(
                    "-mb-px min-h-12 border-b-2 pb-3 font-display text-2xl transition-colors sm:text-3xl",
                    i === active
                      ? "border-gold text-gold"
                      : "border-transparent text-white/65 hover:text-white"
                  )}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <h3 className="mt-8 text-xl font-medium leading-snug sm:text-2xl">
              {reading.question}
            </h3>

            {reading.name === "Law" && (
              <ol className="mt-6 border-l border-white/35 pl-6">
                <li
                  className={cn(
                    "relative -ml-6 border-l-2 border-dashed pb-4 pl-6 transition-colors",
                    answered ? "border-gold text-gold" : "border-brand text-white"
                  )}
                >
                  <span className="block text-sm opacity-80">About 1635</span>
                  {answered ? "Mughal court. Then no published record." : "Mughal court"}
                </li>
                {OWNERS.map((o) => (
                  <li key={o.when} className="pb-3">
                    <span className="block text-sm text-white/65">{o.when}</span>
                    {o.who}
                  </li>
                ))}
              </ol>
            )}

            <div className="mt-6 grid gap-3">
              {reading.options.map((option, i) => {
                const correct = answered && reading.answer === i;
                const chosen = guess === i;
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={answered}
                    onClick={() => pick(i)}
                    className={cn(
                      "flex min-h-[52px] items-center justify-between gap-4 border px-5 py-3 text-left text-lg transition-colors",
                      !answered && "border-white/45 hover:border-gold hover:bg-white/10",
                      correct && "border-gold bg-gold text-ink",
                      answered && !correct && (chosen ? "border-white" : "border-white/20 text-white/60")
                    )}
                  >
                    {option}
                    {chosen && <span className="shrink-0 text-sm">Your guess</span>}
                  </button>
                );
              })}
            </div>

            <div aria-live="polite">
              {answered && (
                <div key={active} className="animate-fade-up mt-8">
                  <p className="font-display text-2xl text-gold">{reading.verdict}</p>
                  <p className="mt-3 text-lg leading-relaxed text-white/90">{reading.reveal}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                    {active < READINGS.length - 1 && (
                      <button
                        type="button"
                        onClick={() => setActive(active + 1)}
                        className="btn btn-gold"
                      >
                        Now read it as {READINGS[active + 1].name.toLowerCase()}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                    <Link
                      href={reading.link.href}
                      className={cn(
                        active === READINGS.length - 1
                          ? "btn btn-gold"
                          : "py-2 font-medium underline underline-offset-4 hover:text-gold"
                      )}
                    >
                      {reading.link.label}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

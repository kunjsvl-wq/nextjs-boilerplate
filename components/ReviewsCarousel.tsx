"use client";

import { useEffect, useState } from "react";
import { ChevronIcon, StarIcon } from "./Icons";

type Review = { name: string; stars: number; text: string };

export default function ReviewsCarousel({ reviews, interval = 5000 }: { reviews: Review[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = reviews.length;

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(id);
  }, [paused, count, interval]);

  const go = (i: number) => setIndex((i + count) % count);

  return (
    <div
      className="relative mx-auto max-w-3xl"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-3xl">
        <ul
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {reviews.map((r, i) => (
            <li
              key={i}
              className="w-full shrink-0 px-1"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
            >
              <figure className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-xl shadow-coffee/10 sm:p-10">
                <div className="flex gap-1 text-tan" aria-label={`${r.stars} out of 5 stars`} role="img">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <StarIcon key={s} className={`h-5 w-5 ${s < r.stars ? "" : "opacity-25"}`} />
                  ))}
                </div>
                <blockquote className="mt-5 text-lg leading-relaxed text-coffee sm:text-xl">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-coffee font-display text-xl text-cream">
                    {r.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-coffee">{r.name}</span>
                    <span className="block text-xs text-coffee/60">Google review</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(index - 1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-coffee/20 text-coffee transition hover:bg-coffee hover:text-cream"
          aria-label="Previous review"
        >
          <ChevronIcon className="h-5 w-5 rotate-180" />
        </button>
        <div className="flex">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === index}
              className="flex h-11 w-7 items-center justify-center"
            >
              <span
                className={`block h-2 rounded-full transition-all ${i === index ? "w-6 bg-coffee" : "w-2 bg-coffee/25"}`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-coffee/20 text-coffee transition hover:bg-coffee hover:text-cream"
          aria-label="Next review"
        >
          <ChevronIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

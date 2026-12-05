"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { formatPrice, type MenuItem } from "@/data/content";
import { VegMark } from "./Icons";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function MenuTabs({ categories, items }: { categories: string[]; items: MenuItem[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    tabRefs.current[i]?.focus();
    tabRefs.current[i]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") select((active + 1) % categories.length);
    if (e.key === "ArrowLeft") select((active - 1 + categories.length) % categories.length);
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Menu categories"
        className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        onKeyDown={onKey}
      >
        {categories.map((c, i) => (
          <button
            key={c}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            role="tab"
            id={`tab-${slug(c)}`}
            aria-selected={active === i}
            aria-controls={`panel-${slug(c)}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`shrink-0 snap-start rounded-full border px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition ${
              active === i
                ? "border-coffee bg-coffee text-cream shadow-md"
                : "border-coffee/20 bg-white/60 text-coffee hover:border-coffee/50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {categories.map((c, i) => {
        const list = items.filter((it) => it.category === c);
        return (
          <div
            key={c}
            role="tabpanel"
            id={`panel-${slug(c)}`}
            aria-labelledby={`tab-${slug(c)}`}
            hidden={active !== i}
            className="mt-8"
          >
            <ul className="grid gap-x-12 gap-y-1 md:grid-cols-2">
              {list.map((it) => (
                <li key={it.name} className="flex items-baseline gap-3 border-b border-dashed border-coffee/20 py-3.5">
                  {it.veg && <VegMark className="translate-y-0.5 self-center" />}
                  <span className="font-medium text-coffee">{it.name}</span>
                  {it.jain && (
                    <span className="rounded bg-tan/30 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-coffee">
                      Jain
                    </span>
                  )}
                  <span className="ml-auto font-display text-xl tracking-wide text-coffee-light">
                    {formatPrice(it.price)}
                  </span>
                </li>
              ))}
              {list.length === 0 && <li className="py-4 text-coffee/60">Items coming soon.</li>}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

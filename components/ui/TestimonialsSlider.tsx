"use client";

import { useRef, useState } from "react";
import type { Testimonial } from "@/lib/site";

export default function TestimonialsSlider({
  items,
}: {
  items: Testimonial[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scrollByCard(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("article");
    const amount = card ? card.offsetWidth + 24 : track.clientWidth;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("article");
    const step = card ? card.offsetWidth + 24 : track.clientWidth;
    setActive(Math.round(track.scrollLeft / step));
  }

  return (
    <div className="relative mt-12">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((testimonial) => (
          <article
            key={testimonial.name}
            className="snap-start shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition hover-card flex flex-col"
          >
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={testimonial.image}
                alt={testimonial.name}
                loading="lazy"
                className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0 bg-white"
              />
              <div className="min-w-0">
                <div className="text-sm font-bold text-navy truncate">
                  {testimonial.name}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {testimonial.role}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600 flex-1">
              “{testimonial.text}”
            </p>
          </article>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous testimonial"
        onClick={() => scrollByCard(-1)}
        className="absolute -left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-lg text-navy hover:text-accent transition hidden sm:flex items-center justify-center"
      >
        <i className="fa-solid fa-chevron-left" />
      </button>
      <button
        type="button"
        aria-label="Next testimonial"
        onClick={() => scrollByCard(1)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-lg text-navy hover:text-accent transition hidden sm:flex items-center justify-center"
      >
        <i className="fa-solid fa-chevron-right" />
      </button>

      <div className="mt-6 flex justify-center gap-2">
        {items.map((item, index) => (
          <span
            key={item.name}
            className={`h-1.5 rounded-full transition-all ${
              active === index ? "w-6 bg-accent" : "w-1.5 bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

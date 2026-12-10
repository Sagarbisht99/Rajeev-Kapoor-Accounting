"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "Their transaction advisory team brought a level of financial rigour that gave our board complete confidence in the deal.",
    role: "CFO",
    org: "Listed Infrastructure Conglomerate",
  },
  {
    quote:
      "They have been our advisors for over fifteen years. They understand our business as well as we do.",
    role: "Managing Director",
    org: "Private Family Office, Delhi",
  },
  {
    quote:
      "When we faced a complex regulatory matter, they were the only firm we trusted to handle it with the required discretion and expertise.",
    role: "Group General Counsel",
    org: "Leading NBFC",
  },
  {
    quote:
      "Their team set up our entity, registrations and compliance calendar end to end. We could focus entirely on launching the business.",
    role: "Founder",
    org: "D2C Start-up, Noida",
  },
  {
    quote:
      "The audit was thorough, well-planned and finished well before the statutory deadline. Communication throughout was excellent.",
    role: "Finance Head",
    org: "Manufacturing Group",
  },
  {
    quote:
      "Clear, practical advice on a complex tax position. They explained every option before we decided.",
    role: "Promoter",
    org: "Real Estate Developer",
  },
];

export default function TestimonialSlider() {
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const maxIndex = Math.max(0, testimonials.length - perView);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      setPerView(width >= 1024 ? 3 : width >= 640 ? 2 : 1);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    setIndex((current) => Math.min(current, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (paused || reducedMotion || maxIndex === 0) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, maxIndex]);

  const goTo = (next: number) => {
    setIndex(Math.min(Math.max(next, 0), maxIndex));
  };

  return (
    <section
      className="testimonials py-16 lg:py-24"
      id="testimonials"
      aria-labelledby="testimonials-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="text-center">
          <span className="testimonials__eyebrow text-xs font-bold uppercase">
            What Our Clients Say
          </span>
          <h2
            id="testimonials-title"
            className="mt-3 text-2xl sm:text-3xl font-bold text-white"
          >
            Trusted voices from long-standing relationships
          </h2>
        </div>

        <div className="mt-12 -mx-3 overflow-hidden">
          <div
            className="flex motion-reduce:transition-none"
            style={{
              transform: `translateX(-${index * (100 / perView)}%)`,
              transition: "transform .6s cubic-bezier(.22,1,.36,1)",
            }}
            role="group"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            {testimonials.map((item, itemIndex) => (
              <div
                key={item.role}
                className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-3"
                aria-hidden={
                  itemIndex < index || itemIndex >= index + perView
                }
              >
                <figure className="testimonial-card rounded-sm">
                  <span className="testimonial-mark" aria-hidden="true">
                    &ldquo;
                  </span>
                  <blockquote className="testimonial-quote mt-6">
                    {item.quote}
                  </blockquote>
                  <div className="testimonial-divider" aria-hidden="true" />
                  <figcaption className="mt-auto">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      {item.role}
                    </p>
                    <p className="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-white/55">
                      {item.org}
                    </p>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            className="testimonial-arrow"
          >
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, dot) => (
              <button
                key={dot}
                type="button"
                aria-label={`Go to testimonial ${dot + 1}`}
                aria-current={dot === index ? "true" : undefined}
                onClick={() => goTo(dot)}
                className={`testimonial-dot${dot === index ? " is-active" : ""}`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => goTo(index + 1)}
            disabled={index === maxIndex}
            className="testimonial-arrow"
          >
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { identity } from "@/lib/site";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-20 left-4 sm:left-7 z-50 flex flex-col gap-3 items-start print:hidden">
      <button
        type="button"
        id="scroll-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`group flex items-center gap-2 transition-all duration-300 ${
          showTop ? "opacity-100" : "opacity-0 pointer-events-none translate-y-2"
        }`}
      >
        <span className="w-12 h-12 rounded-full bg-white border border-slate-200 text-navy flex items-center justify-center text-lg shadow-lg hover:bg-navy hover:text-white hover:scale-110 transition-all duration-300">
          <i className="fa-solid fa-arrow-up" />
        </span>
        <span className="text-xs font-semibold text-navy bg-white px-3 py-1.5 rounded-full shadow border border-slate-100 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap hidden sm:block">
          Back to top
        </span>
      </button>

      <a
        href={`https://wa.me/${identity.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex items-center gap-2"
      >
        <span className="wa-pulse w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center text-xl hover:scale-110 transition-transform duration-300">
          <i className="fa-brands fa-whatsapp" />
        </span>
        <span className="text-xs font-semibold text-navy bg-white px-3 py-1.5 rounded-full shadow border border-slate-100 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap hidden sm:block">
          Chat on WhatsApp
        </span>
      </a>

      <a
        href={identity.phoneLink}
        aria-label="Call us"
        className="group flex items-center gap-2"
      >
        <span className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center text-lg shadow-lg hover:scale-110 hover:brightness-105 transition-all duration-300">
          <i className="fa-solid fa-phone" />
        </span>
        <span className="text-xs font-semibold text-navy bg-white px-3 py-1.5 rounded-full shadow border border-slate-100 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap hidden sm:block">
          Call us now
        </span>
      </a>
    </div>
  );
}

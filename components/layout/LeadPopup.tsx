"use client";

import { useEffect, useRef, useState } from "react";
import InquiryForm from "../forms/InquiryForm";

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target) return;

      const opener = target.closest("[data-open-lead-popup]");
      if (opener) {
        event.preventDefault();
        setOpen(true);
        return;
      }

      if (target.closest("[data-close-lead-popup]")) {
        event.preventDefault();
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("popup-open", open);

    if (!open) return;

    const timer = window.setTimeout(() => {
      popupRef.current
        ?.querySelector<HTMLInputElement>('[name="name"]')
        ?.focus();
    }, 80);

    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <div
      ref={popupRef}
      id="lead-popup"
      className={`fixed inset-0 z-[120] items-center justify-center p-4 print:hidden ${
        open ? "is-open flex" : "hidden"
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      aria-hidden={open ? "false" : "true"}
    >
      <div
        className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
        data-close-lead-popup
      />

      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden overflow-y-auto max-h-[96dvh] popup-panel">
        <button
          type="button"
          data-close-lead-popup
          aria-label="Close popup"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-navy flex items-center justify-center transition"
        >
          <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
        </button>

        <div className="bg-navy px-5 sm:px-7 py-4 text-white">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-semibold uppercase tracking-wide text-accentlight">
            Quick Enquiry
          </span>
          <h2 id="lead-popup-title" className="mt-2 text-xl sm:text-2xl font-bold">
            Book a Free Consultation
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            Share a few details and we&apos;ll call you within one business day.
          </p>
        </div>

        <div className="px-5 sm:px-7 py-4">
          <InquiryForm formId="lead-popup-form" mode="popup" />
        </div>
      </div>
    </div>
  );
}

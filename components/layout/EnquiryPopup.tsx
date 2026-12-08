"use client";

import { useEffect, useRef, useState } from "react";
import InquiryForm from "@/components/forms/InquiryForm";

/**
 * Site-wide enquiry modal. Any element with `data-open-enquiry-popup`
 * opens it, and the form posts to /api/inquiry (SMTP via Nodemailer).
 */
export default function EnquiryPopup() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const trigger = target?.closest("[data-open-enquiry-popup]");
      if (!trigger) return;
      event.preventDefault();
      setOpen(true);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const scrollY = window.scrollY;
    document.body.style.top = `-${scrollY}px`;
    document.body.classList.add("popup-open");
    document.addEventListener("keydown", onKey);

    const focusTimer = window.setTimeout(() => {
      dialogRef.current
        ?.querySelector<HTMLInputElement>("input, textarea")
        ?.focus();
    }, 60);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove("popup-open");
      document.body.style.top = "";
      document.removeEventListener("keydown", onKey);
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="enquiry-popup"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div
        ref={dialogRef}
        className="enquiry-popup__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-popup-title"
      >
        <button
          type="button"
          className="enquiry-popup__close"
          aria-label="Close enquiry form"
          onClick={() => setOpen(false)}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>

        <div className="enquiry-popup__head">
          <span className="enquiry-popup__eyebrow">Get in Touch</span>
          <h2 id="enquiry-popup-title" className="enquiry-popup__title">
            Begin a confidential conversation
          </h2>
          <p className="enquiry-popup__text">
            Share your requirement and our team will get back to you with the
            right guidance. All enquiries are handled with complete discretion.
          </p>
        </div>

        <InquiryForm formId="enquiry-popup-form" mode="popup" />
      </div>
    </div>
  );
}

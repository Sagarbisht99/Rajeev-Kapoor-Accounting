"use client";

import { useEffect, useRef, useState } from "react";
import { homeData } from "@/lib/site";

const offer = homeData.offer;

export default function OfferPopup() {
  const [open, setOpen] = useState(false);
  const [imageOk, setImageOk] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target) return;

      const leadOpener = target.closest("[data-open-lead-popup]");
      if (leadOpener) setOpen(false);

      if (target.closest("[data-open-offer-popup]")) {
        event.preventDefault();
        setOpen(true);
        return;
      }

      const closer = target.closest("[data-close-offer-popup]");
      if (closer && cardRef.current?.contains(closer)) {
        event.preventDefault();
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (!open) return;
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key === "Tab" && cardRef.current) {
        const focusable = Array.from(
          cardRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])',
          ),
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle("offer-popup-open", open);

    if (open) {
      lastFocused.current = document.activeElement as HTMLElement | null;
      window.setTimeout(() => closeRef.current?.focus(), 40);
    } else if (lastFocused.current) {
      lastFocused.current.focus?.();
      lastFocused.current = null;
    }

    return () => {
      document.body.classList.remove("offer-popup-open");
    };
  }, [open]);

  return (
    <div
      id="offer-popup"
      className={`offer-popup ${open ? "is-open" : "hidden"}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-popup-title"
      aria-hidden={open ? "false" : "true"}
    >
      <div className="offer-popup-backdrop" data-close-offer-popup />

      <div className="offer-popup-card" ref={cardRef}>
        <button
          ref={closeRef}
          type="button"
          className="offer-popup-close"
          data-close-offer-popup
          aria-label="Close popup"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>

        <div className="offer-popup-hero">
          {offer.image && imageOk ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={offer.image}
              alt=""
              loading="lazy"
              onError={() => setImageOk(false)}
            />
          ) : null}
          <div
            className={`offer-popup-hero-art${offer.image && imageOk ? " is-hidden" : ""}`}
            aria-hidden="true"
          >
            <span className="offer-popup-hero-split" />
            <span className="offer-popup-hero-spark offer-popup-hero-spark-a">
              <i className="fa-solid fa-star" />
            </span>
            <span className="offer-popup-hero-spark offer-popup-hero-spark-b">
              <i className="fa-solid fa-star" />
            </span>
            <span className="offer-popup-hero-mark">
              <i className="fa-solid fa-bolt" />
            </span>
            <span className="offer-popup-hero-brand">WebSetu</span>
            <span className="offer-popup-hero-mini">Curated for your business</span>
          </div>
          {offer.image && imageOk ? (
            <span className="offer-popup-hero-caption">Featured by WebSetu</span>
          ) : null}
          <span className="offer-popup-hero-badge">New</span>
        </div>

        <div className="offer-popup-eyebrow">
          <span className="offer-popup-dot" /> Featured for you
        </div>
        <h2 id="offer-popup-title" className="offer-popup-title">
          {offer.title}
        </h2>
        {offer.description ? (
          <p className="offer-popup-subtitle">{offer.description}</p>
        ) : null}

        {offer.services.length > 0 ? (
          <>
            <div className="offer-popup-grid-label">Pick what you need</div>
            <div className="offer-popup-grid">
              {offer.services.map((tile) => {
                const content = (
                  <>
                    <span className="offer-tile-icon">
                      <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    </span>
                    <span className="offer-tile-title">{tile.title}</span>
                    <i
                      className="fa-solid fa-arrow-up-right-from-square offer-tile-arrow"
                      aria-hidden="true"
                    />
                  </>
                );

                if (!tile.link) {
                  return (
                    <span className="offer-tile" key={tile.title}>
                      {content}
                    </span>
                  );
                }

                const href = `/${tile.link.replace(/^\/+/, "").replace(/\/+$/, "")}`;
                return (
                  <a className="offer-tile" href={href} key={tile.title}>
                    {content}
                  </a>
                );
              })}
            </div>
          </>
        ) : (
          <p className="offer-popup-empty">
            Header offers will appear here once services are configured.
          </p>
        )}

        <a
          href="/contact"
          data-open-lead-popup
          className="offer-popup-cta"
          onClick={() => setOpen(false)}
        >
          <span>Get your free audit</span>
          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </a>
        <p className="offer-popup-note">
          <i className="fa-solid fa-shield-halved" aria-hidden="true" /> No spam ·
          Free audit from WebSetu experts
        </p>
      </div>
    </div>
  );
}

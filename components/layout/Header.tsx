"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { identity } from "@/lib/site";

const NAV_ITEMS = [
  { label: "Home", href: "/", match: (path: string) => path === "/" },
  {
    label: "About Us",
    href: "/about",
    match: (path: string) => path.startsWith("/about"),
  },
  {
    label: "Work Mission",
    href: "/work-mission",
    match: (path: string) => path.startsWith("/work-mission"),
  },
  {
    label: "Services",
    href: "/services",
    match: (path: string) => path.startsWith("/services"),
  },
  {
    label: "Clients",
    href: "/clients",
    match: (path: string) => path.startsWith("/clients"),
  },
  {
    label: "Contact Us",
    href: "/contact",
    match: (path: string) => path.startsWith("/contact"),
  },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;

    const scrollY = window.scrollY;
    document.body.style.top = `-${scrollY}px`;
    document.body.classList.add("mobile-menu-open");

    return () => {
      document.body.classList.remove("mobile-menu-open");
      document.body.style.top = "";
      window.scrollTo(0, scrollY);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };

    document.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-50">
        <div className="bg-navy text-slate-300 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-9 flex items-center justify-between gap-4 text-[11px]">
              <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                <a
                  href={identity.phoneLink}
                  className="flex items-center gap-1.5 hover:text-orangebrand transition whitespace-nowrap"
                >
                  <i className="fa-solid fa-phone text-[10px] text-orangebrand" />
                  <span className="text-amberbrand font-semibold">{identity.phone}</span>
                </a>
                <a
                  href={`mailto:${identity.email}`}
                  className="flex items-center gap-1.5 hover:text-orangebrand transition min-w-0"
                >
                  <i className="fa-regular fa-envelope text-[10px] text-orangebrand shrink-0" />
                  <span className="truncate">{identity.email}</span>
                </a>
              </div>
              <div className="hidden md:flex items-center gap-3 shrink-0">
                <span className="flex items-center gap-1.5 min-w-0">
                  <i className="fa-solid fa-location-dot text-[10px] text-orangebrand shrink-0" />
                  <span className="truncate">{identity.address}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <nav className="glass border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4 h-16 py-2">
              <Link href="/" className="flex items-center justify-self-start min-w-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={identity.logo}
                  alt={`${identity.siteName} logo`}
                  className="h-9 w-auto object-contain"
                  width={225}
                  height={81}
                />
              </Link>

              <div className="hidden md:flex items-center gap-1 lg:gap-2 text-[15px] font-semibold justify-self-center">
                {NAV_ITEMS.map((item) => {
                  const active = item.match(pathname);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`nav-link whitespace-nowrap px-3 py-2 rounded-lg transition ${
                        active
                          ? "is-active font-bold bg-orange-50"
                          : "text-slate-700 hover:text-accent hover:bg-orange-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center justify-self-end gap-3">
                <button
                  type="button"
                  data-open-enquiry-popup
                  aria-haspopup="dialog"
                  className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-sm font-semibold shadow-md btn-shine hover-lift whitespace-nowrap"
                >
                  Get in Touch{" "}
                  <i className="fa-solid fa-arrow-right text-xs" />
                </button>

                <button
                  type="button"
                  className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                  aria-label="Open menu"
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-menu"
                  onClick={() => setMobileOpen((value) => !value)}
                >
                  <i className={`fa-solid ${mobileOpen ? "fa-xmark" : "fa-bars"} text-lg`} />
                </button>
              </div>
            </div>
          </div>

          {mobileOpen && (
            <div
              id="mobile-menu"
              className="md:hidden border-t border-slate-200 bg-white"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = item.match(pathname);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-3 rounded-lg text-sm font-semibold transition ${
                        active
                          ? "bg-orange-50 text-accent"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  data-open-enquiry-popup
                  aria-haspopup="dialog"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent text-white text-sm font-semibold shadow-md"
                >
                  Get in Touch <i className="fa-solid fa-arrow-right text-xs" />
                </button>
              </div>
            </div>
          )}
        </nav>
      </div>
      {/* Spacer for fixed header */}
      <div className="h-[100px]" aria-hidden="true" />
    </>
  );
}

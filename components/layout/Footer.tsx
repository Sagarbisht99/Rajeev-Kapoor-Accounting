import Link from "next/link";
import { identity, site, tickerLinks } from "@/lib/site";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Work Mission", href: "/work-mission" },
  { label: "Services", href: "/services" },
  { label: "Clients", href: "/clients" },
  { label: "Contact Us", href: "/contact" },
];

function BottomTicker() {
  const group = (
    <div className="ticker-group">
      {[0, 1].map((pass) => (
        <span className="contents" key={pass}>
          {tickerLinks.map((link) => (
            <span className="bottom-ticker-item" key={`${pass}-${link.label}`}>
              <button type="button" data-open-enquiry-popup>
                {link.label}
              </button>
            </span>
          ))}
        </span>
      ))}
    </div>
  );

  return (
    <div className="bottom-ticker" aria-label="Quick links">
      <div className="bottom-ticker-track">
        <div aria-hidden="false" className="contents">
          {group}
        </div>
        <div aria-hidden="true" className="contents">
          {group}
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const year = 2026;

  return (
    <>
      <BottomTicker />
      <footer className="bg-navy text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="inline-block rounded-xl bg-white px-3 py-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={identity.logo}
                  alt={`${identity.siteName} logo`}
                  loading="lazy"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-sm font-bold leading-6 text-white">
                Rajeev Kapoor &amp; Associates
                <br />
                Chartered Accountants
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-400 max-w-sm">
                A Partnership Firm of Chartered Accountants with offices in
                Noida and Delhi, serving clients across India.
              </p>
              <div className="mt-5 flex gap-2">
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full border border-white/25 hover:bg-orangebrand hover:text-navy flex items-center justify-center transition"
                  >
                    <i className={social.icon} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:text-orangebrand transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Contact Us</h4>
              <ul className="mt-3 space-y-3 text-sm">
                <li className="flex gap-2">
                  <i className="fa-solid fa-location-dot mt-1 text-orangebrand shrink-0" />
                  <span>{identity.address}</span>
                </li>
                <li className="flex gap-2">
                  <i className="fa-solid fa-phone mt-1 text-orangebrand shrink-0" />
                  <a
                    href={identity.phoneLink}
                    className="text-white font-semibold hover:text-orangebrand"
                  >
                    {identity.phone}
                  </a>
                </li>
                <li className="flex gap-2">
                  <i className="fa-regular fa-envelope mt-1 text-orangebrand shrink-0" />
                  <a
                    href={`mailto:${identity.email}`}
                    className="hover:text-orangebrand break-all"
                  >
                    {identity.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-11 pt-6 border-t border-white/10">
            <p className="text-xs leading-5 text-slate-400 max-w-4xl">
              All enquiries and discussions are handled with complete discretion.
            </p>
          </div>

          <div className="mt-7 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2 justify-between text-xs text-slate-400">
            <p>
              © {year} {identity.copyright}
            </p>
            <p>{identity.tagline}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

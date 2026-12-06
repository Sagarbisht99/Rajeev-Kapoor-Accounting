import Link from "next/link";
import { site } from "@/lib/site";

const section = site.home.panIndia;

export default function PanIndia() {
  return (
    <section className="py-16 lg:py-20 bg-white overflow-hidden" id="pan-india">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
              {section.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-navy leading-tight">
              {section.title}
            </h2>

            {section.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="mt-5 text-[15px] leading-7 text-slate-600 text-justify"
              >
                {paragraph}
              </p>
            ))}

            <Link
              href="/contact"
              data-open-lead-popup
              className="inline-flex items-center gap-2 mt-7 px-7 py-3 rounded-full bg-amberbrand text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
            >
              {section.cta.label} <i className="fa-solid fa-arrow-right text-sm" />
            </Link>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-7 sm:p-9 shadow-xl">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-2xl bg-white text-accent shadow flex items-center justify-center text-xl">
                  <i className="fa-solid fa-map-location-dot" />
                </span>
                <div>
                  <div className="text-base font-bold text-navy">
                    Pan-India Service Coverage
                  </div>
                  <div className="text-xs text-slate-500">
                    Online consultations · Digital documentation · Remote
                    coordination
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {section.cities.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-sm"
                  >
                    <i className="fa-solid fa-location-dot text-[10px] text-accent" />
                    {city}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
                  &amp; other cities
                </span>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-orange-100 pt-6">
                {section.stats.map((stat) => (
                  <div className="text-center" key={stat.label}>
                    <div className="text-lg font-bold text-navy">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

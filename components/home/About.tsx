import Link from "next/link";
import { site } from "@/lib/site";

const about = site.home.about;

export default function About() {
  return (
    <section className="py-16 lg:py-20 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative hidden lg:block h-[480px]">
            <div className="absolute inset-10 rounded-full border-2 border-dashed border-orange-200 orbit-ring" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-4 border-accent bg-white shadow-xl flex flex-col items-center justify-center text-center z-10 orbit-core px-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-mark.png"
                alt="WebSetu logo"
                loading="lazy"
                className="w-20 h-20 object-contain mb-1"
              />
              <span className="text-[11px] font-bold text-navy leading-tight">
                Your Business. Our Design.
                <br />
                Measurable Growth.
              </span>
            </div>

            {about.points.map((point) => (
              <div
                key={point.title}
                className={`absolute ${point.pos} w-40 bg-white border border-orange-200 rounded-xl shadow-md p-3 text-center z-10 orbit-card`}
              >
                <i className={`fa-solid ${point.icon} text-2xl text-accent`} />
                <div className="mt-1.5 text-[11px] font-bold text-navy leading-tight">
                  {point.title}
                </div>
                <div className="mt-1 text-[10px] text-slate-500 leading-tight">
                  {point.text}
                </div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3 lg:hidden">
            {about.points.map((point) => (
              <div
                key={point.title}
                className="bg-white border border-orange-200 rounded-xl shadow-sm p-3 text-center"
              >
                <i className={`fa-solid ${point.icon} text-2xl text-accent`} />
                <div className="mt-1 text-xs font-bold text-navy">
                  {point.title}
                </div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {point.text}
                </div>
              </div>
            ))}
          </div>

          <div>
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide reveal"
              data-delay="1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
              {about.eyebrow}
            </span>
            <h2
              className="mt-5 text-3xl sm:text-4xl font-bold text-navy leading-tight reveal"
              data-delay="2"
            >
              {about.title}
            </h2>

            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="mt-6 text-[15px] leading-7 text-slate-600 text-justify reveal"
                data-delay={Math.min(index + 3, 7)}
              >
                {paragraph}
              </p>
            ))}

            <Link
              href="/contact"
              data-open-lead-popup
              className="inline-flex items-center gap-2 mt-7 px-7 py-3 rounded-full bg-amberbrand text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift reveal"
              data-delay="7"
            >
              {about.cta.label} <i className="fa-solid fa-arrow-right text-sm" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

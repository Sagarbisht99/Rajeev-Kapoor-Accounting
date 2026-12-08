import type { Metadata } from "next";
import Link from "next/link";
import SplitIntro from "@/components/layout/SplitIntro";

const homeTitle = "Rajeev Kapoor & Associates | CA Firm in Noida & Delhi";
const homeDescription =
  "Chartered accountants in Noida & Delhi offering business registration, GST, income tax, audits and business assessment services across India.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  keywords:
    "chartered accountant Noida, chartered accountant Delhi, CA firm India, business registration, GST registration, income tax returns, TDS returns, statutory audit, internal audit, business assessment, RERA services, tax planning",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: homeTitle,
    description: homeDescription,
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/og-image.png"],
  },
};

const services = [
  {
    icon: "fa-solid fa-building",
    title: "Business Registration",
    text: "Company, Firm, GST, Start-up, MSME Registration, Trademark, Feasibility Study, Project Reports & Business Consultancy.",
  },
  {
    icon: "fa-solid fa-briefcase",
    title: "Business Management",
    text: "Business support, outsourcing, payroll, certifications, tax planning, agreements, policies & financial discipline.",
  },
  {
    icon: "fa-solid fa-file-lines",
    title: "Compliances",
    text: "Accounting, GST, TDS, Income Tax returns & compliances, ROC, capital gain, labour and CSR compliances.",
  },
  {
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Audits",
    text: "Income Tax, GST, Statutory, Internal, Stock, TDS, Process, Due Diligence and Special purpose audits.",
  },
];

const industries = [
  "Manufacturing",
  "Financial Services",
  "Real Estate",
  "Technology",
  "Hospitality",
  "FMCG",
  "Healthcare",
  "Gems & Jewellery",
  "Textiles",
];

const stats = [
  { value: "Since 2003", label: "Professional practice" },
  { value: "Noida & Delhi", label: "Office locations" },
  { value: "Pan-India", label: "Associate network" },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div
          className="home-hero__media"
          style={{ backgroundImage: "url('/banner.png')" }}
          aria-hidden="true"
        />
        <div className="home-hero__veil" aria-hidden="true" />
        <div className="home-hero__inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="home-hero__copy">
            <span className="home-hero__badge">
              <i className="fa-solid fa-briefcase" aria-hidden="true" />
              Chartered Accountants serving businesses across India
            </span>
            <h1 className="home-hero__title">
              Complete Business, Taxation &amp; Corporate Compliance Solutions in
              India
            </h1>
            <p className="home-hero__lead">
              Your Business. Our Expertise. Simplifying Every Compliance.
            </p>
            <p className="home-hero__text">
              Rajeev Kapoor &amp; Associates (RKA) is a Partnership Firm of
              Chartered Accountants serving leaders and start-ups across India.
            </p>
            <div className="home-hero__actions">
              <Link href="/services" className="home-hero__cta">
                Explore Our Services
                <i className="fa-solid fa-arrow-right text-sm" />
              </Link>
              <button
                type="button"
                data-open-enquiry-popup
                aria-haspopup="dialog"
                className="home-hero__cta home-hero__cta--ghost"
              >
                Talk to a Business Consultant
                <i className="fa-solid fa-arrow-right text-sm" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <SplitIntro eyebrow="About the Firm" comment="Built from practice, not theory.">
        <p>
          Rajeev Kapoor &amp; Associates (RKA) is a Partnership Firm of Chartered
          Accountants having Offices in Noida and Delhi and Associates all over
          India. The firm was setup by CA Rajeev Kapoor, a Member of the
          Institute of Chartered Accountants of India (ICAI) since 2003.
        </p>
        <p>
          We provide services across Business Registration, Business Management,
          Compliances, Audits, RERA Services and Business Assessment Services —
          with solutions tailored to each client’s requirements.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-4 max-w-md not-italic">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-sm font-bold text-navy">{s.value}</div>
              <div className="mt-0.5 text-[11px] leading-tight text-slate-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4 not-italic">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-3.5 font-semibold text-white shadow-md transition hover:brightness-105 btn-shine hover-lift"
          >
            Contact Us
            <i className="fa-solid fa-arrow-right text-sm" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-accent bg-white px-7 py-3.5 font-semibold text-accent transition shadow-sm hover:bg-green-50 hover-lift"
          >
            Our Services
          </Link>
        </div>
      </SplitIntro>

      {/* Services */}
      <section className="py-14 lg:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-md bg-green-50 border border-green-200 text-green-700 text-xs font-bold">
              Our Services
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-navy leading-tight">
              Services across Industries
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              Solutions as per requirements — from business setup to compliances,
              audits and assessments.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-green-100 text-accent flex items-center justify-center text-xl">
                  <i className={s.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-white font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
            >
              View All Services
              <i className="fa-solid fa-arrow-right text-sm" />
            </Link>
          </div>
        </div>
      </section>

      {/* Clients / Industries */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-md bg-green-50 border border-green-200 text-green-700 text-xs font-bold">
                Clients
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold leading-tight text-navy">
                Trusted by Clients across Industries
              </h2>
              <p className="mt-4 text-accentdark font-semibold italic">
                Relationships built over decades
              </p>
              <p className="mt-5 text-[15px] leading-7 text-slate-600">
                Our clients include Leaders and Start-ups across diverse
                industries. It gives us deep understanding of business-specific
                requirements and challenges, enabling us to provide strategies and
                solutions as per client requirements.
              </p>
              <Link
                href="/clients"
                className="mt-6 inline-flex items-center gap-2 text-accentdark font-semibold hover:underline"
              >
                See our clients <i className="fa-solid fa-arrow-right text-sm" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-3">
              {industries.map((ind) => (
                <span
                  key={ind}
                  className="inline-flex items-center rounded-full bg-green-50 border border-green-100 px-4 py-2 text-sm font-medium text-navy"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-14 lg:py-20 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-md bg-white/10 border border-white/20 text-green-300 text-xs font-bold">
                Contact Us
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold leading-tight">
                Begin a confidential conversation
              </h2>
              <p className="mt-4 text-slate-300 text-[15px] leading-7 max-w-xl">
                All enquiries and discussions are handled with complete discretion.
              </p>
            </div>
            <div className="space-y-4">
              <a href="tel:+919322949322" className="flex items-center gap-4 group">
                <span className="w-12 h-12 rounded-full bg-white/10 text-amberbrand flex items-center justify-center text-lg">
                  <i className="fa-solid fa-phone" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wide">
                    Phone
                  </span>
                  <span className="block text-lg font-semibold text-white group-hover:text-amberbrand transition">
                    +91 9322949322
                  </span>
                </span>
              </a>
              <a href="mailto:rk.associates.ca@gmail.com" className="flex items-center gap-4 group">
                <span className="w-12 h-12 rounded-full bg-white/10 text-amberbrand flex items-center justify-center text-lg">
                  <i className="fa-solid fa-envelope" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wide">
                    Email
                  </span>
                  <span className="block text-base font-semibold text-white group-hover:text-amberbrand transition break-all">
                    rk.associates.ca@gmail.com
                  </span>
                </span>
              </a>
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-white/10 text-amberbrand flex items-center justify-center text-lg">
                  <i className="fa-solid fa-location-dot" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wide">
                    Office
                  </span>
                  <span className="block text-base font-semibold text-white">
                    Wave One, Sector-18, Noida-201301
                  </span>
                </span>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  data-open-enquiry-popup
                  aria-haspopup="dialog"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-white font-semibold hover:brightness-105 transition shadow-md btn-shine"
                >
                  Send an Enquiry
                  <i className="fa-solid fa-arrow-right text-sm" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

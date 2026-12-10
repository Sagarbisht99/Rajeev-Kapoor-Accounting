import type { Metadata } from "next";
import Link from "next/link";
import SplitIntro from "@/components/layout/SplitIntro";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { identity } from "@/lib/site";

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
  {
    icon: "fa-solid fa-chart-line",
    title: "Assessment & Evaluation",
    text: "Business Assessment service, Risk Assessment, Business-Diagnosis, helping Businesses evaluate and improve.",
  },
];

const whyChoose = [
  {
    icon: "fa-solid fa-user-tie",
    title: "Since 2003",
    text: "Led by CA Rajeev Kapoor, an ICAI member, with decades of hands-on practice.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Confidential & Trusted",
    text: "Every enquiry and engagement is handled with complete discretion and professional care.",
  },
  {
    icon: "fa-solid fa-list-check",
    title: "End-to-End Services",
    text: "From business setup and compliances to audits and assessments — all under one roof.",
  },
  {
    icon: "fa-solid fa-map-location-dot",
    title: "Pan-India Network",
    text: "Offices in Noida and Delhi, with associates all over India.",
  },
  {
    icon: "fa-solid fa-clock",
    title: "Timely Delivery",
    text: "We respect the value of your time and deliver with punctuality and discipline.",
  },
  {
    icon: "fa-solid fa-lightbulb",
    title: "Practical Advice",
    text: "Solutions tailored to each client’s requirements, not standard readymade services.",
  },
];

const processSteps = [
  {
    icon: "fa-solid fa-comments",
    title: "Understand",
    text: "We listen to your requirements, business goals and current position.",
  },
  {
    icon: "fa-solid fa-clipboard-list",
    title: "Plan",
    text: "We outline the right approach, scope and timeline with clear deliverables.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "Execute",
    text: "Our team completes the work with accuracy, compliance and regular updates.",
  },
  {
    icon: "fa-solid fa-headset",
    title: "Support",
    text: "We stay available for ongoing compliance, reviews and business advice.",
  },
];

const faqs = [
  {
    question: "What services does RKA provide?",
    answer:
      "We provide Business Registration, Business Management, Compliances, Taxation, Audits, RERA Services and Business Assessment & Evaluation services.",
  },
  {
    question: "Do you work with clients outside Noida and Delhi?",
    answer:
      "Yes. We have offices in Noida and Delhi and associates all over India, and we regularly serve clients across the country.",
  },
  {
    question: "Can you help with both setup and ongoing compliance?",
    answer:
      "Yes. From business registration to ongoing accounting, GST, TDS and income tax compliances, audits and assessments — we support you end to end.",
  },
  {
    question: "Do you offer Business assessments for management?",
    answer:
      "Yes. We conduct independent business assessments and evaluations to help management review performance, identify risks and make informed decisions.",
  },
  {
    question: "Is my information kept confidential?",
    answer:
      "Yes. All enquiries and discussions are handled with complete discretion and professional care.",
  },
  {
    question: "How do I get started?",
    answer:
      "Call us at " +
      identity.phone +
      " or send an enquiry through the form. We will understand your requirement and suggest the right next step.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__media" aria-hidden="true">
          <video
            className="home-hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="home-hero__veil" aria-hidden="true" />
        <div className="home-hero__inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="home-hero__copy">
            <span className="home-hero__badge">
              <i className="fa-solid fa-briefcase" aria-hidden="true" />
              Chartered Accountants serving Businesses across India
            </span>
            <h1 className="home-hero__title">
              Complete solutions for setting up Business, managing Business,
              Compliances, Taxation, Audits and Business Assessments
            </h1>
            <p className="home-hero__lead">
              Your Business, Our Expertise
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

      <SplitIntro eyebrow="About the Firm" comment="Professionals empowering Businesses">
        <p>
          Rajeev Kapoor &amp; Associates (RKA) is a Partnership Firm of Chartered
          Accountants having offices in Noida and Delhi and associates all over
          India. The firm was setup by CA Rajeev Kapoor, a member of ICAI since
          2003.
        </p>
        <p>
          We provide Services for Business Registration, Business Management,
          Compliances, Taxation, Audits and Business Assessment and Evaluation
          with solutions tailored to each Client’s requirements.
        </p>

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
            className="inline-flex items-center gap-2 rounded-lg border-2 border-accent bg-white px-7 py-3.5 font-semibold text-accent transition shadow-sm hover:bg-orange-50 hover-lift"
          >
            Our Services
          </Link>
        </div>
      </SplitIntro>

      {/* Services */}
      <section className="py-14 lg:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold">
              Our Services
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-navy leading-tight">
              Services Across Industries
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              Solutions as per requirements — from business setup to compliances,
              audits and assessments.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-xl">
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

      {/* Why Choose */}
      <section className="py-14 lg:py-20 bg-white" id="why-choose">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why RKA"
            title="Why Businesses Choose Us"
            intro="A practical, transparent and results-focused approach to business setup, compliance and growth."
          />

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item) => (
              <article
                key={item.title}
                className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-xl">
                  <i className={item.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clients / Industries */}
      <section className="py-14 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold">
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
        </div>
      </section>

      {/* Process */}
      <section className="py-14 lg:py-20 bg-white" id="process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="Our Process"
            intro="A clear, structured path from your first conversation to ongoing support."
          />

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-2 text-5xl font-extrabold text-orange-100 select-none"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="relative w-11 h-11 rounded-xl bg-accent text-white flex items-center justify-center text-lg">
                  <i className={step.icon} />
                </div>
                <h3 className="relative mt-4 text-base font-bold text-navy">
                  {step.title}
                </h3>
                <p className="relative mt-2 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 lg:py-20 bg-slate-50" id="faq">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold">
                FAQs
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold leading-tight text-navy">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-slate-600">
                Quick answers about our services, process and how we work with
                clients across India.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="faq-item rounded-xl border border-slate-200 bg-white px-5 py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-navy">
                    {faq.question}
                    <i
                      className="faq-item__icon fa-solid fa-plus text-accent shrink-0 transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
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
              <span className="inline-block px-4 py-1.5 rounded-md bg-white/10 border border-white/20 text-orange-300 text-xs font-bold">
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
              <a href={identity.phoneLink} className="flex items-center gap-4 group">
                <span className="w-12 h-12 rounded-full bg-white/10 text-amberbrand flex items-center justify-center text-lg">
                  <i className="fa-solid fa-phone" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wide">
                    Phone
                  </span>
                  <span className="block text-lg font-semibold text-amberbrand group-hover:text-white transition">
                    {identity.phone}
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

      <JsonLd data={faqSchema(faqs, "/")} />
    </>
  );
}

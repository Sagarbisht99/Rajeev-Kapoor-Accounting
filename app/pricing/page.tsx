import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  breadcrumbSchema,
  priceUnitFromNote,
  webPageSchema,
} from "@/lib/seo";
import {
  identity,
  services,
  siteUrl,
  type Service,
  type ServicePlan,
} from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Pricing | Website, App, GMB & Google Ads Plans | WebSetu",
  },
  description:
    "Transparent pricing for websites, apps, Google Business Profile and Google Ads. Website plans from ₹14,999 — no advance payment, pay after delivery.",
  keywords:
    "website pricing India, web development cost, business website price, app development cost, Google My Business pricing, Google Ads management pricing, WebSetu pricing",
  alternates: { canonical: "/pricing" },
  openGraph: {
    url: "/pricing",
    title: "Pricing | Website, App, GMB & Google Ads Plans | WebSetu",
    description:
      "Transparent pricing for websites, apps, Google Business Profile and Google Ads. Website plans from ₹14,999 — no advance payment, pay after delivery.",
    images: ["/images/websetu/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing | Website, App, GMB & Google Ads Plans | WebSetu",
    description:
      "Transparent pricing for websites, apps, Google Business Profile and Google Ads. Website plans from ₹14,999 — no advance payment, pay after delivery.",
    images: ["/images/websetu/og-image.png"],
  },
};

const planServices = services.filter((service) => service.plans.length > 0);

const customSolutions = [
  {
    title: "Custom Web Application",
    description:
      "Portals, dashboards, booking systems and internal tools built around your exact workflow.",
    icon: "fa-solid fa-window-restore",
    price: "Custom quote",
    note: "Priced after a short scope workshop",
  },
  {
    title: "API & Tool Integrations",
    description:
      "Payments, CRM, ERP, WhatsApp, logistics and other third-party tools connected to your stack.",
    icon: "fa-solid fa-plug-circle-check",
    price: "Custom quote",
    note: "Based on integrations and data volume",
  },
  {
    title: "Migration & Rebuild",
    description:
      "Move an existing website to a faster, cleaner stack without losing content or search rankings.",
    icon: "fa-solid fa-arrows-rotate",
    price: "Custom quote",
    note: "Starts with a free migration audit",
  },
  {
    title: "Growth Retainer",
    description:
      "A monthly block of design, content, SEO and development hours for continuous improvement.",
    icon: "fa-solid fa-chart-line",
    price: "Custom quote",
    note: "Flexible monthly scope, cancel anytime",
  },
];

const inclusions = [
  {
    icon: "fa-comments",
    title: "Free Consultation",
    text: "We understand your business, audience and goals before recommending a plan.",
  },
  {
    icon: "fa-file-signature",
    title: "Written Scope & Quote",
    text: "Deliverables, timeline and price are confirmed with you before work begins.",
  },
  {
    icon: "fa-mobile-screen-button",
    title: "Mobile-First Build",
    text: "Designed for phones first, then tested on tablets and desktop browsers.",
  },
  {
    icon: "fa-magnifying-glass-chart",
    title: "SEO-Ready Structure",
    text: "Clean pages, metadata and sitemap basics so your site can be found.",
  },
  {
    icon: "fa-eye",
    title: "Preview Before Launch",
    text: "Review your website on a staging link and request the revisions included in your plan.",
  },
  {
    icon: "fa-headset",
    title: "Support After Launch",
    text: "A support window as listed in your plan, with maintenance options if you need more.",
  },
];

const paymentSteps = [
  {
    title: "Free consultation",
    text: "Share your requirement, budget and timeline.",
  },
  {
    title: "Approve the written quote",
    text: "Scope, deliverables and delivery date are fixed.",
  },
  {
    title: "Pay after delivery",
    text: "No advance payment for standard website projects.",
  },
];

const terms = [
  {
    title: "Starting prices",
    text: "The prices shown are starting points for the standard scope described in each plan. Your written quote is the final reference.",
  },
  {
    title: "No advance payment",
    text: "Nothing to pay upfront for standard website projects.",
  },
  {
    title: "Pay after work",
    text: "Pay only after the work is completed and delivered for your review.",
  },
  {
    title: "Taxes",
    text: "Applicable GST and other statutory taxes are charged extra.",
  },
  {
    title: "Domain & hosting",
    text: "Domain registration, hosting and business email are billed separately unless included in your custom quote.",
  },
  {
    title: "Google Ads spend",
    text: "Management fees do not include the ad budget, which is paid directly to Google.",
  },
  {
    title: "Revisions",
    text: "Each plan includes the revision rounds listed. Additional changes after that are quoted separately.",
  },
  {
    title: "Timelines",
    text: "Delivery timelines are confirmed in writing and begin once the required content and approvals are received.",
  },
];

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "WebSetu Pricing",
  url: `${siteUrl}/pricing`,
  itemListElement: planServices.flatMap((service) =>
    service.plans.map((plan) => ({
      "@type": "Offer",
      name: `${service.title} — ${plan.name}`,
      description: `${plan.description} ${plan.note}.`,
      priceCurrency: "INR",
      price: plan.price.replace(/[^\d]/g, ""),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price.replace(/[^\d]/g, ""),
        priceCurrency: "INR",
        unitText: priceUnitFromNote(plan.note),
      },
      url: `${siteUrl}/services/${service.slug}#pricing`,
      availability: "https://schema.org/InStock",
      itemOffered: {
        "@type": "Service",
        name: `${service.title} (${plan.name})`,
        description: plan.description,
        provider: { "@id": `${siteUrl}/#organization` },
      },
    })),
  ),
};

const pricingBreadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Pricing", href: "/pricing" },
];

const pricingWebPageSchema = webPageSchema({
  type: "CollectionPage",
  path: "/pricing",
  name: "Pricing | Website, App, GMB & Google Ads Plans | WebSetu",
  description:
    "Transparent pricing for websites, apps, Google Business Profile and Google Ads. Website plans from ₹14,999 — no advance payment, pay after delivery.",
  image: "/images/websetu/og-image.png",
  breadcrumbs: pricingBreadcrumbs,
});

function PricingCard({
  service,
  plan,
  delay,
}: {
  service: Service;
  plan: ServicePlan;
  delay: number;
}) {
  return (
    <article
      className={`relative flex flex-col rounded-3xl border bg-white p-6 sm:p-7 shadow-sm hover-card reveal ${
        plan.popular
          ? "border-accent ring-2 ring-orange-100 shadow-xl"
          : "border-slate-200"
      }`}
      data-delay={delay}
    >
      {plan.popular ? (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-amberbrand text-navy text-[10px] font-bold uppercase tracking-wide shadow">
          <i className="fa-solid fa-star text-[9px]" />
          Most Popular
        </span>
      ) : null}

      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accentdark">
            {service.title}
          </span>
          <h3 className="mt-1.5 text-xl font-bold text-navy">{plan.name}</h3>
        </div>
        <span className="w-10 h-10 shrink-0 rounded-xl bg-orange-50 border border-orange-100 text-accent flex items-center justify-center text-sm">
          <i className={service.icon} />
        </span>
      </div>

      <p className="mt-3 text-[13px] leading-6 text-slate-500">
        {plan.description}
      </p>

      <div className="mt-5">
        <div className="text-3xl font-bold text-navy">{plan.price}</div>
        <p className="mt-1.5 text-[11px] font-medium text-slate-400">
          {plan.note}
        </p>
      </div>

      <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-[13px] leading-5 text-slate-600"
          >
            <i className="fa-solid fa-circle-check text-emeraldbrand mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <Link
          href="/contact"
          data-open-lead-popup
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition shadow-md btn-shine hover-lift ${
            plan.popular
              ? "bg-amberbrand text-navy"
              : "bg-accent text-navy"
          }`}
        >
          Get Started
          <i className="fa-solid fa-arrow-right text-xs" />
        </Link>
        <Link
          href={`/services/${service.slug}#pricing`}
          className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-accent transition"
        >
          View service details
          <i className="fa-solid fa-arrow-up-right-from-square text-[9px]" />
        </Link>
      </div>
    </article>
  );
}

function ServicePricingSection({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const startingPlan = service.plans[0];
  const monthly = service.slug === "google-ads-management";

  return (
    <section
      id={service.slug}
      className={`py-14 lg:py-16 border-t border-orange-100/70 ${
        index % 2 === 0 ? "bg-cream" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl reveal">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-orange-200 text-orange-700 text-[11px] font-bold uppercase tracking-wide">
              <i className={service.icon} />
              {service.title}
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-navy">
              {service.title} plans
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {service.description}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-3 reveal"
            data-delay="2"
          >
            <span className="inline-flex items-baseline gap-1.5 rounded-full bg-white border border-slate-200 px-4 py-2 text-xs text-slate-500 shadow-sm">
              From
              <strong className="text-base font-bold text-navy">
                {startingPlan.price}
              </strong>
              {monthly ? (
                <span className="text-slate-400">/ month</span>
              ) : null}
            </span>
            <Link
              href={`/services/${service.slug}#pricing`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-accentdark hover:text-accent transition"
            >
              Full service details
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {service.plans.map((plan, planIndex) => (
            <PricingCard
              key={plan.name}
              service={service}
              plan={plan}
              delay={planIndex + 1}
            />
          ))}
        </div>

        {service.slug === "website-design-development" ? (
          <p className="mt-6 max-w-3xl text-xs leading-5 text-slate-400">
            Domain registration and hosting are not included in plan prices. We
            can set them up and manage them for you. Extra pages, content
            writing and custom integrations can be quoted separately.
          </p>
        ) : null}

        {service.slug === "google-ads-management" ? (
          <p className="mt-6 max-w-3xl text-xs leading-5 text-slate-400">
            Management fees are billed monthly. Ad spend is paid directly to
            Google and is not included in the plan price.
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#FFF3E8] border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="mb-8">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
            />
          </div>

          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
            <div className="reveal">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
                Transparent Pricing
              </span>
              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[2.8rem] font-bold leading-[1.15] text-navy">
                Simple, Transparent Pricing
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600">
                Compare plans for websites, apps, Google Business Profiles and
                Google Ads. Every price below is a starting point — we confirm
                the exact scope, deliverables and timeline in writing before
                work begins.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  { icon: "fa-shield-halved", label: "No advance payment" },
                  { icon: "fa-hand-holding-dollar", label: "Pay after delivery" },
                  { icon: "fa-comments", label: "Free consultation" },
                ].map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-orange-200 px-3.5 py-1.5 text-xs font-semibold text-navy"
                  >
                    <i className={`fa-solid ${item.icon} text-accent`} />
                    {item.label}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-4">
                <a
                  href="#website-design-development"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
                >
                  View Website Plans
                  <i className="fa-solid fa-arrow-right text-sm" />
                </a>
                <Link
                  href="/contact"
                  data-open-lead-popup
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white border-2 border-accent text-accent font-semibold hover:bg-orange-50 transition shadow-sm hover-lift"
                >
                  Get a Custom Quote
                </Link>
              </div>
            </div>

            <div className="reveal" data-delay="2">
              <div className="rounded-3xl bg-white border border-slate-200 shadow-xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Starting Prices
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-accentdark">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Indicative
                  </span>
                </div>

                <ul className="mt-3 divide-y divide-slate-100">
                  {planServices.map((service) => (
                    <li key={service.slug}>
                      <a
                        href={`#${service.slug}`}
                        className="group flex items-center justify-between gap-4 py-3"
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 shrink-0 rounded-xl bg-orange-50 text-accent flex items-center justify-center text-sm">
                            <i className={service.icon} />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-bold text-navy">
                              {service.title}
                            </span>
                            <span className="block truncate text-[11px] text-slate-500">
                              {service.plans[0].name} and up
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 text-right">
                          <span className="block text-sm font-bold text-navy">
                            {service.plans[0].price}
                            {service.slug === "google-ads-management" ? (
                              <span className="text-[10px] font-medium text-slate-400">
                                /mo
                              </span>
                            ) : null}
                          </span>
                          <span className="block text-[10px] text-slate-400 group-hover:text-accent transition">
                            View plans ↓
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="mt-2 text-[11px] leading-5 text-slate-400">
                  Final pricing depends on pages, features, content and
                  integrations. GST and third-party charges may apply.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Pricing sections" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="scroll-area flex gap-2 py-3 overflow-x-auto">
            {planServices.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-cream px-3.5 py-2 text-[11px] font-bold text-slate-600 hover:border-accent hover:text-accent transition"
              >
                <i className={`${service.icon} text-accent`} />
                {service.title}
              </a>
            ))}
            <a
              href="#custom-pricing"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-cream px-3.5 py-2 text-[11px] font-bold text-slate-600 hover:border-accent hover:text-accent transition"
            >
              <i className="fa-solid fa-wand-magic-sparkles text-accent" />
              Custom Projects
            </a>
            <a
              href="#terms"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-cream px-3.5 py-2 text-[11px] font-bold text-slate-600 hover:border-accent hover:text-accent transition"
            >
              <i className="fa-solid fa-file-shield text-accent" />
              Terms
            </a>
          </div>
        </div>
      </nav>

      {planServices.map((service, index) => (
        <ServicePricingSection
          key={service.slug}
          service={service}
          index={index}
        />
      ))}

      <section
        id="custom-pricing"
        className="py-14 lg:py-16 bg-cream border-t border-orange-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Custom Requirements"
            title="Need Something Outside These Plans?"
            intro="Custom applications, integrations, migrations and retainers are scoped and priced around your exact requirements."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {customSolutions.map((solution, index) => (
              <article
                key={solution.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover-card reveal"
                data-delay={(index % 4) + 1}
              >
                <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-100 text-accent flex items-center justify-center">
                  <i className={solution.icon} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-navy">
                  {solution.title}
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-6 text-slate-500">
                  {solution.description}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xl font-bold text-navy">{solution.price}</p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-400">
                    {solution.note}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <Link
                    href="/contact"
                    data-open-lead-popup
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-accentdark hover:text-accent transition"
                  >
                    Discuss Requirement
                    <i className="fa-solid fa-arrow-right text-[10px]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
            <div className="reveal">
              <SectionHeading
                align="left"
                eyebrow="What's Included"
                title="More Than a Price List"
                intro="Every WebSetu project includes the basics that make a website or campaign usable from day one."
              />

              <div className="mt-7 rounded-2xl bg-orange-50 border border-orange-200 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-accentdark">
                  Payment, the simple way
                </p>
                <ol className="mt-4 space-y-4">
                  {paymentSteps.map((step, index) => (
                    <li key={step.title} className="flex items-start gap-3">
                      <span className="w-6 h-6 shrink-0 rounded-full bg-accent text-navy flex items-center justify-center text-[11px] font-bold">
                        {index + 1}
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-navy">
                          {step.title}
                        </span>
                        <span className="mt-0.5 block text-xs leading-5 text-slate-500">
                          {step.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {inclusions.map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-cream p-5 hover-card reveal"
                  data-delay={(index % 4) + 1}
                >
                  <i className={`fa-solid ${item.icon} text-lg text-accent`} />
                  <h3 className="mt-3 text-sm font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-500">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="terms"
        className="py-14 lg:py-16 bg-cream border-t border-orange-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-12">
            <div className="reveal">
              <SectionHeading
                align="left"
                eyebrow="Payment Terms"
                title="Clear Terms, No Surprises"
                intro="A few things to know before you choose a plan."
              />

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  data-open-lead-popup
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-navy text-sm font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
                >
                  Ask a Question
                  <i className="fa-solid fa-arrow-right text-xs" />
                </Link>
                <a
                  href={identity.phoneLink}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-slate-200 text-navy text-sm font-semibold hover:border-accent hover:text-accent transition shadow-sm"
                >
                  <i className="fa-solid fa-phone text-xs text-accent" />
                  {identity.phone}
                </a>
              </div>
            </div>

            <div
              className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 reveal"
              data-delay="2"
            >
              <ul className="space-y-4">
                {terms.map((term) => (
                  <li key={term.title} className="flex items-start gap-3">
                    <span className="w-6 h-6 shrink-0 rounded-full bg-orange-50 text-emeraldbrand flex items-center justify-center text-[10px] mt-0.5">
                      <i className="fa-solid fa-check" />
                    </span>
                    <p className="text-[13px] leading-6 text-slate-600">
                      <strong className="text-navy">{term.title}</strong> —{" "}
                      {term.text}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-slate-100 pt-4 text-[11px] leading-5 text-slate-400">
                Plan features and prices may change; the quote shared for your
                project is the final reference. Please also read our{" "}
                <Link
                  href="/refund-cancellation"
                  className="text-accentdark hover:underline"
                >
                  Refund &amp; Cancellation Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms"
                  className="text-accentdark hover:underline"
                >
                  Terms &amp; Conditions
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 sm:px-10 lg:px-14 text-center">
            <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-accent/15 blur-2xl" />
            <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-amberbrand/10 blur-3xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-accentlight text-[11px] font-semibold uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
                Free Consultation
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Not Sure Which Plan Fits Your Business?
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-7 text-slate-300">
                Tell us what you sell, who you serve and what you want the
                website to do. We will recommend the right plan and share a
                fixed quote.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/contact"
                  data-open-lead-popup
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-amberbrand text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
                >
                  Get a Free Quote
                  <i className="fa-solid fa-arrow-right text-sm" />
                </Link>
                <a
                  href={identity.phoneLink}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition hover-lift"
                >
                  <i className="fa-solid fa-phone text-sm" />
                  Call {identity.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={pricingSchema} />
      <JsonLd data={pricingWebPageSchema} />
      <JsonLd data={breadcrumbSchema(pricingBreadcrumbs)} />
    </>
  );
}

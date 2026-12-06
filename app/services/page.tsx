import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import SectionHeading from "@/components/ui/SectionHeading";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/seo";
import { identity, services, site } from "@/lib/site";

const page = site.servicesPage;
const featured = services[0];

export const metadata: Metadata = {
  title: {
    absolute: "Web Development & Digital Growth Services | WebSetu",
  },
  description:
    "Web development, app development, CRM, Google Business Profile, Google Ads and GST registration services from WebSetu for businesses across India.",
  keywords:
    "web development services India, app development, CRM, Google My Business, Google Ads, GST number registration, web agency India",
  alternates: { canonical: "/services" },
  openGraph: {
    url: "/services",
    title: "Web Development & Digital Growth Services | WebSetu",
    description:
      "Web development, app development, CRM, Google Business Profile, Google Ads and GST registration services from WebSetu for businesses across India.",
    images: ["/images/websetu/services-hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development & Digital Growth Services | WebSetu",
    description:
      "Web development, app development, CRM, Google Business Profile, Google Ads and GST registration services from WebSetu for businesses across India.",
    images: ["/images/websetu/services-hero.jpg"],
  },
};

const servicesBreadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Our Services", href: "/services" },
];

const servicesCollectionSchema = webPageSchema({
  type: "CollectionPage",
  path: "/services",
  name: "Web Development & Digital Growth Services | WebSetu",
  description:
    "Web development, app development, CRM, Google Business Profile, Google Ads and GST registration services from WebSetu for businesses across India.",
  image: "/images/websetu/services-hero.jpg",
  breadcrumbs: servicesBreadcrumbs,
});

const servicesItemListSchema = itemListSchema({
  path: "/services",
  name: "WebSetu Services",
  items: services.map((service) => ({
    name: service.title,
    url: `/services/${service.slug}`,
    image: service.image,
  })),
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-cream border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="mb-8">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Our Services" }]}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-[460px] h-72 sm:h-80 lg:h-auto lg:aspect-square reveal">
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-orange-200/60 orbit-ring" />
              <div className="absolute inset-14 rounded-full border-2 border-dashed border-orange-200/70 orbit-ring orbit-ring--reverse orbit-ring--65" />
              <span className="absolute top-3 left-1/2 w-2.5 h-2.5 rounded-full bg-accent z-10" />
              <span className="absolute bottom-6 right-10 w-2.5 h-2.5 rounded-full bg-accent z-10" />

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] lg:w-[78%] z-10">
                <div className="rounded-3xl overflow-hidden bg-white shadow-2xl border border-white float-soft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/websetu/services-hero.jpg"
                    alt="WebSetu web development and digital growth services"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              {page.hero.badges.map((badge) => (
                <div
                  key={badge.label}
                  className={`absolute ${badge.pos} z-20 bg-white rounded-xl shadow-lg border border-slate-100 px-2.5 py-2 flex items-center gap-2 orbit-card hover-lift`}
                >
                  <div
                    className={`w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-sm ${badge.color}`}
                  >
                    <i className={`fa-solid ${badge.icon}`} />
                  </div>
                  <span className="text-[10px] font-bold text-navy whitespace-nowrap">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="reveal" data-delay="2">
              <span className="inline-block px-4 py-1.5 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
                {page.hero.eyebrow}
              </span>
              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[2.7rem] font-bold leading-tight text-navy">
                {page.hero.title}
              </h1>
              <p className="mt-5 text-[15px] leading-7 text-slate-600 max-w-xl">
                {page.hero.intro}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href={page.hero.primaryCta.href}
                  data-open-lead-popup
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
                >
                  <i className="fa-regular fa-calendar" />
                  {page.hero.primaryCta.label}
                </Link>
                <a
                  href={`https://wa.me/${identity.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#25D366] text-white font-semibold hover:brightness-105 transition shadow-md hover-lift"
                >
                  <i className="fa-brands fa-whatsapp" />
                  {page.hero.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center reveal">
            <span className="inline-block px-4 py-1.5 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
              {page.featured.eyebrow}
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-navy leading-tight">
              {page.featured.title}
            </h2>
          </div>

          <div className="mt-12 grid lg:grid-cols-2 gap-10 items-center bg-slate-50 rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm">
            <div className="reveal">
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-accent flex items-center justify-center text-2xl shadow-sm">
                <i className={featured.icon} />
              </div>
              <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-navy leading-tight">
                {featured.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {featured.description}
              </p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                {featured.highlights.slice(0, 6).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <i className="fa-solid fa-circle-check text-accentdark mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-orange-200 text-sm font-semibold text-accent">
                <i className="fa-solid fa-tag" />
                {featured.priceLabel}
              </div>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href={`/services/${featured.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
                >
                  {page.featured.primaryCta}
                  <i className="fa-solid fa-arrow-right text-sm" />
                </Link>
                <Link
                  href="/contact"
                  data-open-lead-popup
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border-2 border-accent text-accent font-semibold hover:bg-orange-50 transition shadow-sm"
                >
                  {page.featured.secondaryCta}
                </Link>
              </div>
            </div>

            <div className="relative reveal" data-delay="2">
              <div className="rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt={`${featured.title} services by WebSetu`}
                  loading="lazy"
                  className="w-full h-72 sm:h-80 object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-slate-100 px-4 py-3 flex items-center gap-2.5 orbit-card">
                <div className="w-9 h-9 rounded-full bg-orange-50 text-accentdark flex items-center justify-center">
                  <i className="fa-solid fa-award" />
                </div>
                <div className="text-[11px] leading-tight">
                  <div className="font-bold text-navy">
                    {page.featured.trusted.split(" businesses")[0]}
                  </div>
                  <div className="text-slate-500">
                    businesses across India
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-slate-50" id="all-services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto reveal">
            <SectionHeading
              eyebrow={page.all.eyebrow}
              title={page.all.title}
              intro={page.all.intro}
            />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 hover-card reveal"
                data-delay={(index % 3) + 1}
              >
                <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={`${service.title} services by WebSetu`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 -mt-12 relative rounded-xl bg-white text-accent shadow-md border border-slate-100 flex items-center justify-center text-lg group-hover:bg-accent group-hover:text-white transition">
                    <i className={service.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy group-hover:text-accent transition">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-accent bg-orange-50 px-3 py-1 rounded-full">
                      {service.priceLabel}
                    </span>
                    <span className="text-xs font-semibold text-navy group-hover:text-accent whitespace-nowrap">
                      View Details
                      <i className="fa-solid fa-arrow-right ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={servicesCollectionSchema} />
      <JsonLd data={servicesItemListSchema} />
      <JsonLd data={breadcrumbSchema(servicesBreadcrumbs)} />
    </>
  );
}

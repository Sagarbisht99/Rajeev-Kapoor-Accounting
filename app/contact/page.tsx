import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import InquiryForm from "@/components/forms/InquiryForm";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { identity, site } from "@/lib/site";

const page = site.contactPage;

export const metadata: Metadata = {
  title: {
    absolute: "Contact WebSetu | Free Website & Digital Growth Consultation",
  },
  description:
    "Contact WebSetu for web development, app development, Google Business Profile, SEO and Google Ads. Get a free consultation and a clear quote.",
  keywords:
    "contact WebSetu, web development contact, web agency India, Google My Business setup, SEO enquiry",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact WebSetu | Free Website & Digital Growth Consultation",
    description:
      "Contact WebSetu for web development, app development, Google Business Profile, SEO and Google Ads. Get a free consultation and a clear quote.",
    images: ["/images/websetu/contact-team.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact WebSetu | Free Website & Digital Growth Consultation",
    description:
      "Contact WebSetu for web development, app development, Google Business Profile, SEO and Google Ads. Get a free consultation and a clear quote.",
    images: ["/images/websetu/contact-team.jpg"],
  },
};

const contactBreadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Contact Us", href: "/contact" },
];

const contactSchema = webPageSchema({
  type: "ContactPage",
  path: "/contact",
  name: "Contact WebSetu | Free Website & Digital Growth Consultation",
  description:
    "Contact WebSetu for web development, app development, Google Business Profile, SEO and Google Ads. Get a free consultation and a clear quote.",
  image: page.hero.image,
  breadcrumbs: contactBreadcrumbs,
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#FFF3E8] pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="mb-8">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-bold leading-[1.15] text-navy">
                {page.hero.title}
              </h1>
              <p className="mt-5 text-[15px] leading-7 text-slate-600 max-w-lg">
                {page.hero.intro}
              </p>
              <div className="mt-7">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
                >
                  {page.hero.cta}
                  <i className="fa-solid fa-arrow-right text-sm" />
                </a>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg">
                {page.hero.stats.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-2.5">
                    <div className="w-9 h-9 shrink-0 rounded-full bg-orange-100 text-accentdark flex items-center justify-center text-sm">
                      <i className={`fa-solid ${stat.icon}`} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-navy">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg reveal" data-delay="2">
              <div className="rounded-3xl overflow-hidden bg-white shadow-2xl border-4 border-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={page.hero.image}
                  alt="WebSetu team ready for your enquiry"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-72 sm:h-80 object-cover object-center"
                />
              </div>

              {page.hero.cards.map((card, index) => {
                const positions = [
                  "sm:-top-2 sm:right-0",
                  "sm:top-1/3 sm:right-1",
                  "sm:bottom-2 sm:right-0",
                ];
                return (
                  <div
                    key={card.title}
                    className={`relative mt-3 ${positions[index]} sm:absolute z-20 bg-white rounded-xl shadow-xl border border-slate-100 px-3.5 py-2.5 flex items-center gap-2.5 orbit-card`}
                  >
                    <div
                      className={`w-9 h-9 shrink-0 rounded-full ${card.color} flex items-center justify-center`}
                    >
                      <i className={`fa-solid ${card.icon}`} />
                    </div>
                    <div className="leading-tight">
                      <div className="text-[11px] font-bold text-navy">
                        {card.title}
                      </div>
                      {index === 2 ? (
                        <>
                          <div className="text-[9px] text-slate-500">
                            Book A free Consultation
                            <br />
                            with our experts
                          </div>
                          <a
                            href="#contact-form"
                            className="text-[10px] font-bold text-accentdark hover:underline"
                          >
                            BOOK NOW →
                          </a>
                        </>
                      ) : (
                        <>
                          <div className="text-[11px] font-semibold text-slate-700">
                            {card.value}
                          </div>
                          <div className="text-[9px] text-slate-500">
                            {card.note}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white relative z-10 -mt-16 pb-16" id="contact-form">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="grid lg:grid-cols-[1.35fr_1fr]">
              <div className="p-7 sm:p-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-navy">
                  {page.form.title}
                </h2>
                <p className="mt-3 text-[13px] leading-6 text-slate-600">
                  {page.form.intro}
                </p>
                <InquiryForm formId="contact-page-form" />
              </div>

              <div className="bg-[#FFF7F0] p-7 sm:p-9">
                <h3 className="text-lg font-bold text-navy">
                  {page.form.whyTitle}
                </h3>
                {page.form.whyItems.map((item) => (
                  <div key={item.title} className="mt-6 flex gap-3.5">
                    <div
                      className={`w-10 h-10 shrink-0 rounded-full ${item.color} flex items-center justify-center text-sm shadow-sm`}
                    >
                      <i className={`fa-solid ${item.icon}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-navy">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl sm:text-4xl font-bold text-navy">
            {page.details.title}
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 flex items-center gap-4 hover-card">
              <div className="w-12 h-12 shrink-0 rounded-full bg-orange-50 text-accent flex items-center justify-center text-xl">
                <i className="fa-solid fa-location-arrow" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy">
                  {page.details.addressLabel}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  <span className="font-semibold text-navy">
                    {identity.legalName}
                  </span>
                  <br />
                  {identity.address}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 flex items-center gap-4 hover-card">
              <div className="w-12 h-12 shrink-0 rounded-full bg-orange-50 text-accentdark flex items-center justify-center text-xl">
                <i className="fa-solid fa-phone" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy">
                  {page.details.phoneLabel}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  <a
                    href={identity.phoneLink}
                    className="hover:text-accent transition"
                  >
                    {identity.phone}
                  </a>
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 flex items-center gap-4 hover-card">
              <div className="w-12 h-12 shrink-0 rounded-full bg-stone-100 text-navy flex items-center justify-center text-xl">
                <i className="fa-solid fa-envelope" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy">
                  {page.details.emailLabel}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">
                  <a
                    href={`mailto:${identity.email}`}
                    className="hover:text-accent transition break-all"
                  >
                    {identity.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200 shadow-lg overflow-hidden p-2 sm:p-3 bg-white">
            <iframe
              src={page.details.mapUrl}
              title="WebSetu office on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[360px] sm:h-[440px] rounded-2xl border-0"
            />
          </div>
        </div>
      </section>

      <div className="bg-white pb-12 text-center">
        <p className="font-semibold text-navy">
          {identity.legalName} – Your Partner in Web Development &amp;
          Digital Growth.
        </p>
        <p className="mt-1 text-sm text-slatebrand">
          Serving Businesses Across India.
        </p>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-accent hover:underline"
        >
          Explore our services
          <i className="fa-solid fa-arrow-right text-xs" />
        </Link>
      </div>

      <JsonLd data={contactSchema} />
      <JsonLd data={breadcrumbSchema(contactBreadcrumbs)} />
    </>
  );
}

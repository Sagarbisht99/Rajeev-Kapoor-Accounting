import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SplitIntro from "@/components/layout/SplitIntro";
import InquiryForm from "@/components/forms/InquiryForm";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { identity, site } from "@/lib/site";

const page = site.contactPage;

const pageTitle = "Contact Us";
const pageDescription =
  "Contact Rajeev Kapoor & Associates. Call +91-9322-94-9322 or email rk.associates.ca@gmail.com. Office: Wave One, Sector-18, Noida-201301.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords:
    "contact chartered accountant Noida, CA firm contact, tax consultant Noida, business advisory Delhi, enquiry RKA",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: `${pageTitle} | Rajeev Kapoor & Associates`,
    description: pageDescription,
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Rajeev Kapoor & Associates`,
    description: pageDescription,
    images: ["/og-image.png"],
  },
};

const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Contact Us", href: "/contact" },
];

const contactSchema = [
  webPageSchema({
    type: "ContactPage",
    path: "/contact",
    name: `${pageTitle} | Rajeev Kapoor & Associates`,
    description: pageDescription,
    image: "/og-image.png",
    breadcrumbs,
  }),
  breadcrumbSchema(breadcrumbs),
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/contact-hero.jpg"
        eyebrow="Contact Us"
        title="Begin a confidential conversation"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <SplitIntro
        eyebrow="Get in Touch"
        comment="Professional | Discreet | Reliable"
      >
        <p>
          All enquiries and discussions are handled with complete discretion.
          Reach out to us:
        </p>

        <div className="mt-7 space-y-4 not-italic">
          <a href={identity.phoneLink} className="flex items-center gap-4 group no-underline">
            <span className="w-12 h-12 shrink-0 rounded-full bg-orange-100 text-accentdark flex items-center justify-center text-lg group-hover:bg-accent group-hover:text-white transition">
              <i className="fa-solid fa-phone" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                Phone
              </span>
              <span className="block text-lg font-bold text-accent group-hover:text-navy transition">
                {identity.phone}
              </span>
            </span>
          </a>

          <a
            href={`mailto:${identity.email}`}
            className="flex items-center gap-4 group no-underline"
          >
            <span className="w-12 h-12 shrink-0 rounded-full bg-orange-100 text-accentdark flex items-center justify-center text-lg group-hover:bg-accent group-hover:text-white transition">
              <i className="fa-solid fa-envelope" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                Email
              </span>
              <span className="block text-base font-bold text-navy group-hover:text-accent transition break-all">
                {identity.email}
              </span>
            </span>
          </a>

          <div className="flex items-center gap-4">
            <span className="w-12 h-12 shrink-0 rounded-full bg-orange-100 text-accentdark flex items-center justify-center text-lg">
              <i className="fa-solid fa-location-dot" />
            </span>
            <span>
              <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                Office
              </span>
              <span className="block text-base font-bold text-navy">
                {identity.address}
              </span>
            </span>
          </div>
        </div>
      </SplitIntro>

      <section className="pb-16 bg-white" id="contact-form">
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

              <div className="bg-[#F3F7FB] p-7 sm:p-9">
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

                <div className="mt-8 rounded-2xl bg-white border border-orange-100 p-5 shadow-sm">
                  <p className="text-sm font-bold text-navy">Direct Contact</p>
                  <div className="mt-3 space-y-2 text-sm text-slate-700">
                    <p className="flex items-center gap-2">
                      <i className="fa-solid fa-phone text-accentdark w-4" />
                      <a href={identity.phoneLink} className="hover:text-accent font-semibold text-accent">
                        {identity.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <i className="fa-solid fa-envelope text-accentdark w-4" />
                      <a
                        href={`mailto:${identity.email}`}
                        className="hover:text-accent break-all"
                      >
                        {identity.email}
                      </a>
                    </p>
                    <p className="flex items-start gap-2">
                      <i className="fa-solid fa-location-dot text-accentdark w-4 mt-0.5" />
                      <span>{identity.address}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
            <div className="grid lg:grid-cols-[0.9fr_1.4fr]">
              <div className="bg-navy text-white p-7 sm:p-10 flex flex-col justify-center">
                <span className="inline-block w-fit px-4 py-1.5 rounded-md bg-white/10 border border-white/20 text-orange-300 text-xs font-semibold uppercase tracking-wide">
                  Visit Us
                </span>
                <h2 className="mt-5 text-2xl sm:text-3xl font-bold leading-tight">
                  Our Office
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  <span className="font-semibold text-white">
                    Rajeev Kapoor &amp; Associates
                  </span>
                  <br />
                  <span className="font-semibold text-white">
                    Chartered Accountants
                  </span>
                  <br />
                  {identity.address}
                </p>
                <p className="mt-3 text-sm text-slate-300">
                  <i className="fa-solid fa-phone mr-2 text-orange-400" />
                  <a href={identity.phoneLink} className="text-amberbrand font-semibold hover:text-white">
                    {identity.phone}
                  </a>
                </p>
                <a
                  href="https://maps.app.goo.gl/VhhkjNxZeSBnetio9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white text-sm font-semibold hover:brightness-105 transition shadow-md"
                >
                  Get Directions
                  <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
                </a>
              </div>

              <div className="relative min-h-[320px] sm:min-h-[380px] bg-slate-100">
                <iframe
                  src="https://www.google.com/maps?q=Wave%20One%2C%20Sector%2018%2C%20Noida%2C%20Uttar%20Pradesh%20201301&output=embed"
                  title="Rajeev Kapoor & Associates office location on Google Maps"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {contactSchema.map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
    </>
  );
}

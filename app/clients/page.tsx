import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import SplitIntro from "@/components/layout/SplitIntro";
import TestimonialSlider from "@/components/clients/TestimonialSlider";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";

const pageTitle = "Clients";
const pageDescription =
  "Trusted by leaders and start-ups across Manufacturing, Financial Services, Real Estate, Technology, IT, Hospitality, FMCG, Healthcare, Textiles and more.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords:
    "RKA clients, chartered accountant clients, industries served, manufacturing, financial services, real estate, technology, hospitality, FMCG, healthcare, gems and jewellery, textiles",
  alternates: { canonical: "/clients" },
  openGraph: {
    url: "/clients",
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
  { name: "Clients", href: "/clients" },
];

const clientsSchema = [
  webPageSchema({
    type: "CollectionPage",
    path: "/clients",
    name: `${pageTitle} | Rajeev Kapoor & Associates`,
    description: pageDescription,
    image: "/og-image.png",
    breadcrumbs,
  }),
  breadcrumbSchema(breadcrumbs),
];

const industries = [
  { name: "Manufacturing", icon: "fa-solid fa-industry" },
  { name: "Financial Services", icon: "fa-solid fa-landmark" },
  { name: "Real Estate", icon: "fa-solid fa-building" },
  { name: "Technology", icon: "fa-solid fa-microchip" },
  { name: "IT", icon: "fa-solid fa-laptop-code" },
  { name: "Hospitality", icon: "fa-solid fa-bell-concierge" },
  { name: "FMCG", icon: "fa-solid fa-cart-shopping" },
  { name: "Healthcare", icon: "fa-solid fa-heart-pulse" },
  { name: "Gems & Jewellery", icon: "fa-solid fa-gem" },
  { name: "Textiles", icon: "fa-solid fa-shirt" },
];

export default function ClientsPage() {
  return (
    <>
      <PageHero
        image="/images/clients-hero.jpg"
        eyebrow="Our Clients"
        title="Trusted by Clients across Industries"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Clients" }]}
      />

      <SplitIntro
        eyebrow="Our Clients"
        comment="Relationships built over decades."
      >
        <p>
          Our clients include Leaders and Start-ups in various Industries
          including Manufacturing, Financial Services, Real Estate, Technology,
          Hospitality, FMCG, Healthcare, Gems &amp; Jewellery, Textiles, etc. It
          gives us deep understanding of Business specific requirements and
          challenges, enabling us provide strategies and solutions as per Client
          requirements rather than only standard readymade services.
        </p>
        <p>
          We value long-term relationships and treat every engagement with
          confidentiality, timeliness and respect.
        </p>
        <p>
          <Link href="/contact">Work with us</Link> and let’s discuss what your
          business needs.
        </p>
      </SplitIntro>

      <section className="pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-md bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold">
              Industries We Serve
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl font-bold leading-tight text-navy">
              Deep understanding across diverse sectors
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind) => (
              <div
                key={ind.name}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-orange-100 text-accent flex items-center justify-center text-xl">
                  <i className={ind.icon} />
                </div>
                <p className="mt-3 text-sm font-bold text-navy leading-snug">
                  {ind.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSlider />

      {clientsSchema.map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
    </>
  );
}

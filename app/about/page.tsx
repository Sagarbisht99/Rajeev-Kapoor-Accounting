import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SplitIntro from "@/components/layout/SplitIntro";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { identity } from "@/lib/site";

const pageTitle = "About Us";
const pageDescription =
  "Rajeev Kapoor & Associates (RKA) is a Partnership Firm of Chartered Accountants in Noida and Delhi, serving clients across India since 2003.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords:
    "about Rajeev Kapoor & Associates, chartered accountants Noida, CA firm Delhi, ICAI member, partnership firm chartered accountants",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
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
  { name: "About Us", href: "/about" },
];

const aboutSchema = [
  webPageSchema({
    type: "AboutPage",
    path: "/about",
    name: `${pageTitle} | Rajeev Kapoor & Associates`,
    description: pageDescription,
    image: "/og-image.png",
    breadcrumbs,
  }),
  breadcrumbSchema(breadcrumbs),
];

const glance = [
  { label: "Firm", value: "Partnership Firm of Chartered Accountants" },
  { label: "Established", value: "By CA Rajeev Kapoor (ICAI Member since 2003)" },
  { label: "Offices", value: "Noida & Delhi, with Associates all over India" },
  {
    label: "Focus",
    value: "Business Setup, Management, Compliances, Audits & Assessments",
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

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/websetu/contact-team.jpg"
        eyebrow="About the Firm"
        title="Decades of Professionalism"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <SplitIntro eyebrow="Our Story" comment="Built from practice, not theory.">
        <p>
          Rajeev Kapoor &amp; Associates (RKA) is a Partnership Firm of Chartered
          Accountants having Offices in Noida and Delhi and Associates all over
          India. The firm was setup by CA Rajeev Kapoor, a Member of the
          Institute of Chartered Accountants of India (ICAI) since 2003.
        </p>
        <p>
          RKA provides services related to setting up of Business (Company
          Registration, Firm Registration, GST Registration, Start-up
          Registration, MSME Registration, Trademark, Feasibility Study, Project
          Reports, Business Consultancy, etc.), Business Management (Business
          support services, Outsourcing services, Payroll Services,
          Certifications, Tax Planning, etc.), Compliances (Accounting, GST
          Returns &amp; compliances, TDS Returns &amp; compliances, Income Tax
          Returns &amp; compliances, Capital Gain matters, etc.), Audits, RERA
          Services and Business assessment Services.
        </p>
        <p>
          Our long experiences with our Clients in various Industries including
          Manufacturing, Financial Services, Real Estate, Technology,
          Hospitality, FMCG, Healthcare, Gems &amp; Jewellery, Textiles, gives us
          deep understanding of Business specific requirements and challenges,
          enabling us provide strategies and solutions as per Client
          requirements.
        </p>
      </SplitIntro>

      <section className="pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-green-200 bg-gradient-to-br from-green-50 via-white to-slate-50 p-7 sm:p-10 shadow-xl">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-2xl bg-white text-accent shadow flex items-center justify-center text-xl">
                <i className="fa-solid fa-building-columns" />
              </span>
              <div>
                <div className="text-base font-bold text-navy">
                  At a Glance
                </div>
                <div className="text-xs text-slate-500">
                  {identity.siteName}
                </div>
              </div>
            </div>

            <dl className="mt-7 grid sm:grid-cols-2 gap-6">
              {glance.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-slate-700">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 pt-6 border-t border-green-100">
              <p className="text-xs font-bold text-navy mb-3">
                Industries we serve
              </p>
              <div className="flex flex-wrap gap-2">
                {industries.map((ind) => (
                  <span
                    key={ind}
                    className="inline-flex items-center rounded-full bg-white border border-green-100 px-3 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {aboutSchema.map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
    </>
  );
}

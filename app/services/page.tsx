import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import SplitIntro from "@/components/layout/SplitIntro";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/seo";

const pageTitle = "Services";
const pageDescription =
  "Services by Rajeev Kapoor & Associates: Business Registration, Business Management, Compliances, Audits, RERA and Business Assessment services across India.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords:
    "business registration, company registration, GST registration, MSME registration, tax planning, GST returns, TDS returns, income tax returns, statutory audit, internal audit, business assessment, RERA services",
  alternates: { canonical: "/services" },
  openGraph: {
    url: "/services",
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
  { name: "Services", href: "/services" },
];

const serviceGroups = [
  {
    icon: "fa-solid fa-building",
    title: "Business Registration",
    items: [
      "Company Registration",
      "Firm Registration",
      "GST Registration",
      "Start-up Registration",
      "MSME Registration",
      "Trademark",
      "Feasibility Study",
      "Project Reports",
      "Business Consultancy",
    ],
  },
  {
    icon: "fa-solid fa-briefcase",
    title: "Business Management",
    items: [
      "Business support services",
      "Outsourcing services",
      "Payroll Services",
      "Certifications",
      "Tax Planning",
      "Agreements & Joint Ventures",
      "Policies & Procedures",
      "Financial Discipline",
      "Mergers & Acquisitions",
    ],
  },
  {
    icon: "fa-solid fa-file-lines",
    title: "Compliances",
    items: [
      "Accounting",
      "GST Returns & compliances",
      "TDS Returns & compliances",
      "Income Tax Returns & compliances",
      "ROC Compliances",
      "Capital Gain matters",
      "Labour compliances",
      "CSR Compliances",
    ],
  },
  {
    icon: "fa-solid fa-magnifying-glass-chart",
    title: "Audits",
    items: [
      "Income Tax Audit",
      "GST Audit",
      "Company Statutory Audits",
      "Internal Audits",
      "Stock Audits",
      "TDS Audit",
      "Process Audit",
      "Due Diligence Audit",
      "Special purpose Audits",
    ],
  },
];

const servicesSchema = [
  webPageSchema({
    type: "CollectionPage",
    path: "/services",
    name: `${pageTitle} | Rajeev Kapoor & Associates`,
    description: pageDescription,
    image: "/og-image.png",
    breadcrumbs,
  }),
  breadcrumbSchema(breadcrumbs),
  itemListSchema({
    path: "/services",
    name: "RKA Services",
    items: serviceGroups.map((group) => ({
      name: group.title,
      url: "/services",
    })),
  }),
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image="/images/websetu/services-hero.jpg"
        eyebrow="Our Services"
        title="Services across Industries"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <SplitIntro eyebrow="What We Do" comment="Solutions as per requirements.">
        <p>
          We offer a wide range of professional services tailored to your
          business needs — from setting up a business and managing operations
          to compliances, audits, and independent business assessments.
        </p>
        <p>
          Whether you are starting out, scaling up, or preparing for an audit or
          assessment, our team works with you to understand the requirement and
          deliver the right solution.
        </p>
        <p>
          <Link href="/contact">Enquire now</Link> to discuss your requirement.
        </p>
      </SplitIntro>

      <section className="pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {serviceGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-green-100 text-accent flex items-center justify-center text-xl">
                  <i className={group.icon} />
                </div>
                <h2 className="mt-5 text-lg font-bold text-navy">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <i className="fa-solid fa-circle-check text-accentdark mt-0.5 shrink-0 text-[12px]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-md bg-green-50 border border-green-200 text-green-700 text-xs font-bold">
                Business Assessment Services
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-navy leading-tight">
                Independent business assessments &amp; evaluations
              </h2>
              <div className="mt-6 space-y-5 text-[15px] leading-7 text-slate-600">
                <p>
                  RKA is empaneled for Business Assessments and Evaluations with
                  various Banks and NBFCs for helping them assess and evaluate the
                  Businesses of Applicants for Credit Facilities. We conduct
                  independent assessments and advise them about the Business
                  strengths, weaknesses, opportunities and threats, helping them
                  take decisions about fundings.
                </p>
                <p>
                  We also provide third party Business assessments services to
                  Clients covering finance, operations, customers, people,
                  technology and compliance. It help them make informed decisions
                  about Mergers, Acquisitions, Partnerships, Joint Ventures, etc.
                </p>
                <p>
                  Also, we provide Business assessment service, risk assessment
                  like Business-Diagnosis, to Business owners helping them
                  evaluate how Business currently operates and also flag risks or
                  gaps. We also give a roadmap to improve performance, stay
                  compliant, or prepare for major milestones.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-green-200 bg-white p-7 sm:p-8 shadow-lg">
              <h3 className="text-lg font-bold text-navy">
                What our assessments cover
              </h3>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: "fa-solid fa-indian-rupee-sign", label: "Finance" },
                  { icon: "fa-solid fa-gears", label: "Operations" },
                  { icon: "fa-solid fa-users", label: "Customers" },
                  { icon: "fa-solid fa-user-group", label: "People" },
                  { icon: "fa-solid fa-microchip", label: "Technology" },
                  { icon: "fa-solid fa-scale-balanced", label: "Compliance" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl bg-green-50 border border-green-100 px-4 py-3"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white text-accent flex items-center justify-center shadow-sm">
                      <i className={item.icon} />
                    </span>
                    <span className="text-sm font-semibold text-navy">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-navy text-white p-5">
                <p className="text-sm font-bold">
                  Need a business assessment?
                </p>
                <p className="mt-1 text-xs text-slate-300 leading-5">
                  Get an independent, confidential evaluation to support funding,
                  partnerships, or growth decisions.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green-400 hover:underline"
                >
                  Talk to us <i className="fa-solid fa-arrow-right text-xs" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {servicesSchema.map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
    </>
  );
}

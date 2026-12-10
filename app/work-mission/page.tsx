import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import SplitIntro from "@/components/layout/SplitIntro";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";

const pageTitle = "Work Mission";
const pageDescription =
  "Client’s growth is our growth. Our work mission is timely, accurate and constructive professional service that adds value to clients across India.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords:
    "RKA work mission, client growth, chartered accountant mission, professional advisory services India",
  alternates: { canonical: "/work-mission" },
  openGraph: {
    url: "/work-mission",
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
  { name: "Work Mission", href: "/work-mission" },
];

const workMissionSchema = [
  webPageSchema({
    path: "/work-mission",
    name: `${pageTitle} | Rajeev Kapoor & Associates`,
    description: pageDescription,
    image: "/og-image.png",
    breadcrumbs,
  }),
  breadcrumbSchema(breadcrumbs),
];

const commitments = [
  {
    icon: "fa-solid fa-clock",
    title: "Timeliness",
    text: "We respect the value of your time and deliver services with punctuality and discipline.",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "Accuracy",
    text: "Precise, dependable work that you can rely on for important business decisions.",
  },
  {
    icon: "fa-solid fa-handshake",
    title: "Client-First Approach",
    text: "Your goals guide our advice — we grow when our clients grow.",
  },
  {
    icon: "fa-solid fa-chart-line",
    title: "Value Addition",
    text: "Constructive services that support your business and contribute to economic development.",
  },
];

export default function WorkMissionPage() {
  return (
    <>
      <PageHero
        image="/images/work-mission-hero.jpg"
        eyebrow="Work Mission"
        title="Purpose-driven advisory and services"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work Mission" }]}
      />

      <SplitIntro eyebrow="Our Mission" comment="Client’s growth is our growth">
        <p>
          We believe in the statement &ldquo;Client’s growth is our growth&rdquo;.
          We take pride in assisting our Clients in attaining their goals and
          objectives in the business ventures and projects. We believe in
          timeliness and respect and give importance to the value of clients’ as
          well as our time. In the process, we are guided by the work mission of
          providing quality service to the clients that adds value to them and
          contribute to the economic development of the country.
        </p>
        <p>
          We strive to meet the requirements of the clients through timely,
          accurate and constructive services and look to meet the spectrum of
          clients’ business requirements through wide range of services provided
          by us.
        </p>
      </SplitIntro>

      <section className="pb-16 lg:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {commitments.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-xl">
                  <i className={item.icon} />
                </div>
                <h2 className="mt-4 text-base font-bold text-navy">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-white font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
            >
              Begin a Conversation
              <i className="fa-solid fa-arrow-right text-sm" />
            </Link>
          </div>
        </div>
      </section>

      {workMissionSchema.map((schema, index) => (
        <JsonLd key={index} data={schema} />
      ))}
    </>
  );
}

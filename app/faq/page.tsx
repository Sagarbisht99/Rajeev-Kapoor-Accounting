import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { homeData, site, siteUrl } from "@/lib/site";

const page = site.faqPage;

export const metadata: Metadata = {
  title: {
    absolute: "Web Development & Digital Marketing FAQ | WebSetu",
  },
  description:
    "Answers to common questions about WebSetu web development, Google Business Profile, SEO, Google Ads and digital marketing services in India.",
  keywords:
    "WebSetu FAQ, web development questions, Google My Business FAQ, SEO questions",
  alternates: { canonical: "/faq" },
  openGraph: {
    url: "/faq",
    title: "Web Development & Digital Marketing FAQ | WebSetu",
    description:
      "Answers to common questions about WebSetu web development, Google Business Profile, SEO, Google Ads and digital marketing services in India.",
    images: ["/images/websetu/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development & Digital Marketing FAQ | WebSetu",
    description:
      "Answers to common questions about WebSetu web development, Google Business Profile, SEO, Google Ads and digital marketing services in India.",
    images: ["/images/websetu/og-image.png"],
  },
};

const faqBreadcrumbs = [
  { name: "Home", href: "/" },
  { name: "FAQ", href: "/faq" },
];

const faqWebPageSchema = webPageSchema({
  type: "FAQPage",
  path: "/faq",
  name: "Web Development & Digital Marketing FAQ | WebSetu",
  description:
    "Answers to common questions about WebSetu web development, Google Business Profile, SEO, Google Ads and digital marketing services in India.",
  image: "/images/websetu/og-image.png",
  breadcrumbs: faqBreadcrumbs,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeData.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
  url: `${siteUrl}/faq`,
};

export default function FaqPage() {
  return (
    <>
      <section className="py-12 bg-white min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
            />
          </div>

          <div className="text-center">
            <span className="text-emeraldbrand font-semibold tracking-wide uppercase text-sm">
              {page.eyebrow}
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-navy">
              Have questions in mind?
              <br />
              Find answers here...
            </h1>
            <p className="mt-4 text-sm text-slate-500 max-w-2xl mx-auto">
              {page.intro}
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-4 max-w-6xl mx-auto">
            {homeData.faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group bg-orange-50/50 border border-orange-200 rounded-xl px-5 py-4 reveal"
                name="faq"
                data-delay={(index % 2) + 1}
              >
                <summary className="flex items-center gap-3 cursor-pointer list-none text-[13px] font-semibold text-navy">
                  <i className="fa-solid fa-plus text-navy text-sm group-open:rotate-45 transition shrink-0" />
                  <span>{faq.question}</span>
                </summary>
                <p className="mt-3 pl-7 text-xs leading-5 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            {page.footer}{" "}
            <Link
              href="/contact"
              className="text-accent font-semibold hover:underline"
            >
              {page.footerCta}
            </Link>
            {page.footerSuffix}
          </p>
        </div>
      </section>

      <JsonLd data={faqSchema} />
      <JsonLd data={faqWebPageSchema} />
      <JsonLd data={breadcrumbSchema(faqBreadcrumbs)} />
    </>
  );
}

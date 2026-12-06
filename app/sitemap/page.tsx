import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { blogs, services, site } from "@/lib/site";

const page = site.sitemapPage;

export const metadata: Metadata = {
  title: { absolute: "WebSetu Website Sitemap | All Pages & Services" },
  description:
    "Browse every page on the WebSetu website, including services, pricing, blogs, company information and legal policies.",
  alternates: { canonical: "/sitemap" },
  openGraph: {
    url: "/sitemap",
    title: "Sitemap | WebSetu",
    description:
      "Browse every page on the WebSetu website, including services, pricing, blogs, company information and legal policies.",
    images: ["/images/websetu/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sitemap | WebSetu",
    description:
      "Browse every page on the WebSetu website, including services, pricing, blogs, company information and legal policies.",
    images: ["/images/websetu/og-image.png"],
  },
};

const sitemapBreadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Sitemap", href: "/sitemap" },
];

const sitemapSchema = webPageSchema({
  path: "/sitemap",
  name: "Sitemap | WebSetu",
  description:
    "Browse every page on the WebSetu website, including services, pricing, blogs, company information and legal policies.",
  image: "/images/websetu/og-image.png",
  breadcrumbs: sitemapBreadcrumbs,
});

export default function SitemapPage() {
  return (
    <>
    <section className="py-12 bg-slate-50 min-h-[60vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-5">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
          />
        </div>
        <span className="text-emeraldbrand font-semibold tracking-wide uppercase text-sm">
          {page.eyebrow}
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-navy">
          {page.title}
        </h1>
        <p className="mt-3 text-slatebrand">{page.intro}</p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(page.sections).map(([title, links], index) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover-card reveal"
              data-delay={(index % 3) + 1}
            >
              <h2 className="font-bold text-navy text-lg">{title}</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {links.map(([label, href]) => (
                  <li key={`${label}-${href}`}>
                    <Link
                      href={href}
                      className="text-slate-600 hover:text-emeraldbrand transition"
                    >
                      <i className="fa-solid fa-chevron-right text-xs mr-2 text-emeraldbrand" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover-card reveal">
            <h2 className="font-bold text-navy text-lg">Services</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-600 hover:text-emeraldbrand transition"
                  >
                    <i className="fa-solid fa-chevron-right text-xs mr-2 text-emeraldbrand" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover-card reveal">
            <h2 className="font-bold text-navy text-lg">Latest Articles</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {blogs.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-slate-600 hover:text-emeraldbrand transition"
                  >
                    <i className="fa-solid fa-chevron-right text-xs mr-2 text-emeraldbrand" />
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <JsonLd data={sitemapSchema} />
    <JsonLd data={breadcrumbSchema(sitemapBreadcrumbs)} />
    </>
  );
}

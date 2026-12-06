import type { Metadata } from "next";
import Link from "next/link";
import BlogExplorer from "@/components/blogs/BlogExplorer";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/seo";
import { blogs } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Web Development, SEO & Digital Marketing Blog | WebSetu",
  },
  description:
    "Practical articles on web development, Google Business Profile, SEO, Google Ads and digital growth for Indian businesses from the WebSetu team.",
  keywords:
    "web development blogs, Google My Business tips, SEO insights, e-commerce, website care",
  alternates: { canonical: "/blogs" },
  openGraph: {
    url: "/blogs",
    title: "Web Development, SEO & Digital Marketing Blog | WebSetu",
    description:
      "Practical articles on web development, Google Business Profile, SEO, Google Ads and digital growth for Indian businesses from the WebSetu team.",
    images: ["/images/websetu/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development, SEO & Digital Marketing Blog | WebSetu",
    description:
      "Practical articles on web development, Google Business Profile, SEO, Google Ads and digital growth for Indian businesses from the WebSetu team.",
    images: ["/images/websetu/og-image.png"],
  },
};

const blogBreadcrumbs = [
  { name: "Home", href: "/" },
  { name: "Blogs", href: "/blogs" },
];

const blogCollectionSchema = webPageSchema({
  type: "CollectionPage",
  path: "/blogs",
  name: "Web Development, SEO & Digital Marketing Blog | WebSetu",
  description:
    "Practical articles on web development, Google Business Profile, SEO, Google Ads and digital growth for Indian businesses from the WebSetu team.",
  image: "/images/websetu/og-image.png",
  breadcrumbs: blogBreadcrumbs,
});

const blogItemListSchema = itemListSchema({
  path: "/blogs",
  name: "WebSetu Blog Articles",
  items: blogs.map((post) => ({
    name: post.title,
    url: `/blog/${post.slug}`,
    image: post.image,
  })),
});

export default function BlogsPage() {
  return (
    <>
      <section className="pt-10 pb-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
            />
          </div>
          <span className="text-emeraldbrand font-semibold tracking-wide uppercase text-sm">
            News &amp; Blogs
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-navy">
            Insights for Growing Online
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Practical guidance on web development, Google My Business, SEO and
            digital marketing to help you build a stronger, profitable online
            presence.
          </p>
        </div>
      </section>

      <BlogExplorer posts={blogs} />

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy rounded-3xl px-6 sm:px-12 py-12 text-center shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Need Advice on Your Specific Project?
            </h2>
            <p className="mt-3 text-sm text-slate-300 max-w-2xl mx-auto">
              Articles are a good start, but every business is different. Talk
              to our team for guidance tailored to you.
            </p>
            <Link
              href="/contact"
              data-open-lead-popup
              className="inline-flex items-center gap-2 mt-6 px-7 py-3 rounded-full bg-amberbrand text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
            >
              Contact Us
              <i className="fa-solid fa-arrow-right text-sm" />
            </Link>
          </div>
        </div>
      </section>

      <JsonLd data={blogCollectionSchema} />
      <JsonLd data={blogItemListSchema} />
      <JsonLd data={breadcrumbSchema(blogBreadcrumbs)} />
    </>
  );
}

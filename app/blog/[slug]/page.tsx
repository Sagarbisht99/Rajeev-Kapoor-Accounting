import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { blogs, getBlog, identity, readingMinutes, siteUrl, absoluteUrl } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlog(slug);

  if (!post) {
    return { title: "Article Not Found | WebSetu" };
  }

  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    keywords: post.metaKeywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.date,
      authors: [post.author],
      images: [post.ogImage || post.image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.ogImage || post.image],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getBlog(slug);

  if (!post) notFound();

  const recent = blogs.filter((item) => item.slug !== post.slug).slice(0, 3);

  const articleUrl = `${siteUrl}/blog/${post.slug}`;
  const wordCount = post.content
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    description: post.metaDescription,
    image: absoluteUrl(post.image),
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    wordCount,
    timeRequired: `PT${readingMinutes(post)}M`,
    inLanguage: "en-IN",
    author: { "@type": "Organization", name: post.author },
    publisher: { "@id": `${siteUrl}/#organization` },
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntityOfPage: articleUrl,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blogs",
        item: `${siteUrl}/blogs`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteUrl}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <section className="bg-white pt-10 pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blogs", href: "/blogs" },
                { label: post.title },
              ]}
            />
          </div>

          <div className="reveal">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-[11px] font-semibold uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
              {post.category}
            </span>
            <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[2.7rem] font-bold leading-tight text-navy">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-2">
                <i className="fa-solid fa-circle-user text-accent" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="fa-regular fa-calendar text-accent" />
                {post.dateText}
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="fa-regular fa-clock text-accent" />
                {post.reading}
              </span>
              {post.picks ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 font-bold">
                  <i className="fa-solid fa-star text-[10px]" />
                  Our Pick
                </span>
              ) : null}
            </div>
            <p className="mt-5 text-base leading-8 text-slate-600 max-w-3xl reveal" data-delay="2">
              {post.excerpt}
            </p>
          </div>

          <div className="mt-8 rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-gradient-to-br from-orange-100 to-blue-50 aspect-[3/2] flex items-center justify-center reveal" data-delay="3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-10">
            <article className="bg-white rounded-3xl border border-slate-200 p-7 sm:p-10 shadow-sm">
              {post.video ? (
                <div className="video-wrap mt-7">
                  <iframe
                    src={post.video}
                    title={`Video: ${post.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              ) : null}

              <div
                className="blog-content mt-7 text-[15px] leading-8 text-slate-700"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {post.tags.length > 0 ? (
                <div className="mt-8 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400 mr-1">
                    <i className="fa-solid fa-tags mr-1" />
                    Tags:
                  </span>
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-orange-50 text-accent text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="mt-8 rounded-2xl bg-orange-50/60 border border-orange-200 p-6">
                <h3 className="text-base font-bold text-navy">
                  <i className="fa-solid fa-lightbulb text-accent mr-2" />
                  Need guidance on this topic?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Every business is different. Talk to our business consultants
                  for advice tailored to your situation.
                </p>
                <Link
                  href="/contact"
                  data-open-lead-popup
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full bg-accent text-navy text-sm font-semibold hover:brightness-105 transition shadow-sm btn-shine"
                >
                  Talk To An Expert
                  <i className="fa-solid fa-arrow-right text-xs" />
                </Link>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-6">
                {post.serviceLink ? (
                  <Link
                    href={post.serviceLink}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-accent hover:underline"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square" />
                    Visit link
                  </Link>
                ) : null}
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                >
                  <i className="fa-solid fa-arrow-left" />
                  Back to all articles
                </Link>
              </div>
            </article>

            <aside className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-base font-bold text-navy">
                  Recent Articles
                </h3>
                <div className="mt-4 space-y-4">
                  {recent.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="flex gap-3 group"
                    >
                      <div className="w-14 h-14 shrink-0 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-accent text-lg overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt=""
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-navy leading-snug group-hover:text-accent transition">
                          {item.title}
                        </div>
                        <div className="mt-1 text-[10px] text-slate-500">
                          {item.category}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-navy rounded-2xl p-6 text-white shadow-lg">
                <h3 className="text-base font-bold">Have a question?</h3>
                <p className="mt-2 text-xs text-slate-300">
                  Our team is here to help with web development, Google My Business
                  and online growth.
                </p>
                <Link
                  href="/contact"
                  data-open-lead-popup
                  className="inline-flex items-center gap-2 mt-4 px-4 py-2.5 rounded-full bg-accent text-navy text-xs font-semibold hover:brightness-105 transition"
                >
                  Contact Us
                  <i className="fa-solid fa-arrow-right text-[10px]" />
                </Link>
                <a
                  href={`https://wa.me/${identity.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:brightness-105 transition"
                >
                  <i className="fa-brands fa-whatsapp" />
                  WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );
}

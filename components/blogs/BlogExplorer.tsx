"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/site";

export default function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [filter, setFilter] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(posts.map((post) => post.category))),
    [posts],
  );

  const featured = posts[0];
  const picks = posts.filter((post) => post.picks).slice(0, 3);
  const filtered =
    filter === "all"
      ? posts
      : posts.filter((post) => post.category === filter);

  return (
    <section className="py-14 bg-slate-50 min-h-[50vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {featured ? (
          <article className="grid lg:grid-cols-2 overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm hover-card">
            <div className="h-64 lg:h-auto bg-gradient-to-br from-orange-100 to-orange-300 flex items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-7 sm:p-10 flex flex-col justify-center">
              <span className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-[11px] font-semibold uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
                Latest Article
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-navy leading-snug">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {featured.excerpt}
              </p>
              <div className="mt-5 flex items-center gap-3 text-xs text-slate-500">
                <span>
                  <i className="fa-solid fa-circle text-accent text-[8px] mr-1" />
                  {featured.author}
                </span>
                <span>{featured.dateText}</span>
              </div>
              <Link
                href={`/blog/${featured.slug}`}
                className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-accent hover:underline"
              >
                Read Article
                <i className="fa-solid fa-arrow-right text-xs" />
              </Link>
            </div>
          </article>
        ) : null}

        {picks.length > 0 ? (
          <div className="mt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-[11px] font-bold uppercase tracking-wide">
                  <i className="fa-solid fa-star text-accent" />
                  Our Picks
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-navy">
                  Editor&apos;s handpicked reads
                </h2>
              </div>
              <span className="hidden sm:block text-xs text-slate-500">
                Handpicked by our team
              </span>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {picks.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 hover-card flex flex-col"
                >
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="px-2 py-0.5 rounded-full bg-orange-50 text-accent font-bold uppercase tracking-wide">
                      Our Pick
                    </span>
                    <span>{post.category}</span>
                    <span className="ml-auto whitespace-nowrap">
                      <i className="fa-regular fa-clock mr-1" />
                      {post.reading.replace(" read", "")}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-navy leading-snug group-hover:text-accent transition">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-600 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 text-xs font-semibold text-accent">
                    Read article
                    <i className="fa-solid fa-arrow-right ml-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        <div
          aria-label="Filter articles by category"
          className="mt-12 flex flex-wrap gap-2"
          role="group"
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`blog-filter px-4 py-2 rounded-full text-xs font-semibold border transition ${
              filter === "all" ? "is-active" : "hover:border-accent"
            }`}
          >
            All Articles
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`blog-filter px-4 py-2 rounded-full text-xs font-semibold border transition ${
                filter === category ? "is-active" : "hover:border-accent"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6" id="blog-grid">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="blog-card bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col zoom-img hover-card"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="aspect-[3/2] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                  <span>{post.author}</span>
                  <span>{post.datePretty}</span>
                  <span className="ml-auto whitespace-nowrap">
                    <i className="fa-regular fa-clock mr-1" />
                    {post.reading}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-navy leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-accent transition"
                  >
                    {post.title}
                  </Link>
                  {post.picks ? (
                    <span className="ml-1 align-middle px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold">
                      Our Pick
                    </span>
                  ) : null}
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-600 flex-1">
                  {post.excerpt}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 text-[10px] font-medium border border-slate-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 text-xs font-semibold text-accent hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-8 text-center text-sm text-slate-500">
            No articles found in this category.
          </p>
        ) : null}
      </div>
    </section>
  );
}

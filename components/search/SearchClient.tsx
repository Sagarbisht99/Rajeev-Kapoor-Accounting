"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { blogs, services, site } from "@/lib/site";

const copy = site.search;

type Result = {
  title: string;
  text: string;
  href: string;
  type: string;
};

export default function SearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();
  const [input, setInput] = useState(query);
  const [lastQuery, setLastQuery] = useState(query);

  if (lastQuery !== query) {
    setLastQuery(query);
    setInput(query);
  }

  const results = useMemo<Result[]>(() => {
    if (!query) return [];
    const needle = query.toLowerCase();

    const serviceResults: Result[] = services
      .filter(
        (service) =>
          service.title.toLowerCase().includes(needle) ||
          service.description.toLowerCase().includes(needle),
      )
      .map((service) => ({
        title: service.title,
        text: service.description,
        href: `/services/${service.slug}`,
        type: copy.serviceType,
      }));

    const blogResults: Result[] = blogs
      .filter(
        (post) =>
          post.title.toLowerCase().includes(needle) ||
          post.excerpt.toLowerCase().includes(needle),
      )
      .map((post) => ({
        title: post.title,
        text: post.excerpt,
        href: `/blog/${post.slug}`,
        type: copy.articleType,
      }));

    return [...serviceResults, ...blogResults];
  }, [query]);

  return (
    <section className="py-14 bg-slate-50 min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-navy">{copy.title}</h1>

        <form
          method="GET"
          action="/search"
          className="mt-6 flex gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            const value = input.trim();
            router.push(value ? `/search?q=${encodeURIComponent(value)}` : "/search");
          }}
        >
          <input
            type="search"
            name="q"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={copy.placeholder}
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-accent"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-accent text-navy font-semibold text-sm"
          >
            {copy.button}
          </button>
        </form>

        {!query ? (
          <p className="mt-8 text-slate-500 text-sm">{copy.emptyPrompt}</p>
        ) : results.length === 0 ? (
          <p className="mt-8 text-slate-500 text-sm">
            {copy.noResults} “{query}”. {copy.noResultsSuffix}{" "}
            <Link href="/contact" className="text-accent hover:underline">
              {copy.askTeam}
            </Link>
            .
          </p>
        ) : (
          <>
            <p className="mt-6 text-sm text-slate-500">
              {results.length} {copy.resultSuffix} “{query}”
            </p>
            <div className="mt-4 space-y-3">
              {results.map((result) => (
                <Link
                  key={`${result.type}-${result.href}`}
                  href={result.href}
                  className="block bg-white rounded-2xl border border-slate-200 p-5 hover:border-accent transition"
                >
                  <span className="text-[10px] uppercase tracking-wide text-accent font-bold">
                    {result.type}
                  </span>
                  <h2 className="mt-1 font-bold text-navy">{result.title}</h2>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                    {result.text.length > 180
                      ? `${result.text.slice(0, 180).trimEnd()}…`
                      : result.text}
                  </p>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

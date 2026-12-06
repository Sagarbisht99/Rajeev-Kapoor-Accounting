import type { Metadata } from "next";
import { Suspense } from "react";
import SearchClient from "@/components/search/SearchClient";

export const metadata: Metadata = {
  title: { absolute: "Search | WebSetu" },
  description:
    "Search web development, Google My Business, SEO and digital growth services from WebSetu.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <section className="py-14 bg-slate-50 min-h-[60vh]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-navy">Search results</h1>
            <p className="mt-8 text-sm text-slate-500">Loading search…</p>
          </div>
        </section>
      }
    >
      <SearchClient />
    </Suspense>
  );
}

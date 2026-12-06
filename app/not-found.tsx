import Link from "next/link";
import { site } from "@/lib/site";

const copy = site.notFound;

export default function NotFound() {
  return (
    <section className="py-20 bg-white min-h-[50vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 text-accent flex items-center justify-center text-2xl">
          <i className="fa-solid fa-circle-exclamation" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-navy">{copy.title}</h1>
        <p className="mt-3 text-slatebrand">{copy.text}</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-amberbrand text-navy font-semibold hover:brightness-105 transition shadow-md"
          >
            {copy.cta}
            <i className="fa-solid fa-arrow-right text-sm" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white border-2 border-accent text-accent font-semibold hover:bg-orange-50 transition shadow-sm"
          >
            Explore Services
            <i className="fa-solid fa-arrow-right text-sm" />
          </Link>
        </div>
      </div>
    </section>
  );
}

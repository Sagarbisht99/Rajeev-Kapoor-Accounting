import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20 bg-white min-h-[50vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 text-accent flex items-center justify-center text-2xl">
          <i className="fa-solid fa-circle-exclamation" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-navy">Page Not Found</h1>
        <p className="mt-3 text-slate-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-accent text-white font-semibold hover:brightness-105 transition shadow-md"
          >
            Go to Home
            <i className="fa-solid fa-arrow-right text-sm" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white border-2 border-accent text-accent font-semibold hover:bg-orange-50 transition shadow-sm"
          >
            Contact Us
            <i className="fa-solid fa-arrow-right text-sm" />
          </Link>
        </div>
      </div>
    </section>
  );
}

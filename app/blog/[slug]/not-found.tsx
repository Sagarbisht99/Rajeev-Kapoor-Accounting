import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { site } from "@/lib/site";

const copy = site.notFound;

export default function BlogNotFound() {
  return (
    <section className="py-20 bg-white min-h-[55vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-center">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blogs", href: "/blogs" },
              { label: copy.blogTitle },
            ]}
          />
        </div>
        <div className="text-center pt-10">
          <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 text-accent flex items-center justify-center text-2xl">
            <i className="fa-solid fa-newspaper" />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-navy">
            {copy.blogTitle}
          </h1>
          <p className="mt-3 text-slatebrand">{copy.blogText}</p>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 mt-7 px-7 py-3 rounded-full bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md"
          >
            {copy.blogCta}
            <i className="fa-solid fa-arrow-right text-sm" />
          </Link>
        </div>
      </div>
    </section>
  );
}

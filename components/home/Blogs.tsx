import Link from "next/link";
import BlogCard from "@/components/blogs/BlogCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { blogs, site } from "@/lib/site";

const section = site.home.blogs;
const latest = blogs.slice(0, 3);

export default function Blogs() {
  return (
    <section className="py-16 lg:py-20 bg-slate-50" id="blogs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} />

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {latest.map((post, index) => (
            <BlogCard key={post.slug} post={post} delay={index + 1} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
          >
            {section.cta} <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { BlogPost } from "@/lib/site";

export default function BlogCard({
  post,
  delay = 1,
}: {
  post: BlogPost;
  delay?: number;
}) {
  return (
    <article
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col zoom-img hover-card reveal"
      data-delay={delay}
    >
      <Link
        href={`/blog/${post.slug}`}
        className="block aspect-[3/2] bg-gradient-to-br from-orange-100 to-orange-300 overflow-hidden"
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
          <span>
            <i className="fa-solid fa-circle text-orange-500 text-[8px] mr-1" />
            {post.author}
          </span>
          <span>
            <i className="fa-regular fa-folder mr-1" />
            {post.category}
          </span>
        </div>
        <h3 className="mt-3 text-base font-bold text-navy leading-snug">
          <Link
            href={`/blog/${post.slug}`}
            className="hover:text-accent transition"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 text-xs leading-5 text-slate-600 flex-1">
          {post.excerpt}
        </p>
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-500">{post.datePretty}</span>
          <Link
            href={`/blog/${post.slug}`}
            className="font-semibold text-navy hover:text-accent"
          >
            Read More
          </Link>
        </div>
      </div>
    </article>
  );
}

import Link from "next/link";
import type { Service } from "@/lib/site";

export default function ServiceCard({
  service,
  delay = 1,
}: {
  service: Service;
  delay?: number;
}) {
  return (
    <article
      className="group bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 hover-card reveal"
      data-delay={delay}
    >
      <Link
        href={`/services/${service.slug}`}
        className="block h-40 bg-gradient-to-br from-orange-100 to-orange-200 overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.image}
          alt={`${service.title} services by WebSetu`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </Link>
      <div className="p-6">
        <div className="w-14 h-14 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-xl mb-5 group-hover:bg-emeraldbrand group-hover:text-white transition icon-pop">
          <i className={service.icon} />
        </div>
        <h3 className="text-xl font-semibold text-navy">
          <Link
            href={`/services/${service.slug}`}
            className="hover:text-accent transition"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-3 text-slatebrand leading-relaxed">
          {service.description}
        </p>
        <div className="mt-5 flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-accent bg-orange-50 px-3 py-1 rounded-full">
            {service.priceLabel}
          </span>
          <Link
            href={`/services/${service.slug}`}
            className="text-sm font-semibold text-navy hover:text-emeraldbrand transition whitespace-nowrap"
          >
            View Details <i className="fa-solid fa-arrow-right ml-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

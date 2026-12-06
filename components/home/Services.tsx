import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/services/ServiceCard";
import { services, site } from "@/lib/site";

const section = site.home.services;

export default function Services() {
  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              delay={(index % 3) + 1}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services#all-services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
          >
            {section.cta} <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}

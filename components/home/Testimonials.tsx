import SectionHeading from "@/components/ui/SectionHeading";
import { site, testimonials } from "@/lib/site";

const section = site.home.testimonials;

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-20 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover-card reveal flex flex-col h-full"
              data-delay={(index % 4) + 1}
            >
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  loading="lazy"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 bg-slate-100"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-navy truncate">
                    {testimonial.name}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {testimonial.role}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-600 flex-1">
                “{testimonial.text}”
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

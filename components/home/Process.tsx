import SectionHeading from "@/components/ui/SectionHeading";
import { homeData, site } from "@/lib/site";

const section = site.home.process;

export default function Process() {
  return (
    <section className="py-16 lg:py-20 bg-slate-50" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
        />

        <div className="mt-12 flex flex-col lg:flex-row gap-4 items-stretch">
          {homeData.process.map((step, index) => (
            <div className="contents" key={step.title}>
              {index > 0 ? (
                <div className="hidden lg:flex items-center text-accent text-2xl process-arrow">
                  <i className="fa-solid fa-arrow-right" />
                </div>
              ) : null}
              <div
                className="flex-1 rounded-2xl overflow-hidden shadow-md bg-white border border-slate-100 hover-card reveal"
                data-delay={index + 1}
              >
                <div className="h-44 overflow-hidden bg-orange-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-orange-100 text-accent flex items-center justify-center text-[11px] font-bold shrink-0">
                      {index + 1}
                    </span>
                    <h3 className="text-sm font-bold text-navy">{step.title}</h3>
                  </div>
                  <p className="mt-2 text-[11px] leading-5 text-slate-600">
                    {step.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

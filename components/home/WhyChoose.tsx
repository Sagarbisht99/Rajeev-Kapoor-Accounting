import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

const why = site.home.why;

export default function WhyChoose() {
  return (
    <section className="py-16 lg:py-20 bg-slate-50" id="why-choose">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal max-w-3xl mx-auto">
          <SectionHeading
            eyebrow={why.eyebrow}
            title={why.title}
            intro={why.intro}
          />
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {why.cards.map((card, index) => (
            <article
              key={card.title}
              className="group h-full flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 hover-card reveal"
              data-delay={(index % 3) + 1}
            >
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-accent flex items-center justify-center text-xl icon-pop">
                <i className={`fa-solid ${card.icon}`} />
              </div>
              <h3 className="mt-5 text-base font-bold text-navy leading-snug">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 text-justify flex-1">
                {card.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

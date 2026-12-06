import SectionHeading from "@/components/ui/SectionHeading";
import { homeData, site } from "@/lib/site";

const section = site.home.faq;

export default function Faq() {
  return (
    <section className="py-16 lg:py-20 bg-white" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} />

        <div className="mt-12 grid md:grid-cols-2 gap-4">
          {homeData.faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group bg-orange-50/50 border border-orange-200 rounded-xl px-5 py-4 reveal"
              data-delay={(index % 2) + 1}
              name="faq"
            >
              <summary className="flex items-center gap-3 cursor-pointer list-none text-[13px] font-semibold text-navy">
                <i className="fa-solid fa-plus text-navy text-sm group-open:rotate-45 transition shrink-0" />
                <span>{faq.question}</span>
              </summary>
              <p className="mt-3 pl-7 text-xs leading-5 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

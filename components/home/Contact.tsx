import InquiryForm from "@/components/forms/InquiryForm";
import { identity, site } from "@/lib/site";

const section = site.home.contact;

export default function Contact() {
  return (
    <section className="py-20 bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-emeraldbrand font-semibold tracking-wide uppercase text-sm">
            {section.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-navy">
            {section.title}
          </h2>
          <p className="mt-4 text-slatebrand text-lg">{section.intro}</p>
          <p className="mt-3 text-slatebrand text-base max-w-3xl mx-auto">
            {section.text}
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold text-navy">{section.speakTitle}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {section.speakText}
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center">
                  <i className="fa-solid fa-phone" />
                </div>
                <div>
                  <div className="text-sm text-slatebrand">Call Us</div>
                  <a
                    href={identity.phoneLink}
                    className="font-semibold text-navy hover:text-accent transition"
                  >
                    {identity.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center">
                  <i className="fa-solid fa-envelope" />
                </div>
                <div>
                  <div className="text-sm text-slatebrand">Email</div>
                  <a
                    href={`mailto:${identity.email}`}
                    className="font-semibold text-navy hover:text-accent transition break-all"
                  >
                    {identity.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <div>
                  <div className="text-sm text-slatebrand">Office</div>
                  <div className="font-semibold text-navy">
                    {identity.address}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center">
                  <i className="fa-regular fa-clock" />
                </div>
                <div>
                  <div className="text-sm text-slatebrand">Working Hours</div>
                  <div className="font-semibold text-navy">
                    Monday – Saturday, 10:00 AM – 6:00 PM
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h3 className="font-semibold text-navy">{section.whyTitle}</h3>
              <ul className="mt-3 space-y-2 text-slatebrand text-sm">
                {section.whyItems.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-check text-emeraldbrand mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm reveal">
            <h3 className="text-2xl font-bold text-navy">{section.formTitle}</h3>
            <p className="text-slatebrand mt-2 text-sm">{section.formIntro}</p>
            <InquiryForm formId="contact-lead-form" />
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="font-semibold text-navy">
            {identity.legalName} – Your Partner in Web Development &amp;
            Digital Growth.
          </p>
          <p className="mt-1 text-sm text-slatebrand">
            Serving Businesses Across India.
          </p>
        </div>
      </div>
    </section>
  );
}

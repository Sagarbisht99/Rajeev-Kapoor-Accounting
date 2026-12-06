import { homeData, site } from "@/lib/site";

const hero = site.home.hero;

export default function Hero() {
  return (
    <section id="home" className="hero-section relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 relative">
        <div className="grid lg:grid-cols-[3fr_2fr] gap-10 items-center">
          <div>
            <div
              className="inline-flex items-start gap-2.5 rounded-2xl border border-orange-200 bg-white/85 backdrop-blur px-4 py-2.5 max-w-2xl reveal"
              data-delay="1"
            >
              <i className="fa-solid fa-briefcase text-accent mt-0.5" />
              <span className="text-[11px] sm:text-xs font-semibold leading-5 text-navy">
                {hero.eyebrow}
              </span>
            </div>

            <h1
              className="mt-5 text-4xl sm:text-5xl lg:text-[3.15rem] font-bold leading-[1.15] text-navy tracking-tight reveal"
              data-delay="2"
            >
              {hero.title}
            </h1>

            <p
              className="mt-5 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed reveal"
              data-delay="3"
            >
              <strong className="text-navy">{hero.subtitleStrong}</strong>
              <br />
              {hero.subtitle}
            </p>

            <div
              className="mt-7 flex flex-col sm:flex-row gap-4 reveal"
              data-delay="4"
            >
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-amberbrand text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
              >
                {hero.primaryCta.label} <i className="fa-solid fa-arrow-right" />
              </a>
              <a
                href="#contact"
                data-open-lead-popup
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-accentlight text-navy font-semibold hover:brightness-105 transition shadow-md btn-shine hover-lift"
              >
                {hero.secondaryCta.label} <i className="fa-solid fa-arrow-right" />
              </a>
            </div>
          </div>

        </div>

        <div
          className="mt-10 lg:mt-12 bg-white rounded-3xl shadow-xl border border-slate-100 px-6 sm:px-10 py-6 grid grid-cols-2 lg:grid-cols-4 gap-8 reveal"
          data-delay="5"
        >
          {homeData.stats.map((stat) => (
            <div
              className="text-center hover-lift rounded-xl p-2"
              key={stat.label}
            >
              <div
                className="text-3xl sm:text-4xl font-bold text-navy count-up"
                data-target={stat.target}
                data-suffix={stat.suffix}
              >
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-slatebrand">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { site } from "@/lib/site";

const section = site.home.industries;

export default function Industries() {
  return (
    <section
      className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-50 via-orange-50/20 to-slate-50 overflow-hidden"
      id="industries"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-orange-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-200/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-700 text-xs font-semibold uppercase tracking-wide shadow-xs">
            <span className="w-2 h-2 rounded-full bg-amberbrand animate-ping" />
            {section.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-navy leading-tight">
            {section.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed">
            {section.intro}
          </p>
        </div>

        <div className="orbit-stage relative hidden lg:block mx-auto mt-12 w-full max-w-[900px] aspect-square">
          <div className="orbit-aura absolute inset-[12%] rounded-full" />
          <div className="orbit-ring-line absolute inset-[3%] rounded-full" />
          <div className="orbit-ring-line orbit-ring-line--inner absolute inset-[24%] rounded-full" />
          <div className="orbit-dashes absolute inset-[10%] rounded-full" />
          <div className="orbit-dashes orbit-dashes--inner absolute inset-[21%] rounded-full" />

          <div className="orbit-track absolute inset-0">
            {section.items.map((item, index) => {
              const angle = (index * 360) / section.items.length;
              return (
                <div
                  key={item.name}
                  className="orbit-arm"
                  style={
                    {
                      "--angle": `${angle}deg`,
                      "--counter": `${-angle}deg`,
                      "--i": index,
                    } as React.CSSProperties
                  }
                >
                  <span className="orbit-line" />
                  <div className="orbit-node">
                    <div className="orbit-item-upright">
                      <div className="orbit-card-item group w-32 cursor-pointer rounded-2xl border border-slate-200/90 bg-white/95 p-3 text-center shadow-md backdrop-blur-md">
                        <span className="orbit-card-item__icon mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-accent text-lg shadow-inner">
                          <i className={`fa-solid ${item.icon}`} />
                        </span>
                        <span className="orbit-card-item__label mt-2 block text-[11px] font-bold leading-tight text-navy">
                          {item.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="orbit-comets absolute inset-0">
            <span className="orbit-comet" />
            <span className="orbit-comet orbit-comet--opposite" />
          </div>

          <div className="orbit-hub absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
            <span className="orbit-hub-pulse" />
            <span className="orbit-hub-ring" />
            <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-accent bg-white shadow-[0_15px_50px_-10px_rgba(249,115,22,0.25)] transition-transform duration-500 hover:scale-105">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-mark.png"
                alt="WebSetu"
                loading="lazy"
                className="w-16 h-16 object-contain"
              />
              <span className="mt-1.5 rounded-full bg-orange-50 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-orange-600">
                Pan India
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-3.5 sm:gap-4">
          {section.items.map((item, index) => (
            <div
              key={item.name}
              className="group relative bg-white border border-slate-200/80 rounded-2xl p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-lg reveal overflow-hidden"
              data-delay={(index % 6) + 1}
            >
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-orange-400 to-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-accent text-lg transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:scale-110">
                <i className={`fa-solid ${item.icon}`} />
              </span>
              <div className="mt-2.5 text-xs font-bold leading-tight text-navy sm:text-[13px]">
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

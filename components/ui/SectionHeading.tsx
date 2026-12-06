export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
}) {
  const centered = align === "center";

  return (
    <div className={centered ? "text-center max-w-3xl mx-auto" : ""}>
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wide">
        <span className="w-1.5 h-1.5 rounded-full bg-amberbrand" />
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-3xl sm:text-4xl font-bold text-navy${
          centered ? "" : " leading-tight"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={
            centered
              ? "mt-3 text-sm sm:text-base text-slate-500 leading-relaxed"
              : "mt-3 text-slatebrand text-lg"
          }
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

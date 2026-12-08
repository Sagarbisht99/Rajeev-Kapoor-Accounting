import type { ReactNode } from "react";

type SplitIntroProps = {
  eyebrow: string;
  comment: string;
  children: ReactNode;
};

/**
 * Editorial two-column intro: a boxed statement on the left and the full
 * matter on the right.
 */
export default function SplitIntro({
  eyebrow,
  comment,
  children,
}: SplitIntroProps) {
  return (
    <section className="split-intro bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
          <div className="split-intro__aside">
            <span className="split-intro__eyebrow">{eyebrow}</span>
            <span className="split-intro__rule" aria-hidden="true" />
            <blockquote className="split-intro__comment">{comment}</blockquote>
          </div>
          <div className="split-intro__matter">{children}</div>
        </div>
      </div>
    </section>
  );
}

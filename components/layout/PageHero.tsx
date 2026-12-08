import Breadcrumbs from "@/components/seo/Breadcrumbs";

type Crumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  image: string;
  eyebrow: string;
  title: string;
  breadcrumbs?: Crumb[];
};

/**
 * Full-bleed editorial page banner: background picture with a navy veil,
 * small eyebrow label, short rule and a large serif title.
 */
export default function PageHero({
  image,
  eyebrow,
  title,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div
        className="page-hero__media"
        style={{ backgroundImage: `url('${image}')` }}
        aria-hidden="true"
      />
      <div className="page-hero__veil" aria-hidden="true" />
      <div className="page-hero__inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs ? (
          <div className="page-hero__breadcrumbs">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        ) : null}
        <div className="page-hero__copy">
          <span className="page-hero__eyebrow">{eyebrow}</span>
          <span className="page-hero__rule" aria-hidden="true" />
          <h1 className="page-hero__title">{title}</h1>
        </div>
      </div>
    </section>
  );
}

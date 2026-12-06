import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";
import type { LegalPage } from "@/lib/site";

export default function LegalPageView({
  page,
  path,
}: {
  page: LegalPage;
  path: string;
}) {
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: page.title, href: path },
  ];

  const schema = webPageSchema({
    path,
    name: `${page.title} | WebSetu`,
    description: page.metaDescription,
    breadcrumbs,
  });

  return (
    <>
      <section className="py-12 bg-white min-h-[60vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: page.title }]}
            />
          </div>
          <span className="text-emeraldbrand font-semibold tracking-wide uppercase text-sm">
            Legal
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-navy">
            {page.title}
          </h1>
          <p className="mt-3 text-slatebrand">{page.intro}</p>

          <div className="mt-10 space-y-8 text-sm leading-7 text-slate-600">
            {page.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-bold text-navy">
                  {section.heading}
                </h2>
                <p className="mt-2 whitespace-pre-line">{section.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-xs text-slate-400">
            Last updated: {page.lastUpdated}
          </p>
        </div>
      </section>

      <JsonLd data={schema} />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
    </>
  );
}

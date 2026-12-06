import { siteUrl } from "@/lib/site";

export type Crumb = {
  name: string;
  href: string;
};

export type WebPageType =
  | "WebPage"
  | "AboutPage"
  | "ContactPage"
  | "CollectionPage"
  | "FAQPage"
  | "SearchResultsPage";

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Map a plan's billing note to a schema.org unit code.
 * "Per month" → MONTH, "Per year" → ANN, everything else → ONE_TIME.
 */
export function priceUnitFromNote(
  note: string,
): "MONTH" | "ANN" | "ONE_TIME" {
  const value = note.toLowerCase();
  if (value.includes("per month") || value.includes("/month")) return "MONTH";
  if (value.includes("per year") || value.includes("/year")) return "ANN";
  return "ONE_TIME";
}

export function breadcrumbSchema(items: Crumb[]) {
  const lastHref = items[items.length - 1]?.href ?? "/";

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(lastHref)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function webPageSchema({
  type = "WebPage",
  path,
  name,
  description,
  image,
  breadcrumbs,
}: {
  type?: WebPageType;
  path: string;
  name: string;
  description: string;
  image?: string;
  breadcrumbs?: Crumb[];
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    ...(image
      ? {
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: absoluteUrl(image),
          },
        }
      : {}),
    ...(breadcrumbs
      ? { breadcrumb: { "@id": `${url}#breadcrumb` } }
      : {}),
  };
}

export function faqSchema(
  faqs: Array<{ question: string; answer: string }>,
  path: string,
) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function itemListSchema({
  path,
  name,
  items,
}: {
  path: string;
  name: string;
  items: Array<{ name: string; url: string; image?: string }>;
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#itemlist`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
      ...(item.image ? { image: absoluteUrl(item.image) } : {}),
    })),
  };
}

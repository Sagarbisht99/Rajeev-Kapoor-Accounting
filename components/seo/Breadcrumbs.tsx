import Link from "next/link";

type Crumb = {
  label: string;
  href?: string;
};

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={`${item.label}-${index}`} className="contents">
            {index > 0 ? (
              <i
                className="fa-solid fa-chevron-right breadcrumb__separator"
                aria-hidden="true"
              />
            ) : null}
            {isLast || !item.href ? (
              <span
                className={isLast ? "breadcrumb__current" : "breadcrumb__link"}
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="breadcrumb__link">
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

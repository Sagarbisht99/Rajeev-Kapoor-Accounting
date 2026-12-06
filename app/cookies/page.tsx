import type { Metadata } from "next";
import LegalPageView from "@/components/legal/LegalPageView";
import { getLegalPage } from "@/lib/site";

const page = getLegalPage("cookies")!;

export const metadata: Metadata = {
  title: { absolute: "Cookie Policy | WebSetu Digital Solutions" },
  description: page.metaDescription,
  alternates: { canonical: "/cookies" },
  openGraph: {
    url: "/cookies",
    title: `${page.title} | WebSetu`,
    description: page.metaDescription,
    images: ["/images/websetu/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${page.title} | WebSetu`,
    description: page.metaDescription,
    images: ["/images/websetu/og-image.png"],
  },
};

export default function CookiesPage() {
  return <LegalPageView page={page} path="/cookies" />;
}

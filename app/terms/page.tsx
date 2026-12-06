import type { Metadata } from "next";
import LegalPageView from "@/components/legal/LegalPageView";
import { getLegalPage } from "@/lib/site";

const page = getLegalPage("terms")!;

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions | WebSetu Digital Solutions" },
  description: page.metaDescription,
  alternates: { canonical: "/terms" },
  openGraph: {
    url: "/terms",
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

export default function TermsPage() {
  return <LegalPageView page={page} path="/terms" />;
}

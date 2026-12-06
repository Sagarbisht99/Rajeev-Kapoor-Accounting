import type { Metadata } from "next";
import LegalPageView from "@/components/legal/LegalPageView";
import { getLegalPage } from "@/lib/site";

const page = getLegalPage("disclaimer")!;

export const metadata: Metadata = {
  title: { absolute: "Website Disclaimer | WebSetu Digital Solutions" },
  description: page.metaDescription,
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    url: "/disclaimer",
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

export default function DisclaimerPage() {
  return <LegalPageView page={page} path="/disclaimer" />;
}

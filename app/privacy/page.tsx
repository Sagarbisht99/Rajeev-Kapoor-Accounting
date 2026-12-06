import type { Metadata } from "next";
import LegalPageView from "@/components/legal/LegalPageView";
import { getLegalPage } from "@/lib/site";

const page = getLegalPage("privacy")!;

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | WebSetu Digital Solutions" },
  description: page.metaDescription,
  alternates: { canonical: "/privacy" },
  openGraph: {
    url: "/privacy",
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

export default function PrivacyPage() {
  return <LegalPageView page={page} path="/privacy" />;
}

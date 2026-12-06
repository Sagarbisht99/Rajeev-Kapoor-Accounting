import type { Metadata } from "next";
import LegalPageView from "@/components/legal/LegalPageView";
import { getLegalPage } from "@/lib/site";

const page = getLegalPage("user-data-privacy")!;

export const metadata: Metadata = {
  title: { absolute: "User Data Privacy | WebSetu Digital Solutions" },
  description: page.metaDescription,
  alternates: { canonical: "/user-data-privacy" },
  openGraph: {
    url: "/user-data-privacy",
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

export default function UserDataPrivacyPage() {
  return <LegalPageView page={page} path="/user-data-privacy" />;
}

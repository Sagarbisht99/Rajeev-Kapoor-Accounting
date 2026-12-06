import type { Metadata } from "next";
import LegalPageView from "@/components/legal/LegalPageView";
import { getLegalPage } from "@/lib/site";

const page = getLegalPage("refund-cancellation")!;

export const metadata: Metadata = {
  title: { absolute: `${page.title} | WebSetu` },
  description: page.metaDescription,
  alternates: { canonical: "/refund-cancellation" },
  openGraph: {
    url: "/refund-cancellation",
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

export default function RefundCancellationPage() {
  return <LegalPageView page={page} path="/refund-cancellation" />;
}

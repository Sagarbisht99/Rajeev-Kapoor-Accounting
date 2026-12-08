import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import EnquiryPopup from "@/components/layout/EnquiryPopup";
import PageEffects from "@/components/layout/PageEffects";
import JsonLd from "@/components/seo/JsonLd";
import { identity, siteUrl } from "@/lib/site";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const defaultTitle = "Rajeev Kapoor & Associates | Chartered Accountants in Noida & Delhi";
const defaultDescription =
  "Rajeev Kapoor & Associates (RKA) is a Partnership Firm of Chartered Accountants in Noida and Delhi, providing business registration, management, compliance, audit, and business assessment services across India.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Rajeev Kapoor & Associates",
  },
  description: defaultDescription,
  applicationName: identity.siteName,
  authors: [{ name: identity.legalName, url: siteUrl }],
  creator: identity.legalName,
  publisher: identity.legalName,
  category: "Chartered Accountants",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: identity.siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/images/websetu/og-image.png",
        width: 1200,
        height: 630,
        alt: identity.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/websetu/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F8FC",
};

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AccountingService",
      "@id": organizationId,
      name: identity.siteName,
      legalName: identity.legalName,
      url: siteUrl,
      description: defaultDescription,
      telephone: identity.phone,
      email: identity.email,
      areaServed: { "@type": "Country", name: "India" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Wave One, Sector-18",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201301",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: identity.phone,
        email: identity.email,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
        url: `${siteUrl}/contact`,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: identity.siteName,
      description: defaultDescription,
      inLanguage: "en-IN",
      publisher: { "@id": organizationId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body className="min-h-full bg-cream text-slate-700 antialiased">
        <a href="#main-content" className="sr-only sr-only-focusable">
          Skip to main content
        </a>
        <JsonLd data={globalSchema} />
        <PageEffects />
        <Header />
        <main id="main-content" className="site-main">
          {children}
        </main>
        <Footer />
        <FloatingActions />
        <EnquiryPopup />
      </body>
    </html>
  );
}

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

const defaultTitle = "Rajeev Kapoor & Associates | Chartered Accountants";
const defaultDescription =
  "Chartered accountants in Noida & Delhi offering business registration, GST, income tax, audits and business assessment services across India.";
const defaultKeywords =
  "chartered accountant Noida, chartered accountant Delhi, CA firm India, business registration, GST registration, income tax returns, TDS returns, statutory audit, internal audit, business assessment, RERA services, tax planning, Rajeev Kapoor & Associates";

const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Rajeev Kapoor & Associates — Chartered Accountants",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | Rajeev Kapoor & Associates",
  },
  description: defaultDescription,
  keywords: defaultKeywords,
  applicationName: identity.siteName,
  authors: [{ name: identity.legalName, url: siteUrl }],
  creator: identity.legalName,
  publisher: identity.legalName,
  category: "Chartered Accountants",
  classification: "Accounting, Taxation, Audit & Business Advisory",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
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
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F8FC",
};

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

const serviceCatalog = [
  {
    name: "Business Registration",
    items: [
      "Company Registration",
      "Firm Registration",
      "GST Registration",
      "Start-up Registration",
      "MSME Registration",
      "Trademark",
      "Feasibility Study",
      "Project Reports",
      "Business Consultancy",
    ],
  },
  {
    name: "Business Management",
    items: [
      "Business support services",
      "Outsourcing services",
      "Payroll Services",
      "Certifications",
      "Tax Planning",
      "Agreements & Joint Ventures",
      "Policies & Procedures",
      "Financial Discipline",
      "Mergers & Acquisitions",
    ],
  },
  {
    name: "Compliances",
    items: [
      "Accounting",
      "GST Returns & compliances",
      "TDS Returns & compliances",
      "Income Tax Returns & compliances",
      "ROC Compliances",
      "Capital Gain matters",
      "Labour compliances",
      "CSR Compliances",
    ],
  },
  {
    name: "Audits",
    items: [
      "Income Tax Audit",
      "GST Audit",
      "Company Statutory Audits",
      "Internal Audits",
      "Stock Audits",
      "TDS Audit",
      "Process Audit",
      "Due Diligence Audit",
      "Special purpose Audits",
    ],
  },
  {
    name: "Business Assessment Services",
    items: [
      "Business Assessments & Evaluations",
      "Credit Facility Assessments",
      "Third-party Business Assessments",
      "Business Diagnosis",
      "Risk Assessment",
    ],
  },
  {
    name: "RERA Services",
    items: ["RERA Registration", "RERA Compliances"],
  },
];

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AccountingService",
      "@id": organizationId,
      name: identity.siteName,
      legalName: identity.legalName,
      alternateName: "RKA Chartered Accountants",
      url: siteUrl,
      description: defaultDescription,
      slogan: "Client’s growth is our growth",
      telephone: identity.phone,
      email: identity.email,
      image: `${siteUrl}/og-image.png`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
        width: 1728,
        height: 576,
      },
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
      knowsAbout: [
        "Chartered Accountancy",
        "Business Registration",
        "Taxation",
        "GST",
        "Income Tax",
        "TDS",
        "Auditing",
        "Accounting",
        "Payroll",
        "Business Assessment",
        "RERA Services",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "RKA Services",
        itemListElement: serviceCatalog.map((group, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: group.name,
            provider: { "@id": organizationId },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: group.name,
              itemListElement: group.items.map((item, itemIndex) => ({
                "@type": "Offer",
                position: itemIndex + 1,
                itemOffered: { "@type": "Service", name: item },
              })),
            },
          },
        })),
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

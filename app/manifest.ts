import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WebSetu — Web Development & Digital Growth",
    short_name: "WebSetu",
    description:
      "Web development, e-commerce, Google My Business, SEO, Google Ads and digital growth services for businesses across India.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#FFF9F3",
    theme_color: "#F26A0A",
    lang: "en-IN",
    dir: "ltr",
    categories: ["business", "technology", "marketing"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}

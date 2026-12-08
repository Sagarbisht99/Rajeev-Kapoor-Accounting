import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rajeev Kapoor & Associates — Chartered Accountants",
    short_name: "RKA",
    description:
      "Chartered Accountants in Noida & Delhi providing business registration, management, compliance, audit, and business assessment services across India.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F5F8FC",
    theme_color: "#12355B",
    lang: "en-IN",
    dir: "ltr",
    categories: ["business", "finance"],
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

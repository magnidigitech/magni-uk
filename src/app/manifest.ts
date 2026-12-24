import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Magni Digitech UK",
    short_name: "Magni UK",
    description:
      "Independent creative, digital marketing and technology agency serving Edinburgh, Scotland and the United Kingdom.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#C2302A",
    lang: "en-GB",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/brand/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

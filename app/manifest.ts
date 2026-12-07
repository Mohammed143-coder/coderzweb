import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CODERZWEB | Web Development & Digital Marketing Agency",
    short_name: "CODERZWEB",
    description:
      "Custom Next.js web architecture, e-commerce, SEO, and performance marketing agency in Krishnagiri & Hosur.",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#4A6CF7",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

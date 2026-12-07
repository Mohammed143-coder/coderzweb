import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: "https://coderzweb.in/",
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://coderzweb.in/contact/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}

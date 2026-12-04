import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return [];
  return ["", "/about", "/skills", "/experience", "/projects", "/certifications", "/education", "/contact"].map((path) => ({ url: `${base}${path}` }));
}

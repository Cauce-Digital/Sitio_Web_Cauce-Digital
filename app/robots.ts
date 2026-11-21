import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

// Provisorio: bloquea todo el rastreo salvo NEXT_PUBLIC_SITE_INDEXABLE="true"
// (ver siteConfig.sitioIndexable). La misma bandera controla metadata.robots
// en app/layout.tsx.
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.sitioIndexable) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://caucedigital.cl/sitemap.xml",
  };
}

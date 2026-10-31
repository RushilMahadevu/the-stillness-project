import type { MetadataRoute } from "next"

import { Settings } from "@/lib/meta"
import { PageRoutes } from "@/lib/pageroutes"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/report",
    "/progress",
    "/contact",
    ...PageRoutes.map((page) => `/docs${page.href}`),
  ].map((route) => ({
    url: `${Settings.metadataBase}${route}`,
    changeFrequency: "yearly",
    priority: route === "" ? 1 : 0.7,
  }))
}

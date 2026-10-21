import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site"
import { registryItems, getRegistryItemPath } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const itemEntries = registryItems
    .map(getRegistryItemPath)
    .filter((path): path is string => path !== null)
    .map(path => ({
      url: `${siteConfig.url}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...itemEntries,
  ]
}

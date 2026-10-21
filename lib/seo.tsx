import type { Metadata } from "next"
import registryData from "@/registry.json"
import { siteConfig, absoluteUrl } from "@/lib/site"

export interface RegistryItemSummary {
  name: string
  type: string
  title?: string
  description?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: { path: string; type: string; target?: string }[]
  css?: Record<string, unknown>
  cssVars?: Record<string, unknown>
}

export type RegistrySection = "blocks" | "components" | "utils"

export const registryItems = registryData.items as RegistryItemSummary[]

/**
 * Maps a registry item to the docs section it is documented under.
 * Mirrors the rules in lib/utils/nav-from-registry.ts. Returns null for items without a page.
 */
export function getRegistryItemSection(item: RegistryItemSummary): RegistrySection | null {
  if (item.type === "registry:block" && item.name !== "logo") return "blocks"
  if (item.type === "registry:component" && item.files) return "components"
  if (item.type === "registry:style" && !item.files) return "utils"
  return null
}

export function getRegistryItemPath(item: RegistryItemSummary) {
  const section = getRegistryItemSection(item)
  return section ? `/${section}/${item.name}` : null
}

export function getRegistryItem(name: string) {
  return registryItems.find(item => item.name === name) ?? null
}

export function getInstallCommand(name: string) {
  return `npx shadcn@latest add ${siteConfig.registryNamespace}/${name}`
}

export function getRegistryItemJsonUrl(name: string) {
  return absoluteUrl(`/r/${name}.json`)
}

export function getSourceUrl(path: string) {
  return `${siteConfig.repository}/blob/master/${path}`
}

export function ogImageUrl(title: string, description: string) {
  return `/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`
}

export function ogImage(title: string, description: string) {
  return {
    url: ogImageUrl(title, description),
    width: 1200,
    height: 628,
    alt: `${title} – ${siteConfig.name}`,
  }
}

/** Builds complete page metadata (title, description, canonical, Open Graph, Twitter) for a registry item. */
export function getRegistryItemMetadata(name: string): Metadata {
  const item = getRegistryItem(name)
  if (!item) return {}

  const title = item.title ?? item.name
  const description = item.description ?? siteConfig.description
  const path = getRegistryItemPath(item) ?? "/"
  const fullTitle = `${title} | ${siteConfig.name}`

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [ogImage(title, description)],
    },
    twitter: {
      card: "summary_large_image",
      creator: siteConfig.author.twitter,
      title: fullTitle,
      description,
      images: [ogImageUrl(title, description)],
    },
  }
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export function SiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${siteConfig.url}/#website`,
            url: siteConfig.url,
            name: siteConfig.name,
            description: siteConfig.description,
            inLanguage: "en",
            author: { "@id": `${siteConfig.url}/#author` },
          },
          {
            "@type": "Person",
            "@id": `${siteConfig.url}/#author`,
            name: siteConfig.author.name,
            url: siteConfig.author.url,
            sameAs: [siteConfig.author.url, "https://github.com/antoniobrandao"],
          },
          {
            "@type": "SoftwareSourceCode",
            "@id": `${siteConfig.url}/#registry`,
            name: `${siteConfig.name} registry`,
            description: siteConfig.description,
            url: siteConfig.url,
            codeRepository: siteConfig.repository,
            programmingLanguage: "TypeScript",
            runtimePlatform: "React",
            author: { "@id": `${siteConfig.url}/#author` },
          },
        ],
      }}
    />
  )
}

export function RegistryItemJsonLd({ name }: { name: string }) {
  const item = getRegistryItem(name)
  if (!item) return null
  const path = getRegistryItemPath(item) ?? "/"
  const title = item.title ?? item.name
  const sourceFile = item.files?.[0]?.path

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: title,
        description: item.description,
        url: absoluteUrl(path),
        codeRepository: sourceFile ? getSourceUrl(sourceFile) : siteConfig.repository,
        programmingLanguage: "TypeScript",
        runtimePlatform: "React",
        isPartOf: { "@id": `${siteConfig.url}/#registry` },
        author: { "@id": `${siteConfig.url}/#author` },
        installUrl: getRegistryItemJsonUrl(item.name),
      }}
    />
  )
}

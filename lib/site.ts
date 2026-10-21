export const siteConfig = {
  name: "ABUI",
  /** Canonical origin. abui.io redirects here, so this is what search engines should index. */
  url: "https://www.abui.io",
  title: "ABUI | Components, blocks, and utilities for shadcn/ui",
  description:
    "A shadcn/ui-compatible registry of reusable React components, blocks, and Tailwind CSS utilities by Antonio Brandao. Install any item with npx shadcn add @abui/<name>.",
  author: {
    name: "Antonio Brandao",
    url: "https://x.com/antonio_brandao",
    twitter: "@antonio_brandao",
  },
  repository: "https://github.com/antoniobrandao/abui",
  registryNamespace: "@abui",
  keywords: [
    "shadcn",
    "shadcn/ui",
    "shadcn registry",
    "React components",
    "Next.js",
    "Tailwind CSS",
    "UI components",
    "UI blocks",
    "component library",
    "design system",
    "Radix UI",
  ],
} as const

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString()
}

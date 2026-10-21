import { getRegistryItemMetadata, RegistryItemJsonLd } from "@/lib/seo"

export const metadata = getRegistryItemMetadata("color-swatch-selector")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RegistryItemJsonLd name="color-swatch-selector" />
      {children}
    </>
  )
}

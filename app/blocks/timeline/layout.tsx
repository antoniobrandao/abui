import { getRegistryItemMetadata, RegistryItemJsonLd } from "@/lib/seo"

export const metadata = getRegistryItemMetadata("timeline")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RegistryItemJsonLd name="timeline" />
      {children}
    </>
  )
}

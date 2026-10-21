import { getRegistryItemMetadata, RegistryItemJsonLd } from "@/lib/seo"

export const metadata = getRegistryItemMetadata("accordion-multiselect")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RegistryItemJsonLd name="accordion-multiselect" />
      {children}
    </>
  )
}

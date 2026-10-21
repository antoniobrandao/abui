import { getRegistryItemMetadata, RegistryItemJsonLd } from "@/lib/seo"

export const metadata = getRegistryItemMetadata("animated-chart")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RegistryItemJsonLd name="animated-chart" />
      {children}
    </>
  )
}

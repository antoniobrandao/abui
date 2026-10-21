import { getRegistryItemMetadata, RegistryItemJsonLd } from "@/lib/seo"

export const metadata = getRegistryItemMetadata("scroll-progress")

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RegistryItemJsonLd name="scroll-progress" />
      {children}
    </>
  )
}

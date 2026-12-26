import { usePathname } from "next/navigation"
import { getSidebarContent } from "@/lib/utils/sidebar"

export function AppSidebar() {
  const pathname = usePathname()
  const sidebarContent = getSidebarContent(pathname)

  return (
    <aside aria-label="Sidebar" className="w-[240px] shrink-0 relative hidden lg:block">
      {sidebarContent}
    </aside>
  )
}

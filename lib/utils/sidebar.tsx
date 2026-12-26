import { getNavItemsFromRegistry } from "@/lib/utils/nav-from-registry"
import { Logo } from "@/registry/abui/branding/logo"
import { NavBase } from "@/components/nav-base-b"
import { Bird, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function getSidebarContent(pathname: string) {
  const navItems = getNavItemsFromRegistry()
  return (
    <div className="p-4 flex flex-col gap-6 border-r sticky top-0 h-dvh overflow-y-auto items-start justify-start">
      <Link
        href="/"
        aria-label="abui home"
        className="flex items-center text-left text-sm leading-tight mb-4 rounded-sm"
      >
        <Logo />
      </Link>
      <nav aria-label="Registry" className="flex flex-col gap-6">
        <NavBase items={navItems.main} pathname={pathname} />
        <NavBase items={navItems.blocks} label="Blocks" pathname={pathname} />
        <NavBase items={navItems.components} label="Components" pathname={pathname} />
        <NavBase items={navItems.utils} label="Utils" pathname={pathname} />
      </nav>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" asChild>
          <Link
            href="https://github.com/antoniobrandao/abui"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="abui on GitHub"
          >
            <Github />
          </Link>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <Link
            href="https://x.com/antonio_brandao"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Antonio Brandao on X"
          >
            <Bird />
          </Link>
        </Button>
      </div>
    </div>
  )
}

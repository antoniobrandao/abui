"use client"

import { useState } from "react"
import Link from "next/link"
import { ModeToggle } from "@/components/mode-toggle"
import { AppSidebar } from "@/components/app-sidebar"
import SidebarToggle from "@/app/sidebar-toggle"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { usePathname } from "next/navigation"
import { getSidebarContent } from "@/lib/utils/sidebar"
import { Logo } from "@/registry/abui/branding/logo"

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const sidebarContent = getSidebarContent(pathname)
  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" onClick={() => setOpen(false)}>
          <SheetHeader className="sr-only">
            <SheetTitle className="sr-only">ABUI</SheetTitle>
            <SheetDescription className="sr-only">Documentation</SheetDescription>
          </SheetHeader>
          {sidebarContent}
        </SheetContent>
      </Sheet>
      <div className="flex w-full">
        <AppSidebar />
        <div className="w-full min-w-0 lg:w-[calc(100%-240px)]">
          <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-2 border-b bg-background px-4 lg:fixed lg:top-4 lg:right-4 lg:h-auto lg:border-0 lg:bg-transparent lg:p-0">
            <Link href="/" aria-label="abui home" className="rounded-sm lg:hidden">
              <Logo />
            </Link>
            <div className="flex items-center gap-2">
              <ModeToggle />
              <SidebarToggle open={open} setOpen={setOpen} />
            </div>
          </header>
          <main>{children}</main>
        </div>
      </div>
    </>
  )
}

export default ClientLayout

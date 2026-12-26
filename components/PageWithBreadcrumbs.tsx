import { cn } from "@/lib/utils"
interface PageWithBreadcrumbsProps {
  children: React.ReactNode
  className?: string
}

/** Page wrapper inside the shell's <main>; the document scrolls, like every other route. */
const PageWithBreadcrumbs = ({ children, className }: PageWithBreadcrumbsProps) => {
  return <div className={cn("w-full bg-background", className)}>{children}</div>
}

export default PageWithBreadcrumbs

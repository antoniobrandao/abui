import { Button } from "@/components/ui/button"
import { SidebarIcon } from "lucide-react"

const SidebarToggle = ({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) => {
  return (
    <Button
      variant="secondary"
      size="icon"
      className="size-9 lg:hidden"
      onClick={() => setOpen(!open)}
      aria-label="Open navigation"
      aria-expanded={open}
    >
      <SidebarIcon aria-hidden="true" />
    </Button>
  )
}

export default SidebarToggle

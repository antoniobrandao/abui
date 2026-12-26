import { RegistryItem } from "shadcn/schema"
import { AddCommand } from "../add-command"
import { OpenInV0 } from "../open-in-v0"
import { Github } from "lucide-react"
import Link from "next/link"
import { Button } from "../ui/button"

interface RegistryItemHeaderProps {
  registryItem: RegistryItem
  source?: string
}

export function RegistryItemHeader({ registryItem, source }: RegistryItemHeaderProps) {
  return (
    <div className="flex flex-col gap-4 items-start w-full p-6 border-b">
      <div className="flex flex-col items-start gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">{registryItem.title}</h1>
        <p className="text-sm text-muted-foreground max-w-[52ch] hidden lg:block">{registryItem.description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <OpenInV0 name={registryItem.name} className="w-fit" />
        <AddCommand registryItem={registryItem} />
        {source && (
          <Button variant="outline" size="sm" asChild>
            <Link href={source} target="_blank" rel="noopener noreferrer">
              <Github className="w-3 h-3" aria-hidden="true" />
              Source
            </Link>
          </Button>
        )}
      </div>
    </div>
  )
}

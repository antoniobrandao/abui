"use client"

import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import { Button } from "@/components/ui/button"
import { CheckIcon } from "lucide-react"
import { registryItemSchema } from "shadcn/schema"
import { getRegistryItemUrl } from "@/lib/utils"
import { toast } from "sonner"
import { z } from "zod"

export function AddCommand({ registryItem }: { registryItem: z.infer<typeof registryItemSchema> }) {
  const { isCopied, copyToClipboard } = useCopyToClipboard()

  return (
    <Button
      variant="outline"
      size="sm"
      className="rounded-sm !pl-2 max-w-full min-w-0"
      aria-label={`Copy install command for ${getRegistryItemUrl(registryItem.name)}`}
      onClick={() => {
        copyToClipboard(`npx shadcn@latest add ${getRegistryItemUrl(registryItem.name)}`)
        toast.success(`npx command copied to clipboard`)
      }}
    >
      {isCopied ? (
        <CheckIcon aria-hidden="true" />
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" aria-hidden="true">
          <rect width="256" height="256" fill="none"></rect>
          <line
            x1="208"
            y1="128"
            x2="128"
            y2="208"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="32"
          ></line>
          <line
            x1="192"
            y1="40"
            x2="40"
            y2="192"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="32"
          ></line>
        </svg>
      )}
      <span className="truncate">{getRegistryItemUrl(registryItem.name)}</span>
      {/* {`@abui/${registryItem.name}`} */}
    </Button>
  )
}

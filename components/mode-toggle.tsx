"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ModeToggle({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="secondary"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={cn("size-9 lg:size-8", className)}
      aria-label="Toggle colour theme"
      {...props}
    >
      <Sun
        aria-hidden="true"
        className="rotate-0 scale-100 transition-all motion-reduce:transition-none dark:-rotate-90 dark:scale-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute rotate-90 scale-0 transition-all motion-reduce:transition-none dark:rotate-0 dark:scale-100"
      />
    </Button>
  )
}

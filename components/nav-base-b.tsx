"use client"

import Link from "next/link"
import { ItemsSet } from "./nav-types"
import { cn } from "@/lib/utils"

export function NavBase({ items, label = "", pathname }: { items: ItemsSet[]; label?: string; pathname: string }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <h2 className="text-xs uppercase font-normal mb-2 text-muted-foreground">{label}</h2>}
      <ul className="flex flex-col gap-1">
        {items.map(item => {
          const active = pathname === item.url
          return (
            <li key={item.name}>
              <Link
                href={item.url}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-sm text-sm",
                  active ? "text-primary" : "text-foreground hover:text-primary",
                )}
              >
                {item.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

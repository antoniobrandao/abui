import { cn } from "@/lib/utils"

/** abui: the geometric letters A B U I. AB follows the text colour; UI is pink-500 (#EC4899). */
export function Logo({ className }: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="20.3 172.77 471.4 166.46"
      fill="none"
      role="img"
      aria-label="abui"
      className={cn("text-foreground h-6 w-auto", className)}
    >
      <path
        fill="currentColor"
        d="M156.52 172.77L174.42 201.05L303.17 201.05L223.1 339.23L125.13 172.77ZM100.37 172.77L198.34 339.23L166.95 339.23L149.05 310.95L20.3 310.95ZM100.37 223.66L65.1 282.41L135.23 282.41ZM258.37 229.59L188.24 229.59L223.1 288.34Z"
      />
      <path
        fill="#EC4899"
        d="M327.93 201.05L359.31 201.05L312.17 282.41L357.03 282.41L404.17 201.05L435.55 201.05L371.87 310.95L264.25 310.95ZM460.32 201.05L491.7 201.05L428.01 310.95L396.63 310.95Z"
      />
    </svg>
  )
}

import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-none border border-white/15 bg-surface-input px-4 py-2 text-sm text-neutral-100 transition-colors outline-none placeholder:text-neutral-500 focus-visible:border-brand focus-visible:outline-1 focus-visible:outline-brand disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive sm:text-base",
        className
      )}
      {...props}
    />
  )
}

export { Input }

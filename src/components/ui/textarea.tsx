import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-32 w-full rounded-none border border-white/15 bg-surface-input px-4 py-3 text-sm text-neutral-100 transition-colors outline-none placeholder:text-neutral-500 focus-visible:border-brand focus-visible:outline-1 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive sm:text-base",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }

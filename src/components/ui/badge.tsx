import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-indigo-500/50 bg-indigo-500/10 px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-indigo-300',
        className,
      )}
      {...props}
    />
  )
}

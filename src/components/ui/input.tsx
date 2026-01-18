import type { InputHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'flex h-9 w-full rounded-md border border-slate-700 bg-slate-900/60 px-3 text-sm text-slate-50 shadow-sm outline-none ring-0 placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500',
        className,
      )}
      {...props}
    />
  )
}

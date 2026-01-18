import type { ButtonHTMLAttributes, DetailedHTMLProps } from 'react'
import { cn } from '../../lib/cn'

export type ButtonProps = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & {
  variant?: 'default' | 'outline' | 'ghost'
}

export function Button({ className, variant = 'default', ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-50'

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    default:
      'bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-sm hover:shadow-md hover:brightness-110 active:brightness-95',
    outline:
      'border border-slate-700/80 bg-slate-900/40 text-slate-50 backdrop-blur-sm hover:bg-slate-800/70',
    ghost:
      'bg-transparent text-slate-50 hover:bg-slate-800/60 hover:text-white',
  }

  return (
    <button className={cn(base, variants[variant], className)} {...props} />
  )
}

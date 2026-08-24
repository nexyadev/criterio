import type { ReactNode } from 'react'

type BadgeVariant = 'neutral' | 'success' | 'warning'

type BadgeProps = {
  children: ReactNode
  variant?: BadgeVariant
}

const variants: Record<BadgeVariant, string> = {
  neutral: 'border-slate-200 bg-slate-100 text-slate-700',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
}

// Badge sempre combina cor e texto; assim o estado não depende apenas da cor.
export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[0.6875rem] font-semibold leading-4 ${variants[variant]}`}>
      {children}
    </span>
  )
}

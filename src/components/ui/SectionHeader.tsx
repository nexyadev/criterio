import type { ReactNode } from 'react'

type SectionHeaderProps = { title: string; description?: string; action?: ReactNode }

export function SectionHeader({ title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-3 border-b border-slate-200/90 bg-slate-50/40 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
      <div><h2 className="font-bold text-ink-950">{title}</h2>{description && <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>}</div>
      {action && <div className="w-full sm:w-auto">{action}</div>}
    </div>
  )
}

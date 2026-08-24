import { Card } from './Card'

type StatCardProps = {
  label: string
  value: string
  unit: string
  source?: string
}

// StatCard apenas apresenta valores já formatados. Nenhuma média, percentual,
// tendência ou outra operação matemática é calculada neste componente.
export function StatCard({ label, value, unit, source }: StatCardProps) {
  return (
    <Card as="article" className="min-w-0 p-4">
      <p className="truncate text-xs font-semibold tracking-wide text-slate-600" title={label}>{label}</p>
      <p className="mt-1.5 text-2xl font-bold tabular-nums tracking-tight text-ink-950">{value}</p>
      <p className="mt-1 text-xs text-slate-600">{unit}</p>
      {source && <p className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-500">{source}</p>}
    </Card>
  )
}

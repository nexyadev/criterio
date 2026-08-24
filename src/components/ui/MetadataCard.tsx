import { Card } from './Card'
import { SectionHeader } from './SectionHeader'

type MetadataCardProps = { title: string; items: Array<{ label: string; value: string }> }

// Cada par do array vira um grupo dt/dd. Essa semântica comunica corretamente
// a relação entre o nome do metadado e seu valor.
export function MetadataCard({ title, items }: MetadataCardProps) {
  return <Card className="overflow-hidden"><SectionHeader title={title} /><dl className="divide-y divide-slate-100 px-4 sm:px-5">{items.map((item) => <div key={item.label} className="grid gap-1 py-2.5 text-xs sm:grid-cols-[minmax(8rem,0.8fr)_1fr]"><dt className="text-slate-500">{item.label}</dt><dd className="break-words font-medium text-slate-800">{item.value}</dd></div>)}</dl></Card>
}

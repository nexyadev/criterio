import type { OverviewRankingItem } from '../../types/overview'
import { Card } from '../ui/Card'
import { SectionHeader } from '../ui/SectionHeader'

/**
 * Prévia compacta do ranking mostrada na Visão geral.
 *
 * A lista já chega ordenada, com posição, score textual, cor e largura visual.
 * O frontend NÃO calcula score, posição ou proporção; futuramente o backend C++
 * fornecerá o resultado completo.
 */
const barColors = { high: 'bg-red-600', medium: 'bg-amber-500', regular: 'bg-brand-600' }

// O componente respeita a ordem, o valor e a largura definidos no mock.
// Ele não classifica itens nem calcula a proporção das barras.
export function RankingPreview({ items, ordering }: { items: OverviewRankingItem[]; ordering: string }) {
  // O .map() preserva a ordem recebida e cria uma linha visual para cada item.
  return <Card className="overflow-hidden"><SectionHeader title="Ranking: índice demonstrativo" description={`Critério de ordenação: ${ordering}`} /><ol className="space-y-3 p-4 sm:p-5">{items.map((item) => <li key={item.territoryId} className="grid grid-cols-[1.5rem_minmax(5rem,0.8fr)_minmax(4rem,1fr)_3rem] items-center gap-2 text-xs"><strong className="text-sm text-ink-950">{item.position}</strong><span className="min-w-0 truncate font-medium" title={item.territoryName}>{item.territoryName}</span><span className="h-1.5 overflow-hidden rounded-full bg-slate-100"><span className={`block h-full rounded-full ${barColors[item.tone]}`} style={{ width: item.barWidth }} /></span><span className="text-right font-mono tabular-nums">{item.formattedScore}</span></li>)}</ol></Card>
}

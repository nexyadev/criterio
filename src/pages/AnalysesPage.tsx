import { MockNotice } from '../components/feedback/MockNotice'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { VisualAction } from '../components/ui/VisualAction'
import { analysesMock } from '../mocks/systemMock'

/**
 * Lista visual de análises cadastradas.
 * Cada item do mock vira um card; status e metadados já chegam prontos, e as
 * ações permanecem desabilitadas enquanto não existe integração oficial.
 */
// Escolhe apenas a aparência do badge. Não altera o estado da análise.
function analysisBadge(status: string) { return status === 'Pública' ? 'success' as const : status === 'Rascunho' ? 'warning' as const : 'neutral' as const }

export function AnalysesPage() {
  return <div className="space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Análises" description="Acompanhe configurações de critérios e seus estados de publicação." /><div className="flex gap-2"><MockNotice /><VisualAction variant="primary" disabled>Nova análise</VisualAction></div></div>
    <Card className="overflow-hidden"><SectionHeader title="Minhas análises" description="Cards demonstrativos; nenhuma ação está integrada." /><div className="grid gap-4 p-5 lg:grid-cols-3">{analysesMock.map((analysis) => <article key={analysis.id} className="rounded-panel border border-slate-200 p-5"><div className="flex items-start justify-between gap-3"><h2 className="font-bold leading-6 text-ink-950">{analysis.name}</h2><Badge variant={analysisBadge(analysis.status)}>{analysis.status}</Badge></div><dl className="mt-4 space-y-2 text-sm"><div><dt className="text-xs text-slate-500">Conjunto utilizado</dt><dd className="font-medium text-slate-800">{analysis.dataset}</dd></div><div className="grid grid-cols-2 gap-3"><div><dt className="text-xs text-slate-500">Data</dt><dd>{analysis.date}</dd></div><div><dt className="text-xs text-slate-500">Visibilidade</dt><dd>{analysis.visibility}</dd></div></div><div><dt className="text-xs text-slate-500">Responsável</dt><dd>{analysis.owner}</dd></div></dl><div className="mt-5 flex flex-wrap gap-2"><VisualAction disabled>Abrir</VisualAction><VisualAction disabled>Editar</VisualAction><VisualAction disabled>Duplicar</VisualAction><VisualAction disabled>Publicar</VisualAction></div></article>)}</div></Card>
  </div>
}

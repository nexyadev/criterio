import { RadarChart } from '../components/charts/RadarChart'
import { DecisionTreePreview } from '../components/charts/DecisionTreePreview'
import { RankingPreview } from '../components/charts/RankingPreview'
import { Alert } from '../components/feedback/Alert'
import { EcologicalFallacyAlert } from '../components/feedback/EcologicalFallacyAlert'
import { EmptyState } from '../components/feedback/EmptyState'
import { Loading } from '../components/feedback/Loading'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { MetadataCard } from '../components/ui/MetadataCard'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Select } from '../components/ui/Select'
import { StatCard } from '../components/ui/StatCard'
import { overviewMock } from '../mocks/overviewMock'
import type { OverviewPageData, OverviewPageState } from '../types/overview'

/**
 * Visão geral do sistema.
 *
 * Esta página organiza filtros, avisos, cards, gráfico, tabela, ranking e
 * metadados. Todo conteúdo demonstrativo vem de overviewMock; os componentes
 * recebem dados por props e não executam cálculos de negócio.
 */

// Este tipo reúne os quatro estados que uma futura integração poderá exibir.
// data só é obrigatório no estado de sucesso.
type OverviewContentProps = { state: OverviewPageState; data?: OverviewPageData; errorMessage?: string }

// A renderização condicional mantém feedback de carregamento, erro e ausência
// de dados no mesmo ponto. A futura API poderá trocar o estado sem reestruturar
// os componentes que formam a página bem-sucedida.
function OverviewContent({ state, data, errorMessage }: OverviewContentProps) {
  if (state === 'loading') return <Card className="p-5"><Loading /><p className="mt-3 text-sm text-slate-600">Carregando contexto e resultados da análise.</p></Card>
  if (state === 'error') return <Alert variant="error" title="Não foi possível carregar a visão geral">{errorMessage ?? 'Verifique a conexão e tente novamente.'}</Alert>
  if (state === 'empty' || !data) return <EmptyState title="Nenhuma análise selecionada" description="Selecione ou crie uma análise para visualizar critérios e resultados." />
  return <OverviewSuccess data={data} />
}

function OverviewSuccess({ data }: { data: OverviewPageData }) {
  return <div className="space-y-4">
    {/* Cada bloco abaixo recebe sua parte do objeto central de mock. Os .map()
        transformam cada registro de dados em cards ou linhas de tabela, sem
        espalhar conteúdo demonstrativo pelos componentes visuais. */}
    {/* Os cards começam em uma coluna, passam para duas e chegam a cinco
        somente quando existe largura suficiente. */}
    <section aria-labelledby="indicadores-principais"><div className="mb-2 flex flex-wrap items-end justify-between gap-2"><h2 id="indicadores-principais" className="text-sm font-bold text-ink-950">Indicadores principais</h2><span className="text-[0.6875rem] text-slate-500">Valores prontos do mock visual</span></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">{data.statCards.map((indicator) => <StatCard key={indicator.id} label={indicator.label} value={indicator.value} unit={indicator.unit} source={indicator.source} />)}</div></section>

    {/* Linha analítica principal: duas colunas no notebook/tablet amplo e três
        no desktop. O ranking ocupa uma linha inteira antes de xl. */}
    <section aria-label="Conteúdo analítico principal" className="grid items-stretch gap-4 lg:grid-cols-2 xl:grid-cols-[0.95fr_1.05fr_1fr]">
      <Card className="overflow-hidden"><SectionHeader title={data.radar.title} description={data.radar.description} /><div className="p-3 sm:p-4"><RadarChart axes={data.radar.axes} series={data.radar.series} /></div></Card>

      {/* A largura mínima preserva a leitura das três colunas; se faltar espaço,
          somente o card da tabela recebe rolagem horizontal. */}
      <Card className="overflow-hidden"><SectionHeader title={data.selectedIndicators.title} description={data.selectedIndicators.description} /><div className="overflow-x-auto"><table className="w-full min-w-[31rem] text-left text-xs"><caption className="sr-only">Indicadores selecionados e comparação territorial</caption><thead className="bg-slate-50 text-[0.6875rem] uppercase tracking-wide text-slate-500"><tr><th scope="col" className="px-4 py-2.5">Indicador</th><th scope="col" className="px-4 py-2.5 text-right">Valor</th><th scope="col" className="px-4 py-2.5 text-right">Comparação</th></tr></thead><tbody className="divide-y divide-slate-100">{data.selectedIndicators.items.map((item) => <tr key={item.id}><th scope="row" className="px-4 py-2.5 font-medium text-slate-800">{item.indicator}</th><td className="px-4 py-2.5 text-right tabular-nums">{item.formattedValue}</td><td className={`px-4 py-2.5 text-right font-semibold tabular-nums ${item.direction === 'up' ? 'text-emerald-700' : 'text-red-700'}`}><span aria-hidden="true">{item.direction === 'up' ? '↑' : '↓'} </span>{item.formattedComparison}</td></tr>)}</tbody></table></div></Card>

      <div className="lg:col-span-2 xl:col-span-1"><RankingPreview items={data.ranking.items} ordering={data.ranking.ordering} /></div>
    </section>

    <section aria-label="Metadados e explicação" className="grid items-stretch gap-4 lg:grid-cols-2 xl:grid-cols-3">
      <MetadataCard title="Informações da análise" items={data.analysisInfo} />
      <MetadataCard title="Dados de referência" items={data.referenceData} />
      <div className="lg:col-span-2 xl:col-span-1"><DecisionTreePreview tree={data.decisionTree} /></div>
    </section>

  </div>
}

export function HomePage() {
  // TEMPORÁRIO: este estado fixa a demonstração em sucesso. Futuramente será
  // alimentado pelo ciclo real da chamada centralizada à API.
  const pageState: OverviewPageState = 'success'

  return <div className="space-y-4">
    <div className="flex flex-wrap items-start justify-between gap-3"><PageHeader eyebrow="Apoio à decisão territorial" title="Visão geral" description="Contexto, critérios e resultados demonstrativos apresentados de forma auditável." /><Badge variant="warning">Dados demonstrativos</Badge></div>

    {/* Os quatro campos empilham no celular, formam duas colunas no tablet e
        uma linha completa no desktop. */}
    {/* Cada filtro do mock vira um Select. Eles permanecem desabilitados para
        não sugerir integração ou alteração de contexto que ainda não existe. */}
    <Card className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-[0.9fr_1fr_1.5fr_0.8fr]">{overviewMock.filters.map((filter) => <Select key={filter.id} id={filter.id} label={filter.label} disabled options={[{ value: 'demo', label: filter.value }]} />)}</Card>

    <EcologicalFallacyAlert />
    <OverviewContent state={pageState} data={overviewMock} />
  </div>
}

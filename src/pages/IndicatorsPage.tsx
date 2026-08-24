import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Select } from '../components/ui/Select'
import { VisualAction } from '../components/ui/VisualAction'
import { indicatorsMock } from '../mocks/systemMock'

/**
 * Catálogo visual de indicadores disponíveis.
 *
 * A página mostra metadados já definidos no mock e adapta tabela para cards no
 * celular. Ela não calcula valores, sentido, tipo ou estado de indicadores.
 */
export function IndicatorsPage() {
  return <div className="space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Indicadores" description="Visualize as variáveis que poderão participar das análises, sem executar cálculos no frontend." /><div className="flex flex-wrap gap-2"><MockNotice /><VisualAction variant="primary" disabled>Novo indicador</VisualAction></div></div>
    {/* Uma coluna no celular, duas no tablet e três no desktop. */}
    <Card className="grid gap-4 p-4 md:grid-cols-2 xl:grid-cols-[1fr_14rem_14rem]"><Input id="buscar-indicador" label="Buscar" placeholder="Nome ou variável" disabled /><Select id="tipo-indicador" label="Tipo" disabled options={[{ value: 'all', label: 'Todos os tipos' }]} /><Select id="status-indicador" label="Status" disabled options={[{ value: 'all', label: 'Todos os status' }]} /></Card>
    <Card className="overflow-hidden"><SectionHeader title="Indicadores disponíveis" description="Valores e sentidos são apenas demonstrações visuais." />
      {/* Em md ou maior usamos tabela para comparar campos; abaixo desse ponto
          cada item vira card e evita overflow horizontal da página inteira. */}
      <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[55rem] text-left text-sm"><caption className="sr-only">Indicadores demonstrativos</caption><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600"><tr>{['Nome', 'Variável', 'Unidade', 'Tipo', 'Sentido', 'Status', 'Ações'].map((label) => <th key={label} className="px-5 py-3" scope="col">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-200">{indicatorsMock.map((item) => <tr key={item.id}><th scope="row" className="px-5 py-4 font-semibold text-slate-900">{item.name}</th><td className="px-5 py-4 font-mono text-xs">{item.variable}</td><td className="px-5 py-4">{item.unit}</td><td className="px-5 py-4">{item.type}</td><td className="px-5 py-4">{item.direction}</td><td className="px-5 py-4">{item.status}</td><td className="px-5 py-3"><div className="flex gap-2"><VisualAction disabled>Abrir</VisualAction><VisualAction disabled>Editar</VisualAction></div></td></tr>)}</tbody></table></div>
      <div className="divide-y divide-slate-200 md:hidden">{indicatorsMock.map((item) => <article key={item.id} className="p-4"><div className="flex items-start justify-between gap-3"><h3 className="min-w-0 break-words font-semibold">{item.name}</h3><span className="shrink-0 text-xs font-semibold">{item.status}</span></div><dl className="mt-3 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-xs text-slate-500">Variável</dt><dd className="break-all font-mono text-xs">{item.variable}</dd></div><div><dt className="text-xs text-slate-500">Unidade</dt><dd>{item.unit}</dd></div><div><dt className="text-xs text-slate-500">Tipo</dt><dd>{item.type}</dd></div><div><dt className="text-xs text-slate-500">Sentido</dt><dd>{item.direction}</dd></div></dl><div className="mt-4 grid grid-cols-2 gap-2"><VisualAction disabled>Abrir</VisualAction><VisualAction disabled>Editar</VisualAction></div></article>)}</div>
    </Card>
  </div>
}

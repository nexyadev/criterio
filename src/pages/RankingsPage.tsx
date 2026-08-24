import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Select } from '../components/ui/Select'
import { rankingMock, weightsMock } from '../mocks/systemMock'

/**
 * Página de consulta do ranking demonstrativo.
 *
 * rankingMock já chega ordenado e contém posições e scores prontos. O React
 * preserva essa ordem e alterna somente a apresentação entre tabela e lista;
 * nenhum score ou ranking é calculado no navegador.
 */
export function RankingsPage() {
  return <div className="space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Rankings" description="Consulte posições e scores recebidos prontos do backend. O React não calcula nem reordena resultados." /><MockNotice /></div>
    <Card className="grid gap-4 p-4 md:grid-cols-2 xl:grid-cols-4"><Select id="ranking-analise" label="Análise" disabled options={[{ value: 'demo', label: 'Análise territorial demonstrativa' }]} /><Select id="ranking-territorio" label="Território" disabled options={[{ value: 'demo', label: 'Território demonstrativo' }]} /><div><p className="text-xs font-semibold text-slate-500">Critério</p><p className="mt-2 text-sm font-bold">Soma ponderada demonstrativa</p></div><div><p className="text-xs font-semibold text-slate-500">Ordenação</p><p className="mt-2 text-sm font-bold">Decrescente</p></div></Card>
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <Card className="min-w-0 overflow-hidden"><SectionHeader title="Ranking recebido" description="Posições e scores são valores prontos do mock." />
        {/* A tabela favorece comparação entre colunas em telas médias e grandes. */}
        <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[48rem] text-left text-sm"><caption className="sr-only">Ranking territorial demonstrativo</caption><thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr>{['Posição', 'Unidade', 'Score', 'Indicadores', 'Status'].map((label) => <th key={label} className="px-5 py-3" scope="col">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-200">{rankingMock.map((item) => <tr key={item.position}><th scope="row" className="px-5 py-4 text-lg font-bold text-brand-800">{item.position}</th><td className="px-5 py-4 font-semibold">{item.unit}</td><td className="px-5 py-4 font-mono">{item.score}</td><td className="px-5 py-4">{item.indicators}</td><td className="px-5 py-4">{item.status}</td></tr>)}</tbody></table></div>
        {/* No celular priorizamos posição, unidade e score. */}
        <ol className="divide-y divide-slate-200 md:hidden">{rankingMock.map((item) => <li key={item.position} className="grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-3 p-4"><strong className="text-xl text-brand-800">{item.position}</strong><div className="min-w-0"><p className="break-words font-semibold">{item.unit}</p><p className="mt-1 text-xs text-slate-500">{item.indicators} · {item.status}</p></div><span className="font-mono text-sm font-bold" aria-label={`Score ${item.score}`}>{item.score}</span></li>)}</ol>
      </Card>
      <Card className="p-4 sm:p-5"><h2 className="font-bold">Critério visível</h2><dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3 xl:grid-cols-1"><div><dt className="text-xs text-slate-500">Normalização</dt><dd className="font-semibold">Min–Max demonstrativo</dd></div><div><dt className="text-xs text-slate-500">Responsável</dt><dd className="font-semibold">Equipe responsável</dd></div><div><dt className="text-xs text-slate-500">Data</dt><dd className="font-semibold">24/05/2026</dd></div></dl><h3 className="mt-6 border-t border-slate-200 pt-4 text-xs font-bold uppercase text-slate-500">Pesos</h3><ul className="mt-3 space-y-2 text-sm">{weightsMock.map((item) => <li key={item.indicator} className="flex justify-between gap-2"><span className="min-w-0 break-words">{item.indicator}</span><strong>{item.weight}</strong></li>)}</ul></Card>
    </div>
  </div>
}

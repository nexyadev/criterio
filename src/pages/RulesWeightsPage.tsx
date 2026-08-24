import { Alert } from '../components/feedback/Alert'
import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { VisualAction } from '../components/ui/VisualAction'
import { rulesMock, weightsMock } from '../mocks/systemMock'

/**
 * Página visual de regras e pesos.
 *
 * weightsMock e rulesMock já contêm valores e expressões prontos. Esta tela
 * apenas os apresenta em formatos responsivos; não normaliza indicadores,
 * aplica pesos ou executa lógica booleana no React.
 */
export function RulesWeightsPage() {
  return <div className="space-y-5"><div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Regras e Pesos" description="Declare escolhas do processo decisório de forma legível, responsável e auditável." /><MockNotice /></div><Alert title="Responsabilidade do backend">O frontend não normaliza valores, avalia expressões nem executa motor lógico.</Alert>
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]">
      <Card className="min-w-0 overflow-hidden"><SectionHeader title="Indicadores e pesos" action={<VisualAction variant="primary" className="w-full sm:w-auto" disabled>Adicionar indicador</VisualAction>} />
        {/* A tabela aparece a partir de md, quando existe largura para comparar
            colunas. Os dois .map() criam cabeçalhos e linhas a partir dos arrays. */}
        <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[45rem] text-left text-sm"><caption className="sr-only">Pesos demonstrativos</caption><thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr>{['Indicador', 'Peso', 'Sentido', 'Normalização'].map((label) => <th key={label} scope="col" className="px-5 py-3">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-200">{weightsMock.map((item) => <tr key={item.indicator}><th scope="row" className="px-5 py-4 font-semibold">{item.indicator}</th><td className="px-5 py-4"><strong className="rounded bg-brand-50 px-2 py-1 text-brand-900">{item.weight}</strong></td><td className="px-5 py-4">{item.direction}</td><td className="px-5 py-4">{item.normalization}</td></tr>)}</tbody></table></div>
        {/* No mobile nenhum dado essencial é ocultado: cada indicador vira card. */}
        <div className="divide-y divide-slate-200 md:hidden">{weightsMock.map((item) => <article key={item.indicator} className="p-4"><div className="flex items-start justify-between gap-3"><h3 className="min-w-0 break-words font-semibold">{item.indicator}</h3><strong className="shrink-0 rounded bg-brand-50 px-2 py-1 text-brand-900">{item.weight}</strong></div><dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="text-xs text-slate-500">Sentido</dt><dd>{item.direction}</dd></div><div><dt className="text-xs text-slate-500">Normalização</dt><dd>{item.normalization}</dd></div></dl></article>)}</div>
      </Card>
      <Card className="p-4 sm:p-5"><h2 className="font-bold">Responsabilidade</h2><dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3 xl:grid-cols-1"><div><dt className="text-xs text-slate-500">Pesos definidos por</dt><dd className="font-semibold">Equipe responsável</dd></div><div><dt className="text-xs text-slate-500">Data</dt><dd className="font-semibold">24/05/2026</dd></div><div><dt className="text-xs text-slate-500">Agregação</dt><dd className="font-semibold">Demonstrativa</dd></div></dl></Card>
    </div>
    {/* Cada regra pronta vira um card. Os botões ficam desabilitados porque suas
        operações dependerão da integração e não devem simular alterações. */}
    <Card className="overflow-hidden"><SectionHeader title="Regras" description="Expressões prontas para validar hierarquia, estados e ações." action={<VisualAction variant="primary" className="w-full sm:w-auto" disabled>Nova regra</VisualAction>} /><div className="grid gap-3 p-4 sm:p-5 lg:grid-cols-2 2xl:grid-cols-3">{rulesMock.map((rule) => <article key={rule.id} className="min-w-0 rounded-panel border border-slate-200 p-4"><div className="flex justify-between gap-3"><h3 className="font-bold">{rule.id}</h3><span className="text-xs font-semibold">{rule.status}</span></div><code className="mt-3 block max-w-full break-all rounded bg-slate-100 p-3 text-xs leading-5">{rule.expression}</code><p className="mt-3 break-words text-xs leading-5 text-slate-600">Diagnóstico: {rule.diagnosis}</p><div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"><VisualAction disabled>Editar</VisualAction><VisualAction disabled>Duplicar</VisualAction><VisualAction disabled>Reordenar</VisualAction><VisualAction variant="danger" disabled>Remover</VisualAction></div></article>)}</div></Card>
  </div>
}

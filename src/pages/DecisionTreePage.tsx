import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { Select } from '../components/ui/Select'
import { decisionTreeMock } from '../mocks/systemMock'

/**
 * Página detalhada da árvore de decisão demonstrativa.
 *
 * O React desenha a raiz, os ramos e as folhas recebidos do mock. Não constrói
 * condições nem decide o caminho: essa responsabilidade será do backend C++.
 */
export function DecisionTreePage() {
  return <div className="space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Árvore de decisão" description="Visualize uma estrutura recebida pronta e o caminho associado a uma unidade territorial." /><MockNotice /></div>
    <Card className="grid gap-4 p-4 md:grid-cols-2"><Select id="arvore-analise" label="Análise" disabled options={[{ value: 'demo', label: 'Análise territorial demonstrativa' }]} /><Select id="arvore-unidade" label="Unidade territorial" disabled options={[{ value: 'demo', label: 'Unidade demonstrativa A' }]} /></Card>
    <p id="instrucao-scroll-arvore" className="text-xs text-slate-500 md:hidden">Deslize horizontalmente para consultar todos os nós.</p>
    <Card className="overflow-hidden p-3 sm:p-5">
      {/* A árvore mantém largura legível. Em telas pequenas, somente esta região
          possui scroll horizontal e pode receber foco pelo teclado. */}
      <div tabIndex={0} role="region" aria-label="Visualização da árvore de decisão" aria-describedby="instrucao-scroll-arvore" className="overflow-x-auto rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600">
        <div className="min-w-[42rem] p-2 text-center sm:p-3">
          <div className="mx-auto w-fit rounded-md bg-brand-800 px-5 py-3 text-sm font-bold text-white">{decisionTreeMock.root}</div>
          <div aria-hidden="true" className="mx-auto h-7 w-px bg-slate-400" />
          {/* O primeiro map cria os ramos; o map interno cria suas folhas. active
              apenas escolhe estilos para um caminho já marcado nos dados. */}
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-14">{decisionTreeMock.branches.map((branch) => <div key={branch.label}><div className={`rounded-md border-2 px-4 py-3 text-sm font-bold ${branch.active ? 'border-brand-600 bg-brand-50 text-brand-950' : 'border-slate-300 bg-white text-slate-700'}`}>{branch.label}{branch.active && <span className="ml-2 text-xs">Caminho percorrido</span>}</div><div aria-hidden="true" className="mx-auto h-7 w-px bg-slate-400" /><div className="grid grid-cols-2 gap-3">{branch.leaves.map((leaf, index) => <div key={leaf} className={`rounded-md border p-3 text-xs leading-5 ${branch.active && index === 0 ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-900' : 'border-slate-300 bg-slate-50 text-slate-700'}`}>{leaf}</div>)}</div></div>)}</div>
        </div>
      </div>
    </Card>
    <p className="text-sm text-slate-600">O frontend recebe e desenha. A construção da árvore pertence ao backend C++.</p>
  </div>
}

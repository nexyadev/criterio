import { Alert } from '../components/feedback/Alert'
import { EmptyState } from '../components/feedback/EmptyState'
import { Loading } from '../components/feedback/Loading'
import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Select } from '../components/ui/Select'
import { VisualAction } from '../components/ui/VisualAction'
import { datasetsMock } from '../mocks/systemMock'

/**
 * Catálogo visual de conjuntos de dados.
 *
 * A mesma coleção do mock vira tabela no desktop e cards no mobile. Os estados
 * de loading, vazio e erro documentam a futura integração, mas não disparam API.
 */
export function DatasetsPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Conjuntos de dados" description="Organize estruturas, territórios e registros que poderão alimentar diferentes análises." /><div className="flex gap-2"><MockNotice /><VisualAction variant="primary" disabled>Novo conjunto</VisualAction></div></div>
      <Card className="grid gap-4 p-4 md:grid-cols-[1fr_14rem]">
        <Input id="buscar-conjunto" label="Buscar" placeholder="Nome do conjunto" disabled hint="Busca visual; integração pendente." />
        <Select id="status-conjunto" label="Status" disabled options={[{ value: 'all', label: 'Todos os status' }]} />
      </Card>
      <Card className="overflow-hidden">
        <SectionHeader title="Conjuntos cadastrados" description="Registros demonstrativos para validação da tabela e das ações." />
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[52rem] text-left text-sm"><caption className="sr-only">Lista de conjuntos de dados demonstrativos</caption><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600"><tr><th className="px-5 py-3" scope="col">Nome</th><th className="px-5 py-3" scope="col">Status</th><th className="px-5 py-3" scope="col">Registros</th><th className="px-5 py-3" scope="col">Criação</th><th className="px-5 py-3" scope="col">Ações</th></tr></thead>
            {/* Cada registro do mock é convertido em uma linha sem alterar dados. */}
            <tbody className="divide-y divide-slate-200">{datasetsMock.map((dataset) => <tr key={dataset.id}><th className="px-5 py-4 font-semibold text-slate-900" scope="row">{dataset.name}</th><td className="px-5 py-4 text-slate-700">{dataset.status}</td><td className="px-5 py-4 text-slate-700">{dataset.records}</td><td className="px-5 py-4 text-slate-700">{dataset.createdAt}</td><td className="px-5 py-3"><div className="flex gap-2"><VisualAction disabled>Abrir</VisualAction><VisualAction disabled>Editar</VisualAction><VisualAction disabled>Importar dados</VisualAction><VisualAction variant="danger" disabled>Excluir</VisualAction></div></td></tr>)}</tbody>
          </table>
        </div>
        {/* No celular cada linha vira um card. Mantemos a tabela a partir de md,
            onde comparar colunas volta a ser confortável. */}
        <div className="divide-y divide-slate-200 md:hidden">{datasetsMock.map((dataset) => <article key={dataset.id} className="p-4"><div className="flex items-start justify-between gap-3"><h3 className="min-w-0 break-words font-semibold text-slate-900">{dataset.name}</h3><span className="shrink-0 text-xs font-semibold text-slate-600">{dataset.status}</span></div><dl className="mt-3 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-xs text-slate-500">Registros</dt><dd className="font-medium">{dataset.records}</dd></div><div><dt className="text-xs text-slate-500">Criação</dt><dd className="font-medium">{dataset.createdAt}</dd></div></dl><div className="mt-4 grid grid-cols-2 gap-2"><VisualAction disabled>Abrir</VisualAction><VisualAction disabled>Editar</VisualAction><VisualAction disabled>Importar</VisualAction><VisualAction variant="danger" disabled>Excluir</VisualAction></div></article>)}</div>
      </Card>
      {/* Estes detalhes documentam visualmente os estados que a futura chamada
          de API poderá ativar, sem simular uma requisição real. */}
      <div className="grid gap-3 lg:grid-cols-3">
        <details><summary className="cursor-pointer text-sm font-semibold text-brand-700">Estado de carregamento</summary><Card className="mt-3 p-4"><Loading /><p className="mt-2 text-xs text-slate-500">Carregando conjuntos de dados.</p></Card></details>
        <details><summary className="cursor-pointer text-sm font-semibold text-brand-700">Estado vazio</summary><div className="mt-3"><EmptyState title="Nenhum conjunto de dados criado" description="Crie um conjunto para começar a estruturar os dados territoriais." /></div></details>
        <details><summary className="cursor-pointer text-sm font-semibold text-brand-700">Estado de erro</summary><div className="mt-3"><Alert variant="error" title="Não foi possível carregar os conjuntos">Verifique a conexão e tente novamente quando a integração existir.</Alert></div></details>
      </div>
    </div>
  )
}

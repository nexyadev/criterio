import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { VisualAction } from '../components/ui/VisualAction'
import { reportsMock } from '../mocks/systemMock'

/**
 * Catálogo visual de relatórios.
 * Os formatos e estados são demonstrativos; os botões não geram arquivos e
 * permanecem desabilitados até existir suporte real no backend.
 */
export function ReportsPage() {
  return <div className="space-y-5"><div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Relatórios" description="Prepare documentos associados às análises sem gerar arquivos nesta etapa visual." /><div className="flex flex-wrap gap-2"><MockNotice /><VisualAction variant="primary" disabled>Novo relatório</VisualAction></div></div><Card className="overflow-hidden"><SectionHeader title="Relatórios existentes" />
    <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[52rem] text-left text-sm"><caption className="sr-only">Relatórios demonstrativos</caption><thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr>{['Relatório', 'Análise', 'Data', 'Tipo', 'Status', 'Ações'].map((label) => <th key={label} scope="col" className="px-5 py-3">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-200">{reportsMock.map((report) => <tr key={report.id}><th scope="row" className="px-5 py-4 font-semibold">{report.name}</th><td className="px-5 py-4">{report.analysis}</td><td className="px-5 py-4">{report.date}</td><td className="px-5 py-4">{report.type}</td><td className="px-5 py-4">{report.status}</td><td className="px-5 py-3"><div className="flex gap-2"><VisualAction disabled>Abrir</VisualAction><VisualAction disabled>Editar</VisualAction><VisualAction disabled>PDF</VisualAction><VisualAction disabled>DOCX</VisualAction><VisualAction disabled>JSON</VisualAction></div></td></tr>)}</tbody></table></div>
    <div className="divide-y divide-slate-200 md:hidden">{reportsMock.map((report) => <article key={report.id} className="p-4"><div className="flex items-start justify-between gap-3"><h2 className="min-w-0 break-words font-semibold">{report.name}</h2><span className="shrink-0 text-xs font-semibold">{report.status}</span></div><p className="mt-2 break-words text-sm text-slate-600">{report.analysis}</p><p className="mt-2 text-xs text-slate-500">{report.type} · {report.date}</p><div className="mt-4 grid grid-cols-2 gap-2"><VisualAction disabled>Abrir</VisualAction><VisualAction disabled>Editar</VisualAction><VisualAction disabled>PDF</VisualAction><VisualAction disabled>DOCX</VisualAction><VisualAction className="col-span-2" disabled>Exportar JSON</VisualAction></div></article>)}</div>
  </Card></div>
}

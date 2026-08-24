import { Alert } from '../components/feedback/Alert'
import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/SectionHeader'
import { VisualAction } from '../components/ui/VisualAction'
import { usersMock } from '../mocks/systemMock'

/**
 * Protótipo visual da área administrativa.
 * Os usuários são demonstrativos e a mesma lista é apresentada como tabela no
 * desktop e cards no mobile. Nenhuma gestão de acesso está implementada aqui.
 */
export function AdministrationPage() {
  return <div className="space-y-5"><div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Administração" description="Estrutura visual para futura atribuição de papéis, sem autenticação ou permissões reais." /><MockNotice /></div><Alert title="Interface não autoritativa">Usuários, papéis e estados são demonstrativos.</Alert><Card className="overflow-hidden"><SectionHeader title="Usuários" action={<VisualAction variant="primary" className="w-full sm:w-auto" disabled>Atribuir papel</VisualAction>} />
    <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[48rem] text-left text-sm"><caption className="sr-only">Usuários administrativos demonstrativos</caption><thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr>{['Usuário', 'Papel', 'Status', 'Última atividade', 'Ações'].map((label) => <th key={label} scope="col" className="px-5 py-3">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-200">{usersMock.map((user) => <tr key={user.id}><th scope="row" className="px-5 py-4 font-semibold">{user.name}</th><td className="px-5 py-4">{user.role}</td><td className="px-5 py-4">{user.status}</td><td className="px-5 py-4">{user.lastActivity}</td><td className="px-5 py-3"><VisualAction disabled>Gerenciar</VisualAction></td></tr>)}</tbody></table></div>
    <div className="divide-y divide-slate-200 md:hidden">{usersMock.map((user) => <article key={user.id} className="p-4"><div className="flex items-start justify-between gap-3"><h2 className="min-w-0 break-words font-semibold">{user.name}</h2><span className="shrink-0 text-xs font-semibold">{user.status}</span></div><dl className="mt-3 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-xs text-slate-500">Papel</dt><dd>{user.role}</dd></div><div><dt className="text-xs text-slate-500">Última atividade</dt><dd>{user.lastActivity}</dd></div></dl><VisualAction className="mt-4 w-full" disabled>Gerenciar</VisualAction></article>)}</div>
  </Card></div>
}

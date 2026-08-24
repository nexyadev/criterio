import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'

const topics = ['Primeiros passos', 'Conjuntos de dados', 'Indicadores', 'Análises', 'Regras e Pesos', 'Rankings', 'Árvore de decisão', 'Relatórios']

export function DocumentationPage() {
  return <div className="space-y-5"><div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Documentação" description="Material de apoio para compreender os fluxos e responsabilidades do sistema." /><MockNotice /></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{/* Os tópicos vêm de um array porque todos usam a mesma estrutura visual. */}{topics.map((topic, index) => <Card key={topic} className="p-5"><span className="text-xs font-bold text-brand-600">{String(index + 1).padStart(2, '0')}</span><h2 className="mt-3 font-bold text-ink-950">{topic}</h2><p className="mt-2 text-sm leading-6 text-slate-600">Conteúdo de apoio ainda não redigido. Esta estrutura será preenchida em uma etapa posterior.</p></Card>)}</div></div>
}

import { MockNotice } from '../components/feedback/MockNotice'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'

const sections = [
  ['Instituição e disciplina', 'Aguardando informações oficiais da equipe.'],
  ['Integrantes e papéis', 'Nenhum nome foi inventado nesta interface.'],
  ['Problema e objetivos', 'Espaço preparado para apresentar o contexto acadêmico.'],
  ['Metodologia e fórmulas', 'As fórmulas e referências deverão ser fornecidas e revisadas.'],
  ['Ética e limitações', 'Incluir referência temporal, falácia ecológica e limites do método.'],
  ['Justificativa do React', 'Registrar benefícios concretos e medições reais de bundle.'],
  ['Resultados e conclusão', 'Aguardando resultados reais e discussão da equipe.'],
  ['Referências e licença', 'Aguardando fontes e decisão formal de licenciamento.'],
]

export function AboutPage() {
  return <div className="space-y-5"><div className="flex flex-wrap items-start justify-between gap-4"><PageHeader title="Sobre o projeto" description="Estrutura acadêmica para documentar o Critério com transparência e evidências reais." /><MockNotice /></div><div className="grid gap-4 md:grid-cols-2">{sections.map(([title, description]) => <Card key={title} className="p-5"><h2 className="font-bold text-ink-950">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></Card>)}</div></div>
}

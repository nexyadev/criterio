import type { DecisionTreeData } from '../../types/overview'
import { Card } from '../ui/Card'
import { SectionHeader } from '../ui/SectionHeader'

/**
 * Prévia resumida da árvore apresentada na Visão geral.
 *
 * O React percorre root, branches e children para desenhar caixas conectadas.
 * Ele não constrói nem avalia a lógica da árvore; a estrutura completa será
 * responsabilidade do backend C++.
 */
// A hierarquia é desenhada diretamente a partir de root, branches e children.
// Não existe avaliação de regras ou algoritmo de árvore neste componente.
export function DecisionTreePreview({ tree }: { tree: DecisionTreeData }) {
  return <Card className="overflow-hidden"><SectionHeader title="Árvore de decisão" description="Preview de estrutura recebida pronta" /><div className="overflow-x-auto p-4"><div className="min-w-[24rem] text-center"><div className="mx-auto w-fit rounded bg-brand-800 px-4 py-2 text-xs font-bold text-white">{tree.root}</div><div className="mx-auto h-4 w-px bg-slate-300" /><div className="grid grid-cols-2 gap-8">{tree.branches.map((branch) => <div key={branch.label}><div className="rounded border border-brand-300 bg-brand-50 px-2 py-2 text-xs font-semibold text-brand-950">{branch.label}</div><div className="mx-auto h-4 w-px bg-slate-300" /><div className="grid grid-cols-2 gap-2">{branch.children.map((child) => <div key={child} className="rounded border border-slate-300 bg-slate-50 px-2 py-2 text-[0.6875rem] text-slate-700">{child}</div>)}</div></div>)}</div></div></div></Card>
}

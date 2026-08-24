import type { ReactNode } from 'react'

type PageHeaderProps = {
  eyebrow?: string
  title: string
  description?: ReactNode
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    // O cabeçalho mantém título e contexto juntos para orientar também
    // quem navega com leitor de tela.
    <header className="max-w-4xl">
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-700">{eyebrow}</p>}
      <h1 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">{title}</h1>
      {description && <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">{description}</p>}
    </header>
  )
}

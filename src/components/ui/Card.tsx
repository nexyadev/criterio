import type { ElementType, ReactNode } from 'react'

// Props comuns de uma superfície visual. as permite escolher uma tag semântica
// como article ou section sem duplicar borda, fundo e sombra em cada tela.
type CardProps = {
  children: ReactNode
  className?: string
  /** Permite usar uma tag semântica adequada sem duplicar estilos. */
  as?: ElementType
}

// Card representa uma superfície de conteúdo relacionado. A borda leve
// separa informações sem depender de sombras pesadas.
export function Card({ children, className = '', as: Component = 'section' }: CardProps) {
  return (
    <Component className={`min-w-0 rounded-panel border border-slate-200/90 bg-white shadow-panel ${className}`}>
      {children}
    </Component>
  )
}

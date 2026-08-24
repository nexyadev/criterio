import type { RefObject } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '../ui/Badge'

/**
 * Cabeçalho compartilhado das páginas internas.
 *
 * Exibe o título fornecido pelo AppLayout, oferece o hamburger no mobile e
 * mantém atalhos reais para o status da API e a página Sobre.
 */

// A referência do botão é recebida do layout para que o foco possa voltar ao
// hamburger depois que o drawer mobile for fechado.
type HeaderProps = {
  pageTitle: string
  isMenuOpen: boolean
  onOpenMenu: () => void
  menuButtonRef: RefObject<HTMLButtonElement | null>
}

export function Header({ pageTitle, isMenuOpen, onOpenMenu, menuButtonRef }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-white">
      <div className="flex min-h-15 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          {/* lg:hidden mantém o hamburger apenas onde a sidebar fixa não cabe. */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={onOpenMenu}
            className="flex size-11 shrink-0 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Abrir navegação"
            // aria-expanded informa a tecnologias assistivas o estado do drawer;
            // aria-controls relaciona o botão ao elemento que será aberto.
            aria-expanded={isMenuOpen}
            aria-controls="menu-lateral-movel"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <div className="min-w-0"><p className="truncate text-sm font-bold tracking-tight text-ink-950 sm:text-base">{pageTitle}</p><p className="hidden text-[0.6875rem] text-slate-500 sm:block">Sistema analítico Critério</p></div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {/* O indicador é um link porque a página de teste da API já existe. */}
          <Link className="inline-flex min-h-11 items-center" to="/status-api" aria-label="Abrir página de status da API">
            <Badge variant="warning"><span className="sm:hidden">API</span><span className="hidden sm:inline">Status da API</span></Badge>
          </Link>
          <Link className="hidden min-h-11 items-center text-sm font-semibold text-brand-700 hover:text-brand-900 sm:inline-flex" to="/sobre">
            Sobre
          </Link>
        </div>
      </div>
    </header>
  )
}

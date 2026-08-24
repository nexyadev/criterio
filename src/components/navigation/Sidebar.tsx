import { forwardRef, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import logoCriterio from '../../assets/logocriterio.png'

/**
 * Menu lateral principal do Critério.
 *
 * Exibe a marca, transforma os arrays de configuração em links do Router e
 * destaca a página atual. A mesma estrutura serve como sidebar fixa no desktop
 * e como conteúdo do drawer controlado pelo AppLayout no mobile.
 */
type IconName = 'overview' | 'datasets' | 'indicators' | 'analysis' | 'ranking' | 'rules' | 'tree' | 'reports' | 'explanations' | 'admin' | 'about' | 'docs' | 'close'

// mobile muda apenas detalhes necessários ao drawer. onNavigate permite que o
// AppLayout feche o menu depois que um link for escolhido no celular.
type SidebarProps = { mobile?: boolean; onNavigate?: () => void; onClose?: () => void }

// Os links ficam em arrays para evitar repetir manualmente o mesmo JSX. Para
// incluir uma página no futuro, basta registrar sua rota, texto e ícone aqui.
const primaryItems = [
  { to: '/', label: 'Visão geral', icon: 'overview' as const, end: true },
  { to: '/conjuntos', label: 'Conjuntos de dados', icon: 'datasets' as const },
  { to: '/indicadores', label: 'Indicadores', icon: 'indicators' as const },
  { to: '/analises', label: 'Análises', icon: 'analysis' as const },
  { to: '/rankings', label: 'Rankings', icon: 'ranking' as const },
  { to: '/regras', label: 'Regras e Pesos', icon: 'rules' as const },
  { to: '/arvore', label: 'Árvore de decisão', icon: 'tree' as const },
  { to: '/relatorios', label: 'Relatórios', icon: 'reports' as const },
  { to: '/explicacoes', label: 'Explicações', icon: 'explanations' as const },
]
const secondaryItems = [{ to: '/administracao', label: 'Administração', icon: 'admin' as const }]
const referenceItems = [
  { to: '/sobre', label: 'Sobre o projeto', icon: 'about' as const },
  { to: '/documentacao', label: 'Documentação', icon: 'docs' as const },
]

function NavigationIcon({ name }: { name: IconName }) {
  // Os desenhos SVG são decorativos: o nome acessível vem do texto do link.
  const paths: Record<IconName, ReactNode> = {
    overview: <><path d="M3 11 12 3l9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    datasets: <><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
    indicators: <><path d="M4 19V5M4 19h16" /><path d="m7 15 4-5 3 2 5-7" /></>,
    analysis: <><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Z" /><path d="m8 13 2.5 2.5L16 9" /></>,
    ranking: <><path d="M6 20V10h4v10M14 20V4h4v16M3 20h18" /></>,
    rules: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" /><circle cx="15" cy="12" r="2" /><circle cx="8" cy="18" r="2" /></>,
    tree: <><path d="M12 4v5M6 20v-4h12v4M6 16v-3h12v3M12 9H6v4M12 9h6v4" /><rect x="9" y="2" width="6" height="3" rx="1" /></>,
    reports: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
    explanations: <><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6l-8-3Z" /><path d="M10 9a2 2 0 1 1 3 1.7c-.7.4-1 1-1 1.8M12 16h.01" /></>,
    admin: <><circle cx="12" cy="8" r="3" /><path d="M6 21v-2a6 6 0 0 1 12 0v2M18 8h3M19.5 6.5v3" /></>,
    about: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7h.01" /></>,
    docs: <><path d="M5 3h10l4 4v14H5z" /><path d="M14 3v5h5M8 13h8M8 17h8" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">{paths[name]}</svg>
}

type NavigationItem = { to: string; label: string; icon: IconName; end?: boolean }

function NavigationList({ items, onNavigate }: { items: readonly NavigationItem[]; onNavigate?: () => void }) {
  return (
    <ul className="space-y-1">
      {/* Cada objeto de configuração é transformado em um item de lista. NavLink
          navega sem recarregar a aplicação e informa se sua rota está ativa. */}
      {items.map((item) => (
        <li key={item.to}>
          <NavLink to={item.to} end={item.end} onClick={onNavigate} className={({ isActive }) => {
            // O estado ativo combina barra, fundo e negrito, portanto não
            // depende exclusivamente da percepção de uma cor diferente.
            const stateClasses = isActive ? 'border-blue-200 bg-brand-700/75 font-bold text-white' : 'border-transparent text-blue-100 hover:bg-white/[0.08] hover:text-white'
            return `flex min-h-11 items-center gap-3 rounded-md border-l-[3px] px-3 py-2.5 text-sm transition-colors duration-150 ${stateClasses}`
          }}>
            <NavigationIcon name={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export const Sidebar = forwardRef<HTMLButtonElement, SidebarProps>(function Sidebar(
  { mobile = false, onNavigate, onClose }, closeButtonRef,
) {
  return (
    <aside aria-label={mobile ? 'Menu lateral móvel' : 'Menu lateral'} className="flex h-full w-full flex-col bg-brand-950 text-white">
      <div className="relative border-b border-white/12 px-5 py-5 text-center">
        {/* O botão de fechar só existe no drawer. A ref recebida permite que o
            AppLayout mova o foco para ele assim que o menu for aberto. */}
        {mobile && <button ref={closeButtonRef} type="button" onClick={onClose} className="absolute right-2 top-2 flex size-11 items-center justify-center rounded-md text-white hover:bg-white/10" aria-label="Fechar navegação"><NavigationIcon name="close" /></button>}
        <NavLink to="/" onClick={onNavigate} className={mobile ? 'mx-auto block max-w-56 px-8' : 'mx-auto block max-w-56'} aria-label="Ir para a Visão geral">
          {/* A imagem oficial também contém um subtítulo muito pequeno. O recorte
              mostra somente o símbolo e o nome, preservando o arquivo original. */}
          <span className="mx-auto block h-9 max-w-52 overflow-hidden" aria-hidden="true">
            <img src={logoCriterio} alt="" className="mx-auto w-full -translate-y-3 object-contain object-center" />
          </span>
          {/* O subtítulo é escrito uma única vez em HTML para continuar legível
              em diferentes larguras e níveis de zoom. */}
          <span className="mt-2 block text-center text-xs font-medium leading-4 text-blue-100">Plataforma de Apoio<br />à Decisão Territorial</span>
        </NavLink>
      </div>
      <nav aria-label="Navegação principal" className="flex-1 overflow-y-auto px-3 py-3">
        <NavigationList items={primaryItems} onNavigate={onNavigate} />
        <div className="my-3 border-t border-white/15" />
        <NavigationList items={secondaryItems} onNavigate={onNavigate} />
        <div className="my-3 border-t border-white/15" />
        <NavigationList items={referenceItems} onNavigate={onNavigate} />
      </nav>
    </aside>
  )
})

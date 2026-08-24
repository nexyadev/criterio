import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '../components/navigation/Header'
import { Sidebar } from '../components/navigation/Sidebar'

/**
 * AppLayout compõe a estrutura persistente do sistema.
 *
 * Header e Sidebar permanecem entre as navegações; somente o conteúdo do
 * Outlet muda. Em telas pequenas, a sidebar se transforma em um drawer com
 * overlay, controle de foco e fechamento por Escape.
 */

// Centralizar os títulos evita repetir essa decisão em cada página e mantém o
// texto do header sincronizado com o endereço atual.
const pageTitles: Record<string, string> = {
  '/': 'Visão geral',
  '/conjuntos': 'Conjuntos de dados',
  '/indicadores': 'Indicadores',
  '/analises': 'Análises',
  '/rankings': 'Rankings',
  '/regras': 'Regras e Pesos',
  '/arvore': 'Árvore de decisão',
  '/relatorios': 'Relatórios',
  '/explicacoes': 'Explicações',
  '/administracao': 'Administração',
  '/sobre': 'Sobre o projeto',
  '/documentacao': 'Documentação',
  '/status-api': 'Status da API',
}

export function AppLayout() {
  // Controla se o menu lateral está aberto em telas pequenas.
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // useLocation permite descobrir qual rota está aberta. O título do header
  // é escolhido a partir desse caminho, sem ser repetido em cada página.
  const location = useLocation()
  const pageTitle = pageTitles[location.pathname] ?? 'Critério'

  // Estas referências permitem mover o foco entre os botões de abrir e fechar.
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const mobileDrawerRef = useRef<HTMLDivElement>(null)

  function openMenu() {
    // O hamburger chama esta função somente no layout mobile.
    setIsMenuOpen(true)
  }

  function closeMenu(returnFocus = true) {
    setIsMenuOpen(false)

    // Depois de fechar, devolvemos o foco ao botão que abriu o drawer.
    if (returnFocus) {
      window.setTimeout(() => menuButtonRef.current?.focus(), 0)
    }
  }

  // Executa toda vez que isMenuOpen muda. Ao abrir, coloca o foco dentro do
  // drawer para que a navegação por teclado comece em um ponto previsível.
  useEffect(() => {
    if (isMenuOpen) closeButtonRef.current?.focus()
  }, [isMenuOpen])

  // Este efeito registra um listener enquanto o componente existe. Escape é
  // uma saída previsível; Tab permanece dentro do drawer enquanto o restante
  // da página está visualmente bloqueado pelo overlay.
  useEffect(() => {
    function handleDrawerKeyboard(event: KeyboardEvent) {
      if (!isMenuOpen) return

      if (event.key === 'Escape') {
        closeMenu()
        return
      }

      if (event.key !== 'Tab' || !mobileDrawerRef.current) return

      const focusableElements = mobileDrawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement?.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement?.focus()
      }
    }

    document.addEventListener('keydown', handleDrawerKeyboard)
    return () => document.removeEventListener('keydown', handleDrawerKeyboard)
  }, [isMenuOpen])

  // Enquanto o drawer está aberto, impede que a página atrás do overlay role.
  // A função de retorno restaura o body ao desmontar o layout.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  // Este efeito observa o pathname. Uma troca de rota fecha o menu sem devolver
  // o foco ao hamburger, pois o usuário decidiu avançar para outro conteúdo.
  useEffect(() => setIsMenuOpen(false), [location.pathname])

  return (
    <div className="min-h-screen min-w-0 bg-slate-100 lg:pl-72">
      <a href="#conteudo-principal" className="fixed left-3 top-3 z-50 -translate-y-20 rounded-md bg-white px-4 py-2 font-semibold text-brand-900 shadow focus:translate-y-0">
        Ir para o conteúdo
      </a>

      {/* No desktop a sidebar permanece fixa e o conteúdo recebe recuo igual à sua largura. */}
      <div className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">
        <Sidebar />
      </div>

      {/* No mobile a sidebar vira um diálogo lateral. O botão que cobre a tela
          funciona como overlay clicável e fecha o drawer sem criar link falso. */}
      {isMenuOpen && (
        <div id="menu-lateral-movel" className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Fechar navegação"
            className="absolute inset-0 bg-slate-950/55"
            onClick={() => closeMenu()}
          />
          {/* aria-modal informa que, enquanto aberto, o conteúdo principal não
              deve ser tratado como área ativa por tecnologias assistivas. */}
          <div ref={mobileDrawerRef} role="dialog" aria-modal="true" aria-label="Navegação móvel" className="relative h-full w-[min(18rem,88vw)]">
            <Sidebar
              ref={closeButtonRef}
              mobile
              onClose={() => closeMenu()}
              onNavigate={() => closeMenu(false)}
            />
          </div>
        </div>
      )}

      <Header
        pageTitle={pageTitle}
        isMenuOpen={isMenuOpen}
        onOpenMenu={openMenu}
        menuButtonRef={menuButtonRef}
      />

      {/* Outlet é substituído pelo conteúdo da rota filha selecionada. */}
      <main id="conteudo-principal" tabIndex={-1} className="mx-auto min-w-0 w-full max-w-screen-2xl px-4 py-5 focus:outline-none sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <Outlet />
      </main>
    </div>
  )
}

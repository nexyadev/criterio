import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './index.css'

/**
 * Ponto de entrada do frontend.
 *
 * createRoot conecta o React ao elemento #root do index.html. O StrictMode
 * ajuda a identificar efeitos colaterais durante o desenvolvimento.
 *
 * Utilizamos HashRouter porque a aplicação será compatível com GitHub Pages.
 * Como esse serviço não fornece fallback de rotas de SPA, manter o caminho
 * depois de "#" evita erro 404 ao atualizar uma página interna.
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)

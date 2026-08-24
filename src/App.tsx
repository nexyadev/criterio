import { AppRoutes } from './routes/AppRoutes'

/**
 * Componente raiz da aplicação.
 * Ele delega a escolha da página ao arquivo de rotas e permanece pequeno para
 * não misturar inicialização, navegação e conteúdo visual.
 */
export default function App() {
  return <AppRoutes />
}

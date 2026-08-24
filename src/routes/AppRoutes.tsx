import { Route, Routes } from 'react-router-dom'
import { AppLayout } from '../layouts/AppLayout'
import { AboutPage } from '../pages/AboutPage'
import { AdministrationPage } from '../pages/AdministrationPage'
import { AnalysesPage } from '../pages/AnalysesPage'
import { ApiStatusPage } from '../pages/ApiStatusPage'
import { DatasetsPage } from '../pages/DatasetsPage'
import { DecisionTreePage } from '../pages/DecisionTreePage'
import { DocumentationPage } from '../pages/DocumentationPage'
import { ExplanationsPage } from '../pages/ExplanationsPage'
import { HomePage } from '../pages/HomePage'
import { IndicatorsPage } from '../pages/IndicatorsPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { RankingsPage } from '../pages/RankingsPage'
import { ReportsPage } from '../pages/ReportsPage'
import { RulesWeightsPage } from '../pages/RulesWeightsPage'

/**
 * Catálogo central das páginas do sistema.
 *
 * O HashRouter é montado em main.tsx. Aqui Routes compara o trecho depois do
 * "#" com cada Route e renderiza a página correspondente dentro do AppLayout.
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* A rota sem path funciona como pai visual. Todas as páginas filhas são
          inseridas no <Outlet /> do AppLayout e compartilham sidebar e header. */}
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="conjuntos" element={<DatasetsPage />} />
        <Route path="indicadores" element={<IndicatorsPage />} />
        <Route path="analises" element={<AnalysesPage />} />
        <Route path="rankings" element={<RankingsPage />} />
        <Route path="regras" element={<RulesWeightsPage />} />
        <Route path="arvore" element={<DecisionTreePage />} />
        <Route path="relatorios" element={<ReportsPage />} />
        <Route path="explicacoes" element={<ExplanationsPage />} />
        <Route path="administracao" element={<AdministrationPage />} />
        <Route path="sobre" element={<AboutPage />} />
        <Route path="documentacao" element={<DocumentationPage />} />
        <Route path="status-api" element={<ApiStatusPage />} />
        {/* O curinga captura endereços desconhecidos e evita uma tela vazia. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

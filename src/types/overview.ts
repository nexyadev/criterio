/**
 * Tipos temporários da tela Visão geral.
 *
 * Eles descrevem somente o que a interface apresenta. Quando a API C++
 * estiver disponível, estes tipos poderão ser substituídos pelos contratos
 * oficiais sem mudar a composição visual da página.
 */
export type OverviewPageState = 'loading' | 'error' | 'empty' | 'success'

// Representa um campo de contexto mostrado no topo da Visão geral.
export type OverviewFilter = {
  id: string
  label: string
  value: string
}

// Os valores chegam formatados como texto porque o card apenas os apresenta.
export type OverviewStatCard = {
  id: string
  label: string
  value: string
  unit: string
  source?: string
}

// Um eixo define o nome de uma dimensão exibida ao redor do radar.
export type RadarAxis = {
  id: string
  label: string
}

export type RadarSeries = {
  id: string
  label: string
  /** Valores visuais prontos, na escala de apresentação de 0 a 100. */
  values: number[]
  variant: 'primary' | 'comparison'
}

// A direção controla somente o sinal visual da comparação recebida.
export type OverviewComparison = {
  id: string
  indicator: string
  formattedValue: string
  formattedComparison: string
  direction: 'up' | 'down'
}

export type OverviewRankingItem = {
  territoryId: string
  territoryName: string
  position: number
  formattedScore: string
  /** Largura visual pronta fornecida pelo mock/API. */
  barWidth: string
  tone: 'high' | 'medium' | 'regular'
}

// Pares de rótulo e valor alimentam os cards de metadados reutilizáveis.
export type MetadataItem = {
  label: string
  value: string
}

// Esta estrutura descreve a hierarquia que será desenhada, não suas regras.
export type DecisionTreeData = {
  root: string
  branches: Array<{ label: string; children: string[] }>
}

// Contrato visual completo consumido pela HomePage.
export type OverviewPageData = {
  filters: OverviewFilter[]
  statCards: OverviewStatCard[]
  radar: {
    title: string
    description: string
    axes: RadarAxis[]
    series: RadarSeries[]
  }
  selectedIndicators: {
    title: string
    description: string
    items: OverviewComparison[]
  }
  ranking: {
    ordering: string
    items: OverviewRankingItem[]
  }
  analysisInfo: MetadataItem[]
  referenceData: MetadataItem[]
  decisionTree: DecisionTreeData
}

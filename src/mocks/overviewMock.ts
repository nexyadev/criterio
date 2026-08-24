import type { OverviewPageData } from '../types/overview'

/**
 * MOCK TEMPORÁRIO PARA DESENVOLVIMENTO VISUAL.
 *
 * COMO EDITAR ESTA TELA:
 * - filtros: altera os quatro seletores do topo;
 * - statCards: altera os cards de indicadores principais;
 * - radar.axes: altera os nomes dos eixos do gráfico;
 * - radar.series.values: altera o desenho visual de cada série (0 a 100);
 * - selectedIndicators.items: altera as linhas da tabela;
 * - ranking.items: altera nomes, posições, textos e larguras das barras;
 * - analysisInfo e referenceData: alteram as duas listas de metadados;
 * - decisionTree: altera o nó principal, os ramos e seus filhos.
 *
 * Os números abaixo são apenas dados prontos de demonstração. Futuramente serão
 * substituídos por valores recebidos do backend C++. O frontend não calcula
 * estatísticas, pesos, scores, rankings, normalização nem regras de decisão.
 */
export const overviewMock: OverviewPageData = {
  filters: [
    { id: 'territorio', label: 'Território', value: 'Curitiba — demonstração' },
    { id: 'area', label: 'Área', value: 'Zona territorial demonstrativa' },
    { id: 'analise', label: 'Análise', value: 'Índice territorial demonstrativo' },
    { id: 'versao', label: 'Versão', value: 'Versão visual 3' },
  ],

  statCards: [
    { id: 'population', label: 'População', value: '42.350', unit: 'habitantes', source: 'Referência demonstrativa' },
    { id: 'income', label: 'Renda média domiciliar', value: 'R$ 2.845,20', unit: 'por mês', source: 'Referência demonstrativa' },
    { id: 'health', label: 'Acesso à saúde', value: '73,2%', unit: 'da população', source: 'Referência demonstrativa' },
    { id: 'education', label: 'Escolaridade', value: '58,6%', unit: 'da população de referência', source: 'Referência demonstrativa' },
    { id: 'housing', label: 'Domicílios adequados', value: '81,4%', unit: 'dos domicílios', source: 'Referência demonstrativa' },
  ],

  radar: {
    title: 'Resumo territorial',
    description: 'Área selecionada comparada à média territorial',
    axes: [
      { id: 'education', label: 'Educação' },
      { id: 'health', label: 'Saúde' },
      { id: 'income', label: 'Renda' },
      { id: 'housing', label: 'Moradia' },
      { id: 'sanitation', label: 'Saneamento' },
      { id: 'infrastructure', label: 'Infraestrutura' },
      { id: 'transport', label: 'Transporte' },
    ],
    series: [
      { id: 'selected-area', label: 'Área selecionada', values: [86, 78, 70, 74, 82, 80, 84], variant: 'primary' },
      { id: 'territory-average', label: 'Média do território', values: [70, 62, 54, 58, 66, 60, 64], variant: 'comparison' },
    ],
  },

  selectedIndicators: {
    title: 'Indicadores selecionados',
    description: 'Comparação recebida pronta',
    items: [
      { id: 'income', indicator: 'Renda média domiciliar', formattedValue: 'R$ 2.845,20', formattedComparison: '−18,7%', direction: 'down' },
      { id: 'health', indicator: 'Acesso à saúde', formattedValue: '73,2%', formattedComparison: '−10,3%', direction: 'down' },
      { id: 'education', indicator: 'Escolaridade', formattedValue: '58,6%', formattedComparison: '−8,6%', direction: 'down' },
      { id: 'housing', indicator: 'Domicílios adequados', formattedValue: '81,4%', formattedComparison: '+2,1%', direction: 'up' },
      { id: 'sanitation', indicator: 'Saneamento adequado', formattedValue: '94,1%', formattedComparison: '+5,4%', direction: 'up' },
    ],
  },

  ranking: {
    ordering: 'Decrescente',
    items: [
      { territoryId: 'a', territoryName: 'Unidade A', position: 1, formattedScore: '0,732', barWidth: '100%', tone: 'high' },
      { territoryId: 'b', territoryName: 'Unidade B', position: 2, formattedScore: '0,621', barWidth: '84%', tone: 'medium' },
      { territoryId: 'c', territoryName: 'Unidade C', position: 3, formattedScore: '0,514', barWidth: '70%', tone: 'medium' },
      { territoryId: 'd', territoryName: 'Unidade D', position: 4, formattedScore: '0,438', barWidth: '59%', tone: 'regular' },
      { territoryId: 'e', territoryName: 'Unidade E', position: 5, formattedScore: '0,412', barWidth: '56%', tone: 'regular' },
    ],
  },

  analysisInfo: [
    { label: 'Autor dos pesos', value: 'Equipe responsável — mock' },
    { label: 'Data da definição dos pesos', value: '24/05/2026' },
    { label: 'Método de normalização', value: 'Min–Max demonstrativo' },
    { label: 'Critério de agregação', value: 'Soma ponderada — mock' },
    { label: 'Ordenação', value: 'Decrescente' },
  ],

  referenceData: [
    { label: 'Fonte principal', value: 'Fonte demonstrativa' },
    { label: 'Data de referência', value: 'Referência 2022 — mock' },
    { label: 'Última atualização', value: '18/05/2026' },
    { label: 'Conjunto de dados', value: 'Indicadores territoriais — mock' },
    { label: 'Territórios analisados', value: '75 unidades' },
  ],

  decisionTree: {
    root: 'Vulnerabilidade territorial',
    branches: [
      { label: 'Renda — peso 0,30', children: ['Escolaridade', 'Moradia'] },
      { label: 'Saúde — peso 0,25', children: ['Saneamento', 'Transporte'] },
    ],
  },
}

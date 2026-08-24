/**
 * MOCK TEMPORÁRIO PARA DESENVOLVIMENTO VISUAL.
 *
 * Estes dados existem apenas para construir e validar a interface antes da
 * integração com o backend C++. Futuramente serão substituídos por respostas
 * oficiais. Nenhum cálculo real é realizado no frontend: scores, posições,
 * diagnósticos, normalização, regras e estruturas já chegam prontos aqui.
 *
 * Cada exportação alimenta uma página específica. Alterar estes arrays muda a
 * demonstração visual sem exigir edição dentro dos componentes React.
 */
export const datasetsMock = [
  { id: 'ds-01', name: 'Indicadores territoriais — demonstração', status: 'Pronto', records: '75', createdAt: '18/05/2026' },
  { id: 'ds-02', name: 'Infraestrutura urbana — demonstração', status: 'Rascunho', records: '—', createdAt: '20/05/2026' },
  { id: 'ds-03', name: 'Serviços públicos — demonstração', status: 'Com rejeições', records: '68', createdAt: '21/05/2026' },
]

export const indicatorsMock = [
  { id: 'ind-01', name: 'População de referência', variable: 'populacao', unit: 'habitantes', type: 'Numérico discreto', direction: 'Contextual', status: 'Ativo' },
  { id: 'ind-02', name: 'Acesso a serviços', variable: 'acesso_servicos', unit: '%', type: 'Numérico contínuo', direction: 'Maior = melhor', status: 'Ativo' },
  { id: 'ind-03', name: 'Déficit de infraestrutura', variable: 'deficit_infra', unit: '%', type: 'Numérico contínuo', direction: 'Menor = melhor', status: 'Rascunho' },
]

export const analysesMock = [
  { id: 'an-01', name: 'Análise territorial demonstrativa', dataset: 'Indicadores territoriais', status: 'Pública', date: '24/05/2026', owner: 'Equipe responsável', visibility: 'Pública' },
  { id: 'an-02', name: 'Cenário de priorização B', dataset: 'Serviços públicos', status: 'Privada', date: '23/05/2026', owner: 'Equipe responsável', visibility: 'Privada' },
  { id: 'an-03', name: 'Estudo em preparação', dataset: 'Infraestrutura urbana', status: 'Rascunho', date: '21/05/2026', owner: 'Equipe responsável', visibility: 'Restrita' },
]

export const rankingMock = [
  { position: '1º', unit: 'Unidade territorial A', score: '0,812', indicators: '5 indicadores', status: 'Prioridade alta' },
  { position: '2º', unit: 'Unidade territorial B', score: '0,745', indicators: '5 indicadores', status: 'Prioridade alta' },
  { position: '3º', unit: 'Unidade territorial C', score: '0,681', indicators: '5 indicadores', status: 'Prioridade média' },
  { position: '4º', unit: 'Unidade territorial D', score: '0,593', indicators: '5 indicadores', status: 'Prioridade média' },
  { position: '5º', unit: 'Unidade territorial E', score: '0,527', indicators: '5 indicadores', status: 'Prioridade regular' },
]

export const weightsMock = [
  { indicator: 'Acesso a serviços', weight: '0,30', direction: 'Maior = melhor', normalization: 'Min–Max' },
  { indicator: 'Déficit de infraestrutura', weight: '0,25', direction: 'Menor = melhor', normalization: 'Min–Max' },
  { indicator: 'Escolaridade', weight: '0,20', direction: 'Maior = melhor', normalization: 'Min–Max' },
  { indicator: 'Renda de referência', weight: '0,25', direction: 'Menor = prioridade', normalization: 'Min–Max' },
]

export const rulesMock = [
  { id: 'Regra 01', expression: 'indicador_a < limite_a E indicador_b < limite_b', status: 'Ativa', diagnosis: 'Sem conflito identificado no mock' },
  { id: 'Regra 02', expression: 'indicador_c >= limite_c', status: 'Ativa', diagnosis: 'Possível redundância — demonstrativo' },
  { id: 'Regra 03', expression: 'indicador_d = condição_d', status: 'Inativa', diagnosis: 'Não avaliada' },
]

export const reportsMock = [
  { id: 'rel-01', name: 'Síntese territorial demonstrativa', analysis: 'Análise territorial demonstrativa', date: '24/05/2026', type: 'Síntese', status: 'Rascunho' },
  { id: 'rel-02', name: 'Memória de critérios', analysis: 'Cenário de priorização B', date: '23/05/2026', type: 'Metodológico', status: 'Preparado' },
]

export const usersMock = [
  { id: 'usr-01', name: 'Usuário demonstrativo A', role: 'Analista', status: 'Ativo', lastActivity: '24/05/2026' },
  { id: 'usr-02', name: 'Usuário demonstrativo B', role: 'Gestor', status: 'Ativo', lastActivity: '23/05/2026' },
  { id: 'usr-03', name: 'Cadastro demonstrativo', role: 'Aguardando atribuição', status: 'Pendente', lastActivity: '—' },
]

export const decisionTreeMock = {
  root: 'Resultado demonstrativo',
  branches: [
    { label: 'Indicador A', active: true, leaves: ['Regra A1 — atendida', 'Regra A2 — não atendida'] },
    { label: 'Indicador B', active: false, leaves: ['Regra B1', 'Regra B2'] },
  ],
}

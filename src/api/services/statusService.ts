import { testApiConnection } from '../client'

/**
 * Serviço usado pela página de status.
 * Esta camada dá um nome de domínio à operação e impede que a página importe
 * detalhes do fetch diretamente. Novos endpoints não são definidos aqui.
 */
export const statusService = {
  testarConexao: testApiConnection,
}

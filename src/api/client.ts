import { ApiError, type ApiConnectionResult } from './types'

/**
 * Cliente HTTP central do frontend.
 *
 * Concentrar fetch() aqui evita URLs e tratamento de erros espalhados pelas
 * páginas. VITE_API_URL vem do ambiente de execução e nenhum endpoint adicional
 * é inventado enquanto o contrato oficial do backend C++ não existir.
 */
const API_URL = import.meta.env.VITE_API_URL?.trim()
// O tempo maior acomoda a primeira inicialização de serviços gratuitos sem
// deixar uma requisição pendurada indefinidamente no navegador.
const COLD_START_TIMEOUT_MS = 75_000

export function isApiConfigured() {
  return Boolean(API_URL)
}

/**
 * Primeiro teste de infraestrutura.
 * TEMPORÁRIO: faz GET na URL exata de VITE_API_URL até o backend confirmar
 * o contrato oficial do endpoint de saúde.
 */
export async function testApiConnection(): Promise<ApiConnectionResult> {
  if (!API_URL) {
    throw new ApiError(
      'A URL da API ainda não foi configurada. Defina VITE_API_URL no arquivo .env local.',
      'configuration',
    )
  }

  const controller = new AbortController()
  // AbortController permite cancelar o fetch quando o limite é atingido.
  const timeout = window.setTimeout(() => controller.abort(), COLD_START_TIMEOUT_MS)

  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new ApiError(`A API respondeu com o status HTTP ${response.status}.`, 'http', response.status)
    }

    // Como o endpoint ainda é provisório, aceitamos JSON ou texto sem presumir
    // um formato que o backend ainda não confirmou oficialmente.
    const contentType = response.headers.get('content-type') ?? ''
    const data: unknown = contentType.includes('application/json')
      ? await response.json()
      : await response.text()

    return { data, status: response.status }
  } catch (error: unknown) {
    if (error instanceof ApiError) throw error

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('A conexão excedeu 75 segundos. O servidor pode estar indisponível.', 'timeout')
    }

    throw new ApiError(
      'Não foi possível acessar a API. Verifique a URL, a conexão HTTPS e a configuração de CORS.',
      'network',
    )
  } finally {
    // finally executa tanto em sucesso quanto em erro e evita deixar o timer ativo.
    window.clearTimeout(timeout)
  }
}

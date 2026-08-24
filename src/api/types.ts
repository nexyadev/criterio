// Resultado mínimo que a tela precisa para mostrar status e resposta recebida.
export type ApiConnectionResult = {
  data: unknown
  status: number
}

// Categorias permitem que a interface diferencie a origem do problema sem
// depender de comparação de mensagens de texto.
export type ApiErrorKind = 'configuration' | 'http' | 'network' | 'timeout'

// Erro próprio da camada HTTP. status só existe quando houve resposta HTTP.
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly kind: ApiErrorKind,
    public readonly status?: number,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

import { useState } from 'react'
import { ApiError, type ApiConnectionResult } from '../api/types'
import { isApiConfigured } from '../api/client'
import { statusService } from '../api/services/statusService'
import { Alert } from '../components/feedback/Alert'
import { Loading } from '../components/feedback/Loading'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { PageHeader } from '../components/ui/PageHeader'

/**
 * Página manual de diagnóstico da conexão com a API.
 * Ela não busca dados do sistema: apenas permite confirmar configuração,
 * disponibilidade HTTP e conteúdo bruto retornado pelo endpoint provisório.
 */
type ConnectionState = 'idle' | 'loading' | 'success' | 'error'

export function ApiStatusPage() {
  // state determina qual feedback visual deve aparecer em cada etapa do teste.
  const [state, setState] = useState<ConnectionState>('idle')
  // result guarda a resposta somente após uma conexão bem-sucedida.
  const [result, setResult] = useState<ApiConnectionResult | null>(null)
  // A mensagem fica separada para apresentar erros conhecidos sem expor objetos.
  const [errorMessage, setErrorMessage] = useState('')

  // O clique limpa resultados antigos, chama o serviço centralizado e então
  // converte sucesso ou falha no estado visual correspondente.
  async function handleTestConnection() {
    setState('loading')
    setResult(null)
    setErrorMessage('')

    try {
      const response = await statusService.testarConexao()
      setResult(response)
      setState('success')
    } catch (error: unknown) {
      setErrorMessage(error instanceof ApiError ? error.message : 'Ocorreu um erro inesperado ao testar a API.')
      setState('error')
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader
        eyebrow="Primeiro teste real"
        title="Status da API"
        description="Valide a comunicação HTTPS entre o frontend e o backend C++ antes de desenvolver os módulos do sistema."
      />

      <Card as="section" className="p-5 sm:p-7">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 id="conexao-api" className="text-lg font-semibold text-slate-950">Conexão com o servidor</h2>
            <p className="mt-1 text-sm text-slate-600">
              Estado: {state === 'idle' ? 'Não testado' : state === 'loading' ? 'Conectando...' : state === 'success' ? 'API disponível' : 'Erro de conexão'}
            </p>
          </div>
          <Button type="button" onClick={handleTestConnection} disabled={state === 'loading'}>
            {state === 'loading' ? 'Testando...' : 'Testar conexão'}
          </Button>
        </div>

        {/* aria-live anuncia mudanças de estado produzidas pelo teste sem mover
            o foco do botão que iniciou a ação. */}
        <div className="mt-6" aria-live="polite">
          {state === 'idle' && !isApiConfigured() && (
            <Alert title="Configuração pendente">
              Defina <code className="font-mono">VITE_API_URL</code> em um arquivo <code className="font-mono">.env</code> local para habilitar o teste.
            </Alert>
          )}

          {state === 'idle' && isApiConfigured() && (
            <Alert title="Pronto para testar">A URL da API está configurada. Nenhuma requisição foi enviada ainda.</Alert>
          )}

          {state === 'loading' && (
            <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <Loading />
              <p className="text-sm leading-6 text-slate-600">
                O servidor pode estar iniciando. Na primeira conexão isso pode levar até 1 minuto.
              </p>
            </div>
          )}

          {state === 'success' && result && (
            <Alert variant="success" title={`API disponível — HTTP ${result.status}`}>
              <details className="mt-2">
                <summary className="cursor-pointer font-medium">Ver resposta recebida</summary>
                <pre className="mt-3 max-h-72 overflow-auto rounded bg-white/70 p-3 text-xs text-slate-800">
                  {typeof result.data === 'string' ? result.data : JSON.stringify(result.data, null, 2)}
                </pre>
              </details>
            </Alert>
          )}

          {state === 'error' && <Alert variant="error" title="Erro de conexão">{errorMessage}</Alert>}
        </div>
      </Card>
    </div>
  )
}

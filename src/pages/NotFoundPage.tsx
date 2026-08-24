import { Link } from 'react-router-dom'
import { PageHeader } from '../components/ui/PageHeader'

export function NotFoundPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Página não encontrada" description="O endereço informado não corresponde a uma página disponível." />
      <Link className="font-semibold text-brand-700 underline underline-offset-4" to="/">
        Voltar ao início
      </Link>
    </div>
  )
}


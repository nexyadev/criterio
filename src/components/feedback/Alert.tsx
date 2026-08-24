import type { ReactNode } from 'react'

type AlertVariant = 'info' | 'success' | 'error'

type AlertProps = {
  title: string
  children?: ReactNode
  variant?: AlertVariant
}

const styles: Record<AlertVariant, string> = {
  info: 'border-brand-100 bg-brand-50 text-brand-950',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-950',
  error: 'border-red-200 bg-red-50 text-red-950',
}

export function Alert({ title, children, variant = 'info' }: AlertProps) {
  // Erros devem ser anunciados imediatamente. Informações comuns usam
  // um status menos interruptivo para tecnologias assistivas.
  const role = variant === 'error' ? 'alert' : 'status'

  return (
    <div role={role} className={`rounded-panel border p-4 ${styles[variant]}`}>
      <p className="font-semibold">{title}</p>
      {children && <div className="mt-1 text-sm leading-6">{children}</div>}
    </div>
  )
}

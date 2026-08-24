import type { ButtonHTMLAttributes, ReactNode } from 'react'

type VisualActionProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: 'primary' | 'secondary' | 'danger' }
const variants = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800',
  secondary: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
  danger: 'border border-red-200 bg-white text-red-700 hover:bg-red-50',
}

// A ação visual é um botão real, porém permanece desabilitada quando depende
// de integração. Isso evita sugerir que uma operação inexistente funciona.
export function VisualAction({ children, variant = 'secondary', className = '', ...props }: VisualActionProps) {
  return <button type="button" className={`inline-flex min-h-11 items-center justify-center rounded-md px-3 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${variants[variant]} ${className}`} {...props}>{children}</button>
}

import type { SelectHTMLAttributes } from 'react'

type SelectOption = {
  value: string
  label: string
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  id: string
  label: string
  options: SelectOption[]
}

// O label usa htmlFor e o select usa o mesmo id. Essa associação permite que
// leitores de tela anunciem corretamente o propósito do campo.
export function Select({ id, label, options, className = '', ...props }: SelectProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-slate-700">{label}</label>
      <select
        id={id}
        className="min-h-11 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition-colors hover:border-slate-400 focus:border-brand-600 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
        {...props}
      >
        {/* As opções chegam por props; o componente transforma cada objeto em
            <option> e pode ser reutilizado por diferentes páginas. */}
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}

type DataReferenceProps = {
  reference: string
}

// A referência temporal fica junto do conteúdo analisado. Isso evita que
// dados antigos sejam interpretados como se fossem atuais.
export function DataReference({ reference }: DataReferenceProps) {
  return (
    <div className="flex h-full gap-3 rounded-panel border border-slate-200/90 bg-white p-4 shadow-panel">
      <span aria-hidden="true" className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-brand-800">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2v3M18 2v3M3 9h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Z" />
        </svg>
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Data de referência dos dados</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">{reference}</p>
      </div>
    </div>
  )
}

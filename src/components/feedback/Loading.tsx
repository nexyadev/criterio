export function Loading() {
  return (
    // O texto é a informação principal; a animação é apenas reforço visual.
    <div role="status" aria-live="polite" className="flex items-center gap-3 text-slate-700">
      <span aria-hidden="true" className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-brand-700" />
      <span>Conectando ao servidor...</span>
    </div>
  )
}

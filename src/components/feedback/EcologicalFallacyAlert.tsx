// Este aviso é um requisito ético do Critério e aparece como conteúdo de
// primeira classe, em vez de ficar escondido em uma tela de ajuda.
export function EcologicalFallacyAlert() {
  return (
    <aside aria-labelledby="aviso-falacia-ecologica" className="h-full rounded-panel border border-brand-100 bg-brand-50/80 p-4 sm:p-5">
      <div className="flex gap-3">
        <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full border border-brand-600 font-bold text-brand-700">i</span>
        <div>
          <h2 id="aviso-falacia-ecologica" className="text-sm font-bold text-brand-950">Atenção: falácia ecológica</h2>
          <p className="mt-1 text-sm leading-6 text-brand-900">
            Valores agregados de um território não representam automaticamente cada indivíduo ou domicílio. Interprete os resultados com cautela e considere análises complementares.
          </p>
        </div>
      </div>
    </aside>
  )
}

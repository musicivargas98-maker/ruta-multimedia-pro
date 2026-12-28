import {
  CheckCircle2,
  Circle,
  AlertTriangle,
  GraduationCap,
  BookMarked,
  Calendar,
  Sparkles,
  Check,
} from 'lucide-react'

function getCreditTierBadge(nivelCreditos) {
  const lower = (nivelCreditos || '').toLowerCase()
  if (lower.includes('maestría') || lower.includes('maestria')) {
    return 'border-amber-400/35 bg-amber-500/15 text-amber-200'
  }
  if (lower.includes('especialización') || lower.includes('especializacion')) {
    return 'border-violet-400/35 bg-violet-500/15 text-violet-200'
  }
  return 'border-white/10 bg-zinc-950 text-zinc-400'
}

export function ElectivesView({
  curriculum,
  progress,
  onSelectLinea,
  onToggleElectivo,
}) {
  const {
    lineas_profundizacion,
    espacios_electivos_pendientes,
    catalogo_electivos,
  } = curriculum

  const selectedLinea =
    lineas_profundizacion.find((l) => l.id === progress.selectedLineaId) || null
  const selectedInter = progress.selectedElectivos?.interdisciplinar || []
  const selectedComp = progress.selectedElectivos?.complementaria || []

  const interMap = new Map(
    catalogo_electivos.interdisciplinar_basico_comun.map((c) => [c.codigo, c])
  )
  const compMap = new Map(
    catalogo_electivos.formacion_complementaria.map((c) => [c.codigo, c])
  )

  const resolveSlotAssignment = (slotObj) => {
    if (slotObj.id.startsWith('ELEC-DE-') && selectedLinea) {
      const idx = Number(slotObj.id.split('-').pop()) - 1
      const curso = selectedLinea.cursos[idx]
      if (curso) return `${curso.codigo} · ${curso.nombre}`
    }
    if (slotObj.id.startsWith('ELEC-EIBC-')) {
      const idx = Number(slotObj.id.split('-').pop()) - 1
      const code = selectedInter[idx]
      const curso = code ? interMap.get(code) : null
      if (curso) return `${curso.codigo} · ${curso.nombre}`
    }
    if (slotObj.id.startsWith('ELEC-FC-')) {
      const idx = Number(slotObj.id.split('-').pop()) - 1
      const code = selectedComp[idx]
      const curso = code ? compMap.get(code) : null
      if (curso) return `${curso.codigo} · ${curso.nombre}`
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Section 1: Comparative 4 Líneas de Profundización */}
      <section className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-zinc-100 sm:text-base">
              Líneas de Profundización (elige una sola I–IV)
            </h2>
            <p className="text-xs text-zinc-400">
              Compara las 4 opciones oficiales; las líneas III y IV tienen tarifa de créditos de posgrado (Especialización / Maestría).
            </p>
          </div>
          {selectedLinea ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-1 text-[11px] font-medium text-emerald-300 self-start sm:self-auto">
              <CheckCircle2 className="h-3.5 w-3.5 animate-check-pop" />
              Activa: {selectedLinea.id}
            </span>
          ) : (
            <span className="text-xs text-zinc-500">Ninguna línea seleccionada aún</span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {lineas_profundizacion.map((linea) => {
            const isSelected = progress.selectedLineaId === linea.id
            const tierBadge = getCreditTierBadge(linea.nivel_creditos)
            const isPosgrado =
              linea.nivel_creditos.toLowerCase().includes('maestría') ||
              linea.nivel_creditos.toLowerCase().includes('especialización')

            return (
              <button
                key={linea.id}
                type="button"
                onClick={() => onSelectLinea(linea.id)}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition cursor-pointer backdrop-blur-sm ${
                  isSelected
                    ? 'border-emerald-400/50 bg-emerald-500/[0.08] shadow-[0_0_24px_rgba(16,185,129,0.08)]'
                    : 'border-white/10 bg-zinc-900/70 hover:border-white/20 hover:bg-zinc-900/90'
                }`}
              >
                <div className="space-y-3 w-full">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[11px] font-semibold text-zinc-300">
                          {linea.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium ${tierBadge}`}
                        >
                          {isPosgrado && <Sparkles className="h-2.5 w-2.5" />}
                          {linea.nivel_creditos}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-zinc-50">{linea.nombre}</h3>
                    </div>

                    <span className="shrink-0 pt-0.5">
                      {isSelected ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 animate-check-pop" />
                      ) : (
                        <Circle className="h-5 w-5 text-zinc-700" />
                      )}
                    </span>
                  </div>

                  <ul className="space-y-2 border-t border-white/10 pt-3">
                    {linea.cursos.map((curso, idx) => (
                      <li key={`${linea.id}-${idx}`} className="space-y-1">
                        <div className="flex items-start justify-between gap-2 text-xs">
                          <div className="min-w-0">
                            <span className="font-mono text-[11px] text-zinc-400 mr-2">
                              {curso.codigo}
                            </span>
                            <span className="text-zinc-200">{curso.nombre}</span>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-zinc-400 tabular-nums">
                            {curso.creditos} cr.
                          </span>
                        </div>
                        {curso.nota && (
                          <div className="flex items-start gap-1.5 rounded-lg border border-amber-400/25 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-200">
                            <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-400" />
                            <span>{curso.nota}</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Section 2: Espacios Electivos del Plan */}
      <section className="rounded-2xl border border-white/10 bg-zinc-900/70 backdrop-blur-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3.5">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-zinc-100">
              Espacios Electivos en Malla ({espacios_electivos_pendientes.length})
            </h3>
          </div>
          <span className="text-[11px] text-zinc-400">
            Se actualizan con tu línea y checklist de catálogo
          </span>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {espacios_electivos_pendientes.map((slot) => {
            const assigned = resolveSlotAssignment(slot)
            return (
              <div
                key={slot.id}
                className="flex flex-col gap-1.5 px-4 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-white/10 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    P{slot.periodo}
                  </span>
                  <span className="font-medium text-zinc-200">{slot.slot}</span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {slot.creditos !== null ? `${slot.creditos} cr.` : 'Créditos según curso'}
                  </span>
                </div>

                <div className="sm:text-right">
                  {assigned ? (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300">
                      <CheckCircle2 className="h-3 w-3 shrink-0" />
                      {assigned}
                    </span>
                  ) : (
                    <span className="text-[11px] text-zinc-500">Sin asignar</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 3: Interactive Checklist of Basic & Complementary Electives */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Interdisciplinar Básico Común */}
        <div className="rounded-2xl border border-white/10 bg-zinc-900/70 backdrop-blur-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3.5">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-indigo-400" />
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  Interdisciplinar Básico Común
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Checklist: elige hasta 2 electivos básicos (P1 y P5)
                </p>
              </div>
            </div>
            <span className="rounded-md border border-white/10 bg-zinc-950 px-2 py-0.5 font-mono text-xs text-zinc-300 tabular-nums">
              {selectedInter.length}/2
            </span>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {catalogo_electivos.interdisciplinar_basico_comun.map((curso) => {
              const chosen = selectedInter.includes(curso.codigo)
              return (
                <button
                  key={curso.codigo}
                  type="button"
                  onClick={() => onToggleElectivo('interdisciplinar', curso.codigo, 2)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition cursor-pointer ${
                    chosen ? 'bg-emerald-500/[0.08]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition ${
                        chosen
                          ? 'border-emerald-400 bg-emerald-400 text-zinc-950 animate-check-pop'
                          : 'border-zinc-700 bg-zinc-950 text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400">{curso.codigo}</span>
                        <span className="rounded border border-white/10 bg-zinc-950 px-1.5 py-0.5 text-[10px] text-zinc-400">
                          {curso.componente}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-zinc-100 sm:text-sm">{curso.nombre}</p>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-[11px] text-zinc-400 tabular-nums">
                    {curso.creditos} cr.
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Formación Complementaria */}
        <div className="rounded-2xl border border-white/10 bg-zinc-900/70 backdrop-blur-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3.5">
            <div className="flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-cyan-400" />
              <div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  Formación Complementaria
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Checklist: elige hasta 2 electivos complementarios (P8 y P9)
                </p>
              </div>
            </div>
            <span className="rounded-md border border-white/10 bg-zinc-950 px-2 py-0.5 font-mono text-xs text-zinc-300 tabular-nums">
              {selectedComp.length}/2
            </span>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {catalogo_electivos.formacion_complementaria.map((curso) => {
              const chosen = selectedComp.includes(curso.codigo)
              return (
                <button
                  key={curso.codigo}
                  type="button"
                  onClick={() => onToggleElectivo('complementaria', curso.codigo, 2)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition cursor-pointer ${
                    chosen ? 'bg-emerald-500/[0.08]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition ${
                        chosen
                          ? 'border-emerald-400 bg-emerald-400 text-zinc-950 animate-check-pop'
                          : 'border-zinc-700 bg-zinc-950 text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <span className="font-mono text-[11px] text-zinc-400">{curso.codigo}</span>
                      <p className="text-xs font-medium text-zinc-100 sm:text-sm">{curso.nombre}</p>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-[11px] text-zinc-400 tabular-nums">
                    {curso.creditos} cr.
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

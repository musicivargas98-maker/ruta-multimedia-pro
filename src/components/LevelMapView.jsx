import { useState, useMemo, useEffect } from 'react'
import {
  Search,
  X,
  ChevronDown,
  ChevronRight,
  FileText,
  CheckSquare,
  Link2,
  ChevronsUpDown,
  Check,
  Briefcase,
} from 'lucide-react'
import { ORIGIN_CONFIG, MODULE_STATUS_CONFIG } from '../utils/styles'

const ORIGIN_OPTIONS = [
  { value: 'ALL', label: 'Todos' },
  { value: 'UNAD', label: 'UNAD' },
  { value: 'EXTRA', label: 'EXTRA' },
]

const STATUS_OPTIONS = [
  { value: 'ALL', label: 'Todos' },
  { value: 'pendiente', label: 'Pendiente' },
  { value: 'reforzando', label: 'Reforzando' },
  { value: 'dominado', label: 'Dominado' },
]

export function LevelMapView({ niveles, progress, onSelectModule, focusRequest }) {
  const [originFilter, setOriginFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [openLevels, setOpenLevels] = useState(() => {
    const initial = {}
    for (const n of niveles) {
      initial[n.id] = n.id === 0 || n.id === 1
    }
    return initial
  })

  useEffect(() => {
    if (!focusRequest) return
    const { levelId } = focusRequest
    setOpenLevels((prev) => ({ ...prev, [levelId]: true }))
    requestAnimationFrame(() => {
      const el = document.getElementById(`nivel-card-${levelId}`)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [focusRequest])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const hasActiveFilters =
    originFilter !== 'ALL' || statusFilter !== 'ALL' || normalizedQuery.length > 0

  const filteredNiveles = useMemo(() => {
    return niveles.map((nivel) => {
      const modulos = nivel.modulos.filter((mod) => {
        const modState = progress.modules[mod.id]
        const estado = modState?.estado || 'pendiente'

        if (originFilter !== 'ALL' && mod.origen !== originFilter) return false
        if (statusFilter !== 'ALL' && estado !== statusFilter) return false

        if (normalizedQuery) {
          const haystack = [
            mod.nombre,
            mod.codigo,
            mod.origen,
            ...(mod.subtemas || []),
            ...(mod.sena_refs || []),
            modState?.nota_feynman || '',
          ]
            .join(' ')
            .toLowerCase()
          if (!haystack.includes(normalizedQuery)) return false
        }
        return true
      })

      const totalCount = nivel.modulos.length
      const dominadosCount = nivel.modulos.filter(
        (m) => (progress.modules[m.id]?.estado || 'pendiente') === 'dominado'
      ).length
      const reforzandoCount = nivel.modulos.filter(
        (m) => (progress.modules[m.id]?.estado || 'pendiente') === 'reforzando'
      ).length
      const percent = totalCount > 0 ? Math.round((dominadosCount / totalCount) * 100) : 0

      return {
        ...nivel,
        filteredModulos: modulos,
        totalCount,
        dominadosCount,
        reforzandoCount,
        percent,
        isComplete: totalCount > 0 && dominadosCount === totalCount,
      }
    })
  }, [niveles, progress.modules, originFilter, statusFilter, normalizedQuery])

  const totalMatches = filteredNiveles.reduce((acc, n) => acc + n.filteredModulos.length, 0)
  const allOpen = niveles.every((n) => openLevels[n.id])

  const toggleLevel = (id) => {
    setOpenLevels((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleAllLevels = () => {
    const next = {}
    for (const n of niveles) next[n.id] = !allOpen
    setOpenLevels(next)
  }

  const clearFilters = () => {
    setOriginFilter('ALL')
    setStatusFilter('ALL')
    setSearchQuery('')
  }

  return (
    <div className="space-y-4">
      {/* Filters & Search Toolbar */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-3.5 backdrop-blur-sm space-y-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar cursos, códigos, subtemas o SENA-C01..."
              aria-label="Filtrar módulos de la ruta"
              className="w-full rounded-xl border border-white/10 bg-zinc-950/90 py-2 pl-9 pr-8 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/50"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                aria-label="Limpiar filtro"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-xl border border-white/10 bg-zinc-950/90 p-0.5">
              {ORIGIN_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setOriginFilter(opt.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    originFilter === opt.value
                      ? 'bg-zinc-800 text-zinc-100'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="inline-flex flex-wrap items-center rounded-xl border border-white/10 bg-zinc-950/90 p-0.5">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatusFilter(opt.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    statusFilter === opt.value
                      ? 'bg-zinc-800 text-zinc-100'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleAllLevels}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950/90 px-2.5 py-1.5 text-xs text-zinc-400 transition hover:border-white/20 hover:text-zinc-200 cursor-pointer"
            >
              <ChevronsUpDown className="h-3.5 w-3.5" />
              <span>{allOpen ? 'Contraer' : 'Desplegar'}</span>
            </button>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs text-zinc-400">
            <span>
              Mostrando <strong className="font-mono text-zinc-100">{totalMatches}</strong> módulos
            </span>
            <button
              type="button"
              onClick={clearFilters}
              className="text-indigo-300 underline underline-offset-4 hover:text-indigo-200 cursor-pointer"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {/* Visual Timeline connecting Levels 0 -> 4 */}
      <div className="relative space-y-4 sm:pl-10">
        {/* Vertical Timeline Rail (hidden on very narrow screens) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-4 top-6 hidden w-px bg-gradient-to-b from-indigo-500/40 via-white/15 to-emerald-500/35 sm:block"
        />

        {filteredNiveles.map((nivel) => {
          const isOpen = hasActiveFilters
            ? nivel.filteredModulos.length > 0
            : Boolean(openLevels[nivel.id])
          const domPct = nivel.totalCount > 0 ? (nivel.dominadosCount / nivel.totalCount) * 100 : 0
          const refPct = nivel.totalCount > 0 ? (nivel.reforzandoCount / nivel.totalCount) * 100 : 0
          const isInProgress = !nivel.isComplete && (nivel.dominadosCount > 0 || nivel.reforzandoCount > 0)

          if (hasActiveFilters && nivel.filteredModulos.length === 0) {
            return null
          }

          return (
            <div key={nivel.id} id={`nivel-card-${nivel.id}`} className="relative scroll-mt-20">
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className={`absolute -left-10 top-5 hidden h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-semibold transition sm:flex ${
                  nivel.isComplete
                    ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.25)]'
                    : isInProgress
                      ? 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200 shadow-[0_0_16px_rgba(99,102,241,0.2)]'
                      : 'border-white/15 bg-zinc-950 text-zinc-400'
                }`}
              >
                {nivel.isComplete ? <Check className="h-4 w-4 animate-check-pop" /> : `N${nivel.id}`}
              </div>

              {/* Level Card */}
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 backdrop-blur-sm transition hover:border-white/15">
                <button
                  type="button"
                  onClick={() => toggleLevel(nivel.id)}
                  className="flex w-full flex-col gap-3 p-4 text-left transition hover:bg-white/[0.02] cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold sm:hidden ${
                          nivel.isComplete
                            ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                            : 'border-white/10 bg-zinc-950 text-zinc-300'
                        }`}
                      >
                        N{nivel.id}
                      </span>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-sm font-semibold text-zinc-100 sm:text-base">
                            {nivel.nombre}
                          </h2>
                          <span className="rounded-md border border-white/10 bg-zinc-950/90 px-2 py-0.5 font-mono text-[11px] text-zinc-400 tabular-nums">
                            {nivel.filteredModulos.length}
                            {hasActiveFilters ? `/${nivel.totalCount}` : ''} módulos
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-400">{nivel.objetivo}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 pt-0.5">
                      <div className="hidden sm:flex flex-col items-end gap-1.5 min-w-[120px]">
                        <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                          <span className="text-zinc-400">
                            {nivel.dominadosCount}/{nivel.totalCount}
                          </span>
                          <span className="font-semibold text-zinc-100">{nivel.percent}%</span>
                        </div>
                        <div className="h-1.5 w-28 overflow-hidden rounded-full bg-zinc-800 flex">
                          <div
                            className="h-full bg-emerald-400 transition-all duration-500"
                            style={{ width: `${domPct}%` }}
                          />
                          <div
                            className="h-full bg-amber-400/85 transition-all duration-500"
                            style={{ width: `${refPct}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-zinc-500">
                        {isOpen ? (
                          <ChevronDown className="h-4.5 w-4.5" />
                        ) : (
                          <ChevronRight className="h-4.5 w-4.5" />
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Unlocked Job Role Badges */}
                  {nivel.roles_desbloqueados?.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500 mr-1">
                        <Briefcase className="h-3 w-3" />
                        Desbloquea:
                      </span>
                      {nivel.roles_desbloqueados.map((role, idx) => (
                        <span
                          key={idx}
                          className="rounded-md border border-white/10 bg-zinc-950/75 px-2 py-0.5 text-[11px] text-zinc-300"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  )}
                </button>

                {/* Modules List */}
                {isOpen && (
                  <div className="border-t border-white/10 divide-y divide-white/[0.06] bg-zinc-950/45">
                    {nivel.filteredModulos.map((mod) => {
                      const modState = progress.modules[mod.id]
                      const estado = modState?.estado || 'pendiente'
                      const statusCfg = MODULE_STATUS_CONFIG[estado] || MODULE_STATUS_CONFIG.pendiente
                      const originCfg = ORIGIN_CONFIG[mod.origen] || ORIGIN_CONFIG.UNAD
                      const subTotal = mod.subtemas?.length || 0
                      const subDone = modState?.subtemas_completados
                        ? Object.values(modState.subtemas_completados).filter(Boolean).length
                        : 0
                      const hasFeynman = (modState?.nota_feynman || '').trim().length > 0

                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => onSelectModule({ modulo: mod, nivel })}
                          className="group flex w-full flex-col gap-2.5 px-4 py-3 text-left transition hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between cursor-pointer"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${originCfg.badge}`}
                              >
                                {mod.origen}
                              </span>
                              <span className="font-mono text-[11px] text-zinc-400">
                                {mod.codigo}
                              </span>
                              {mod.periodo !== null && mod.periodo !== undefined && (
                                <span className="rounded border border-white/10 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                  P{mod.periodo}
                                </span>
                              )}
                            </div>

                            <p className="text-sm font-medium text-zinc-200 transition group-hover:text-white">
                              {mod.nombre}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {mod.sena_refs?.length > 0 && (
                              <span
                                className="inline-flex items-center gap-1 rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300"
                                title={`Competencias SENA vinculadas: ${mod.sena_refs.join(', ')}`}
                              >
                                <Link2 className="h-3 w-3" />
                                {mod.sena_refs.join(', ')}
                              </span>
                            )}

                            <span
                              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400 tabular-nums"
                              title="Subtemas completados"
                            >
                              <CheckSquare className="h-3 w-3 text-zinc-500" />
                              {subDone}/{subTotal}
                            </span>

                            {hasFeynman && (
                              <span
                                className="inline-flex items-center gap-1 rounded-md border border-indigo-400/25 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] text-indigo-300"
                                title="Nota Feynman guardada"
                              >
                                <FileText className="h-3 w-3" />
                              </span>
                            )}

                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusCfg.badge}`}
                            >
                              {estado === 'dominado' ? (
                                <Check className="h-3 w-3 text-emerald-400 animate-check-pop" />
                              ) : (
                                <span className={`h-1.5 w-1.5 rounded-full ${statusCfg.dot}`} />
                              )}
                              {statusCfg.label}
                            </span>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {totalMatches === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 bg-zinc-900/40 px-6 py-12 text-center">
            <p className="text-sm text-zinc-300">No hay módulos que coincidan con tus filtros actuales.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-3 rounded-lg border border-white/10 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800 cursor-pointer"
            >
              Restablecer filtros
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

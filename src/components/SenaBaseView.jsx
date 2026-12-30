import { useState, useMemo, useEffect } from 'react'
import {
  Search,
  X,
  ShieldCheck,
  Clock,
  ChevronDown,
  ChevronRight,
  Info,
  ChevronsUpDown,
  ArrowUpRight,
} from 'lucide-react'
import { RAP_LEVEL_CONFIG, SENA_CATEGORY_LABELS } from '../utils/styles'

const RAP_SELECTABLE_LEVELS = ['por_reforzar', 'intermedio', 'dominado']
const REAL_FILTER_OPTIONS = [
  { value: 'ALL', label: 'Todos' },
  { value: 'por_reforzar', label: 'Por reforzar' },
  { value: 'intermedio', label: 'Intermedio' },
  { value: 'dominado', label: 'Dominado' },
  { value: 'pendiente', label: 'Sin evaluar' },
]

export function SenaBaseView({
  sena,
  curriculum,
  progress,
  onSetRapNivelReal,
  onOpenModuleByCode,
  initialSearch,
}) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [oficialFilter, setOficialFilter] = useState('ALL')
  const [realFilter, setRealFilter] = useState('ALL')
  const [openComps, setOpenComps] = useState(() => {
    const initial = {}
    for (const c of sena.competencias) initial[c.id] = true
    return initial
  })

  useEffect(() => {
    if (initialSearch?.query) {
      setSearch(initialSearch.query)
      setCategoryFilter('ALL')
      setOficialFilter('ALL')
      setRealFilter('ALL')
    }
  }, [initialSearch])

  const unadCodeLookup = useMemo(() => {
    const map = new Map()
    for (const nivel of curriculum.niveles) {
      for (const mod of nivel.modulos) {
        map.set(mod.codigo, { modulo: mod, nivel })
      }
    }
    return map
  }, [curriculum.niveles])

  const categories = useMemo(() => {
    return Array.from(new Set(sena.competencias.map((c) => c.categoria)))
  }, [sena.competencias])

  const normalizedQuery = search.trim().toLowerCase()
  const hasFilters =
    categoryFilter !== 'ALL' ||
    oficialFilter !== 'ALL' ||
    realFilter !== 'ALL' ||
    normalizedQuery.length > 0

  const filteredCompetencias = useMemo(() => {
    return sena.competencias
      .map((comp) => {
        if (categoryFilter !== 'ALL' && comp.categoria !== categoryFilter) {
          return { ...comp, filteredRaps: [] }
        }
        const filteredRaps = comp.raps.filter((rap) => {
          const nivelReal = progress.senaRaps[rap.id] || rap.nivel_real
          if (oficialFilter !== 'ALL' && rap.estado_oficial !== oficialFilter) return false
          if (realFilter !== 'ALL' && nivelReal !== realFilter) return false
          if (normalizedQuery) {
            const haystack = [
              comp.id,
              comp.competencia,
              comp.categoria,
              rap.id,
              rap.descripcion,
              rap.estado_oficial,
              ...(comp.unad_relacionados || []),
            ]
              .join(' ')
              .toLowerCase()
            if (!haystack.includes(normalizedQuery)) return false
          }
          return true
        })

        return { ...comp, filteredRaps }
      })
      .filter((comp) => comp.filteredRaps.length > 0)
  }, [sena.competencias, progress.senaRaps, categoryFilter, oficialFilter, realFilter, normalizedQuery])

  const totalShownRaps = filteredCompetencias.reduce((acc, c) => acc + c.filteredRaps.length, 0)
  const allOpen = sena.competencias.every((c) => openComps[c.id])

  const toggleComp = (id) => {
    setOpenComps((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleAll = () => {
    const next = {}
    for (const c of sena.competencias) next[c.id] = !allOpen
    setOpenComps(next)
  }

  const clearFilters = () => {
    setSearch('')
    setCategoryFilter('ALL')
    setOficialFilter('ALL')
    setRealFilter('ALL')
  }

  return (
    <div className="space-y-4">
      {/* Metadata Banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] px-4 py-3 text-xs text-zinc-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        <div className="space-y-0.5">
          <p className="font-semibold text-zinc-100">
            {sena.metadata.institucion} · {sena.metadata.programa} ({sena.metadata.total_raps} RAPs en{' '}
            {sena.metadata.total_competencias} competencias)
          </p>
          <p className="leading-relaxed text-zinc-400">{sena.metadata.nota_autoevaluacion}</p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-3.5 backdrop-blur-sm space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar RAP, competencia o código UNAD..."
              aria-label="Buscar RAPs del SENA"
              className="w-full rounded-xl border border-white/10 bg-zinc-950/90 py-2 pl-9 pr-8 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-400/50"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                aria-label="Limpiar búsqueda"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-xl border border-white/10 bg-zinc-950/90 p-0.5">
              {['ALL', 'APROBADO', 'POR EVALUAR'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setOficialFilter(opt)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                    oficialFilter === opt
                      ? 'bg-zinc-800 text-zinc-100'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {opt === 'ALL' ? 'Oficial: Todos' : opt}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950/90 px-2.5 py-1.5 text-xs text-zinc-400 transition hover:border-white/20 hover:text-zinc-200 cursor-pointer"
            >
              <ChevronsUpDown className="h-3.5 w-3.5" />
              <span>{allOpen ? 'Contraer' : 'Desplegar'}</span>
            </button>
          </div>
        </div>

        {/* Category & nivel_real quick pill filters */}
        <div className="flex flex-col gap-2.5 border-t border-white/10 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 mr-1">
              Categoría:
            </span>
            <button
              type="button"
              onClick={() => setCategoryFilter('ALL')}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                categoryFilter === 'ALL'
                  ? 'border-white/20 bg-zinc-800 text-zinc-100'
                  : 'border-white/10 bg-zinc-950/70 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Todas
            </button>
            {categories.map((cat) => {
              const info = SENA_CATEGORY_LABELS[cat] || { label: cat, cls: '' }
              const active = categoryFilter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                    active
                      ? info.cls
                      : 'border-white/10 bg-zinc-950/70 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {info.label}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 mr-1">
              Dominio real:
            </span>
            {REAL_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setRealFilter(opt.value)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                  realFilter === opt.value
                    ? 'border-white/20 bg-zinc-800 text-zinc-100'
                    : 'border-white/10 bg-zinc-950/70 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {hasFilters && (
          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs text-zinc-400">
            <span>
              Mostrando <strong className="font-mono text-zinc-100">{totalShownRaps}</strong> de{' '}
              <span className="font-mono">{sena.metadata.total_raps}</span> RAPs
            </span>
            <button
              type="button"
              onClick={clearFilters}
              className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200 cursor-pointer"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {/* Grouped by Competencia */}
      <div className="space-y-3">
        {filteredCompetencias.map((comp) => {
          const isOpen = hasFilters ? true : Boolean(openComps[comp.id])
          const catInfo = SENA_CATEGORY_LABELS[comp.categoria] || {
            label: comp.categoria,
            cls: 'bg-zinc-800 text-zinc-300 border-white/10',
          }
          const compDominados = comp.raps.filter(
            (r) => (progress.senaRaps[r.id] || r.nivel_real) === 'dominado'
          ).length
          const compAprobados = comp.raps.filter((r) => r.estado_oficial === 'APROBADO').length

          return (
            <section
              key={comp.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 backdrop-blur-sm"
            >
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
                <button
                  type="button"
                  onClick={() => toggleComp(comp.id)}
                  className="flex items-start gap-3 text-left min-w-0 flex-1 cursor-pointer group"
                >
                  <span className="mt-1 text-zinc-500 group-hover:text-zinc-300">
                    {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-xs font-semibold text-emerald-300">{comp.id}</span>
                      <span className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${catInfo.cls}`}>
                        {catInfo.label}
                      </span>
                      <span className="rounded border border-white/10 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                        Nivel {comp.nivel_ruta}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                        · {comp.filteredRaps.length} RAP{comp.filteredRaps.length === 1 ? '' : 's'}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium leading-snug text-zinc-100">
                      {comp.competencia}
                    </h3>
                  </div>
                </button>

                <div className="flex flex-wrap items-center gap-2 pl-7 sm:pl-0 shrink-0">
                  <span className="rounded-lg border border-white/10 bg-zinc-950/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300 tabular-nums">
                    Oficial {compAprobados}/{comp.raps.length}
                  </span>
                  <span className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300 tabular-nums">
                    Dom. {compDominados}/{comp.raps.length}
                  </span>
                </div>
              </div>

              {comp.unad_relacionados?.length > 0 && isOpen && (
                <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.06] bg-zinc-950/60 px-4 py-2 text-[11px] text-zinc-500">
                  <span>UNAD relacionados:</span>
                  {comp.unad_relacionados.map((code) => {
                    const match = unadCodeLookup.get(code)
                    if (match) {
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => onOpenModuleByCode(match)}
                          className="inline-flex items-center gap-0.5 rounded border border-indigo-400/25 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[10px] text-indigo-300 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 cursor-pointer"
                          data-tooltip={`Abrir ficha: ${match.modulo.nombre}`}
                        >
                          {code}
                          <ArrowUpRight className="h-2.5 w-2.5" />
                        </button>
                      )
                    }
                    return (
                      <span
                        key={code}
                        className="rounded border border-white/10 bg-zinc-900/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500"
                        data-tooltip="Curso electivo / catálogo UNAD"
                      >
                        {code}
                      </span>
                    )
                  })}
                </div>
              )}

              {isOpen && (
                <div className="divide-y divide-white/[0.06] border-t border-white/10 bg-zinc-950/40">
                  {comp.filteredRaps.map((rap) => {
                    const nivelReal = progress.senaRaps[rap.id] || rap.nivel_real
                    const isApproved = rap.estado_oficial === 'APROBADO'

                    return (
                      <div
                        key={rap.id}
                        className="flex flex-col gap-3 px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] text-zinc-400">{rap.id}</span>
                            <span
                              className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                                isApproved
                                  ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                                  : 'border-amber-400/30 bg-amber-500/10 text-amber-300'
                              }`}
                            >
                              {isApproved ? (
                                <ShieldCheck className="h-3 w-3" />
                              ) : (
                                <Clock className="h-3 w-3" />
                              )}
                              {rap.estado_oficial}
                            </span>
                            {nivelReal === 'pendiente' && (
                              <span className="rounded border border-white/10 bg-zinc-800/80 px-1.5 py-0.5 text-[10px] text-zinc-400">
                                Sin evaluar
                              </span>
                            )}
                          </div>
                          <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                            {rap.descripcion}
                          </p>
                        </div>

                        <div
                          className="inline-flex shrink-0 flex-wrap items-center rounded-xl border border-white/10 bg-zinc-950 p-0.5 self-start lg:self-center"
                          role="group"
                          aria-label={`Autoevaluación real para ${rap.id}`}
                        >
                          {RAP_SELECTABLE_LEVELS.map((lvl) => {
                            const cfg = RAP_LEVEL_CONFIG[lvl]
                            const active = nivelReal === lvl
                            return (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() => onSetRapNivelReal(rap.id, lvl)}
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                                  active
                                    ? cfg.activeBtn
                                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    active ? cfg.dot : 'bg-zinc-700'
                                  }`}
                                />
                                {cfg.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          )
        })}

        {filteredCompetencias.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 bg-zinc-900/40 px-6 py-12 text-center">
            <p className="text-sm text-zinc-300">No se encontraron RAPs con esos filtros.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-3 rounded-lg border border-white/10 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800 cursor-pointer"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

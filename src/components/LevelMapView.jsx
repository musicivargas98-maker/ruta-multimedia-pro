import { useState, useMemo, useEffect, useRef } from 'react'
import {
  Search,
  X,
  ChevronDown,
  ChevronRight,
  FileText,
  CheckSquare,
  Link2,
  Check,
  Briefcase,
  Sparkles,
  Trophy,
  ArrowRight,
} from 'lucide-react'
import { ORIGIN_CONFIG, MODULE_STATUS_CONFIG } from '../utils/styles'
import { hasAuthoredContent, getIntegratorProject } from '../data/learning/index'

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

export function LevelMapView({
  niveles,
  progress,
  onSelectModule,
  onOpenPortfolio,
  focusRequest,
  onFocusHandled,
}) {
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

  const [isStuck, setIsStuck] = useState(false)
  const sentinelRef = useRef(null)

  // Detect when the filter toolbar is pinned under the header (adds a subtle shadow)
  useEffect(() => {
    const el = sentinelRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setIsStuck(!entry.isIntersecting),
      { rootMargin: '-57px 0px 0px 0px', threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!focusRequest) return
    const { levelId } = focusRequest
    setOpenLevels((prev) => ({ ...prev, [levelId]: true }))
    const scrollToLevel = (retry) => {
      requestAnimationFrame(() => {
        const el = document.getElementById(`nivel-card-${levelId}`)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else if (retry) {
          // Level hidden by active filters: clear them and try again
          setOriginFilter('ALL')
          setStatusFilter('ALL')
          setSearchQuery('')
          scrollToLevel(false)
        }
      })
    }
    scrollToLevel(true)
    onFocusHandled?.()
  }, [focusRequest, onFocusHandled])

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
      const geminiApprovedCount = nivel.modulos.filter((m) =>
        (progress.modules[m.id]?.reto?.iterations || []).some((it) => (it.score || 0) >= 80)
      ).length
      const percent = totalCount > 0 ? Math.round((dominadosCount / totalCount) * 100) : 0
      const integratorPercent =
        totalCount > 0 ? Math.round((geminiApprovedCount / totalCount) * 100) : 0

      return {
        ...nivel,
        filteredModulos: modulos,
        totalCount,
        dominadosCount,
        reforzandoCount,
        geminiApprovedCount,
        integratorPercent,
        integratorProject: getIntegratorProject(nivel.id),
        percent,
        isComplete: totalCount > 0 && dominadosCount === totalCount,
      }
    })
  }, [niveles, progress.modules, originFilter, statusFilter, normalizedQuery])

  const totalMatches = filteredNiveles.reduce((acc, n) => acc + n.filteredModulos.length, 0)
  const totalModules = filteredNiveles.reduce((acc, n) => acc + n.totalCount, 0)
  const visibleLevels = filteredNiveles.filter(
    (n) => !hasActiveFilters || n.filteredModulos.length > 0
  )

  // When filters change, auto-expand the levels that contain matches
  const matchSignature = hasActiveFilters
    ? filteredNiveles.map((n) => `${n.id}:${n.filteredModulos.length}`).join('|')
    : ''
  useEffect(() => {
    if (!matchSignature) return
    setOpenLevels((prev) => {
      const next = { ...prev }
      for (const part of matchSignature.split('|')) {
        const [id, count] = part.split(':')
        if (Number(count) > 0) next[id] = true
      }
      return next
    })
  }, [matchSignature])

  const allOpen = visibleLevels.length > 0 && visibleLevels.every((n) => openLevels[n.id])
  const visibleModulesCount = visibleLevels.reduce(
    (acc, n) => acc + (openLevels[n.id] ? n.filteredModulos.length : 0),
    0
  )

  const toggleLevel = (id) => {
    setOpenLevels((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleAllLevels = () => {
    const target = !allOpen
    setOpenLevels((prev) => {
      const next = { ...prev }
      for (const n of visibleLevels) next[n.id] = target
      return next
    })
  }

  const clearFilters = () => {
    setOriginFilter('ALL')
    setStatusFilter('ALL')
    setSearchQuery('')
  }

  return (
    <div className="space-y-4">
      {/* Sentinel used to detect when the toolbar becomes sticky */}
      <div ref={sentinelRef} aria-hidden="true" className="h-px -mb-4" />

      {/* Filters & Search Toolbar (sticky flush under the 56px header) */}
      <div
        className={`sticky top-14 z-20 -mx-3 px-3 py-2 transition-[background-color,box-shadow,border-color] duration-200 sm:-mx-6 sm:px-6 ${
          isStuck
            ? 'border-b border-white/10 bg-zinc-950/95 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.75)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div
          className={`rounded-2xl border p-2.5 transition-colors duration-200 sm:p-3 ${
            isStuck
              ? 'border-white/10 bg-zinc-900/90'
              : 'border-white/10 bg-zinc-900/70 backdrop-blur-sm'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="relative min-w-0 flex-1 basis-[180px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && searchQuery) {
                    e.stopPropagation()
                    setSearchQuery('')
                  }
                }}
                placeholder="Filtrar cursos, códigos, subtemas o SENA-C01..."
                aria-label="Filtrar módulos de la ruta"
                className="h-9 w-full rounded-xl border border-white/10 bg-zinc-950/90 pl-9 pr-8 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-400/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                  aria-label="Limpiar texto del filtro"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Segmented filters (wrap cleanly on mobile so no option is clipped) */}
            <div className="order-last flex w-full flex-wrap items-center gap-2 xl:order-none xl:w-auto">
              <div
                role="group"
                aria-label="Filtrar por origen"
                className="inline-flex shrink-0 items-center rounded-xl border border-white/10 bg-zinc-950/90 p-0.5"
              >
                {ORIGIN_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setOriginFilter(opt.value)}
                    aria-pressed={originFilter === opt.value}
                    className={`whitespace-nowrap rounded-lg px-2 py-1 text-[11px] font-medium transition cursor-pointer sm:px-2.5 sm:text-xs ${
                      originFilter === opt.value
                        ? 'bg-zinc-800 text-zinc-100 shadow-xs'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Filtrar por estado"
                className="inline-flex max-w-full flex-wrap items-center rounded-xl border border-white/10 bg-zinc-950/90 p-0.5"
              >
                {STATUS_OPTIONS.map((opt) => {
                  const dot = opt.value !== 'ALL' ? MODULE_STATUS_CONFIG[opt.value]?.dot : null
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setStatusFilter(opt.value)}
                      aria-pressed={statusFilter === opt.value}
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 text-[11px] font-medium transition cursor-pointer sm:gap-1.5 sm:px-2.5 sm:text-xs ${
                        statusFilter === opt.value
                          ? 'bg-zinc-800 text-zinc-100 shadow-xs'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />}
                      {opt.label}
                    </button>
                  )
                })}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 text-xs font-medium text-indigo-300 transition hover:bg-indigo-500/10 hover:text-indigo-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  Limpiar filtros
                </button>
              )}
            </div>

            {/* Counter + expand/collapse */}
            <div className="ml-auto flex shrink-0 items-center gap-2">
              <span
                aria-live="polite"
                data-tooltip={`${totalMatches} de ${totalModules} módulos coinciden · ${visibleModulesCount} desplegados`}
                className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/10 bg-zinc-950/90 px-2.5 font-mono text-[11px] text-zinc-400 tabular-nums"
              >
                <strong className="font-semibold text-zinc-100">{totalMatches}</strong>
                <span>/{totalModules}</span>
                <span className="hidden font-sans sm:inline">&nbsp;módulos</span>
              </span>

              <button
                type="button"
                onClick={toggleAllLevels}
                disabled={visibleLevels.length === 0}
                aria-label={allOpen ? 'Colapsar todos los niveles' : 'Expandir todos los niveles'}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950/90 px-2.5 text-xs font-medium text-zinc-300 transition hover:border-indigo-400/40 hover:text-zinc-100 disabled:opacity-50 cursor-pointer"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ease-out ${allOpen ? 'rotate-180' : ''}`}
                />
                <span className="hidden sm:inline">{allOpen ? 'Colapsar todo' : 'Expandir todo'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Timeline connecting Levels 0 -> 4 */}
      <div className="relative space-y-4 sm:pl-10">
        {/* Vertical Timeline Rail (hidden on very narrow screens) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-4 top-6 hidden w-px bg-gradient-to-b from-indigo-500/40 via-white/15 to-emerald-500/35 sm:block"
        />

        {filteredNiveles.map((nivel) => {
          const isOpen = Boolean(openLevels[nivel.id]) && nivel.filteredModulos.length > 0
          const domPct = nivel.totalCount > 0 ? (nivel.dominadosCount / nivel.totalCount) * 100 : 0
          const refPct = nivel.totalCount > 0 ? (nivel.reforzandoCount / nivel.totalCount) * 100 : 0
          const isInProgress = !nivel.isComplete && (nivel.dominadosCount > 0 || nivel.reforzandoCount > 0)

          if (hasActiveFilters && nivel.filteredModulos.length === 0) {
            return null
          }

          return (
            <div key={nivel.id} id={`nivel-card-${nivel.id}`} className="relative scroll-mt-48 xl:scroll-mt-36">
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
                  aria-expanded={isOpen}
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

                {/* Proyecto Integrador Estrella del Nivel (siempre visible en cada Nivel) */}
                {nivel.integratorProject && (
                  <div className="border-t border-white/10 bg-gradient-to-r from-indigo-500/[0.08] via-zinc-950/80 to-emerald-500/[0.07] px-4 py-3">
                    <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
                          <Trophy className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                              Proyecto Integrador del Nivel {nivel.id}
                            </span>
                            <span className="font-mono text-[10px] text-emerald-300 tabular-nums">
                              {nivel.geminiApprovedCount}/{nivel.totalCount} mini-trabajos aprobados por Gemini
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-zinc-100">
                            {nivel.integratorProject.titulo}
                          </p>
                          <p className="text-[11px] leading-snug text-zinc-400">
                            {nivel.integratorProject.subtitulo}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 md:min-w-[230px]">
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400 tabular-nums">
                            <span>Avance Integrador</span>
                            <strong className="text-zinc-100">{nivel.integratorPercent}%</strong>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                            <div
                              className="h-full bg-gradient-to-r from-indigo-400 to-emerald-400 transition-all duration-500"
                              style={{ width: `${nivel.integratorPercent}%` }}
                            />
                          </div>
                        </div>

                        {onOpenPortfolio && (
                          <button
                            type="button"
                            onClick={onOpenPortfolio}
                            data-tooltip="Ir a Portafolio y Empleo"
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-zinc-900/90 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 transition hover:border-indigo-400/40 hover:text-indigo-200 cursor-pointer"
                          >
                            <span>Portafolio</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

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
                      const hasInteractiveLessons = hasAuthoredContent(mod.id)
                      const quizPassed = Boolean(modState?.quiz?.passed)
                      const iterations = modState?.reto?.iterations || []
                      const bestGemini =
                        iterations.length > 0
                          ? Math.max(...iterations.map((it) => it.score || 0))
                          : null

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
                              {hasInteractiveLessons && (
                                <span
                                  data-tooltip="Incluye lecciones completas, quiz de 4 preguntas y micro-reto"
                                  className="inline-flex items-center gap-1 rounded border border-indigo-400/25 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-medium text-indigo-300"
                                >
                                  <Sparkles className="h-2.5 w-2.5" />
                                  Interactivo
                                </span>
                              )}
                              {quizPassed && (
                                <span
                                  data-tooltip={`Teoría validada (${modState.quiz.bestScore}%)`}
                                  className="rounded border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300"
                                >
                                  Quiz ✓
                                </span>
                              )}
                              {bestGemini !== null && (
                                <span
                                  data-tooltip={`Mejor puntaje Gemini: ${bestGemini}/100 (${iterations.length} intento${iterations.length > 1 ? 's' : ''})`}
                                  className="rounded border border-indigo-400/30 bg-indigo-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-200"
                                >
                                  IA {bestGemini}/100
                                </span>
                              )}
                            </div>

                            <p className="text-sm font-medium text-zinc-200 transition group-hover:text-zinc-50">
                              {mod.nombre}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {mod.sena_refs?.length > 0 && (
                              <span
                                className="inline-flex items-center gap-1 rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300"
                                data-tooltip={`Competencias SENA vinculadas: ${mod.sena_refs.join(', ')}`}
                              >
                                <Link2 className="h-3 w-3" />
                                {mod.sena_refs.join(', ')}
                              </span>
                            )}

                            <span
                              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-zinc-900/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400 tabular-nums"
                              data-tooltip="Subtemas completados"
                            >
                              <CheckSquare className="h-3 w-3 text-zinc-500" />
                              {subDone}/{subTotal}
                            </span>

                            {hasFeynman && (
                              <span
                                className="inline-flex items-center gap-1 rounded-md border border-indigo-400/25 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] text-indigo-300"
                                data-tooltip="Nota Feynman guardada"
                                aria-label="Nota Feynman guardada"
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
